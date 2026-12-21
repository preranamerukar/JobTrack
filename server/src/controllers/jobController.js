
import JobApplication from '../models/JobApplication.js';

// Must match the enum in your JobApplication model
const ALLOWED_STATUSES = [
  'Applied',
  'Interviewing',
  'Offer',
  'Rejected',
  'Withdrawn',
];

// Optional text fields the client is allowed to send
const OPTIONAL_TEXT_FIELDS = ['source', 'jobUrl', 'notes', 'resumeUrl'];

// Of those, these two must be valid http/https URLs when not empty
const URL_FIELDS = ['jobUrl', 'resumeUrl'];

// ---------- Helper functions ----------

// A MongoDB ID is exactly 24 hexadecimal characters
const isValidId = (id) => /^[0-9a-fA-F]{24}$/.test(id);

// Returns true only for http:// or https:// links
const isValidHttpUrl = (value) => {
  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
};

// Makes user-typed search text safe to use inside a regular expression
// (e.g. "C++" or "a.b" will be treated as plain text)
const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Checks the request body and builds a clean "data" object.
// Only whitelisted fields are copied, so userId, _id, createdAt etc.
// can never be set by the client.
// isCreate = true  -> company and jobRole are required
// isCreate = false -> every field is optional (partial update)
const validateJobData = (body, isCreate) => {
  const errors = [];
  const data = {};

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { errors: ['Request body must be a JSON object'], data };
  }

  // company and jobRole
  const requiredFields = { company: 'Company name', jobRole: 'Job role' };

  for (const [field, label] of Object.entries(requiredFields)) {
    const value = body[field];

    if (value === undefined) {
      if (isCreate) errors.push(`${label} is required`);
      continue;
    }

    if (typeof value !== 'string' || !value.trim()) {
      errors.push(`${label} must be a non-empty text value`);
      continue;
    }

    data[field] = value.trim();
  }

  // status
  if (body.status !== undefined) {
    if (!ALLOWED_STATUSES.includes(body.status)) {
      errors.push(`Status must be one of: ${ALLOWED_STATUSES.join(', ')}`);
    } else {
      data.status = body.status;
    }
  }

  // dateApplied
  if (body.dateApplied !== undefined) {
    const date =
      typeof body.dateApplied === 'string' ? new Date(body.dateApplied) : null;

    if (!date || Number.isNaN(date.getTime())) {
      errors.push('Date applied must be a valid date (e.g. 2026-12-15)');
    } else {
      data.dateApplied = date;
    }
  }

  // optional text fields (source, jobUrl, notes, resumeUrl)
  for (const field of OPTIONAL_TEXT_FIELDS) {
    const value = body[field];

    if (value === undefined) continue;

    if (typeof value !== 'string') {
      errors.push(`${field} must be a text value`);
      continue;
    }

    const trimmed = value.trim();

    if (URL_FIELDS.includes(field) && trimmed && !isValidHttpUrl(trimmed)) {
      errors.push(`${field} must be a valid http or https URL`);
      continue;
    }

    data[field] = trimmed;
  }

  return { errors, data };
};

// One place to turn unexpected errors into responses
const handleError = (res, error, action) => {
  if (error.name === 'ValidationError') {
    const messages = Object.values(error.errors).map((e) => e.message);
    return res.status(400).json({ message: 'Validation failed', errors: messages });
  }

  if (error.name === 'CastError') {
    return res.status(400).json({ message: 'Invalid data provided' });
  }

  // Details go to the server console only, never to the client
  console.error(`${action} error:`, error.message);
  return res.status(500).json({ message: `Server error while ${action}` });
};

// ---------- Controllers ----------

// @desc    Create a job application
// @route   POST /api/jobs
// @access  Private
export const createJob = async (req, res) => {
  try {
    const { errors, data } = validateJobData(req.body, true);

    if (errors.length > 0) {
      return res.status(400).json({ message: 'Validation failed', errors });
    }

    // userId comes from the verified token, never from the request body
    const job = await JobApplication.create({
      ...data,
      userId: req.user.id,
    });

    return res.status(201).json({
      message: 'Job application created successfully',
      job,
    });
  } catch (error) {
    return handleError(res, error, 'creating job application');
  }
};

// @desc    Get all of the logged-in user's job applications
//          Optional query: ?search=companyText&status=Applied
// @route   GET /api/jobs
// @access  Private
export const getJobs = async (req, res) => {
  try {
    const { search, status } = req.query;

    // Always start with "only my applications"
    const filter = { userId: req.user.id };

    // Search by company name (case-insensitive, matches anywhere in the name)
    if (search !== undefined) {
      if (typeof search !== 'string') {
        return res.status(400).json({ message: 'Search must be a text value' });
      }

      const cleanSearch = search.trim();
      if (cleanSearch) {
        filter.company = { $regex: escapeRegex(cleanSearch), $options: 'i' };
      }
    }

    // Filter by status (an empty ?status= is ignored)
    if (status !== undefined) {
      if (typeof status !== 'string') {
        return res.status(400).json({ message: 'Status must be a text value' });
      }

      const cleanStatus = status.trim();
      if (cleanStatus) {
        if (!ALLOWED_STATUSES.includes(cleanStatus)) {
          return res.status(400).json({
            message: `Invalid status filter. Allowed values: ${ALLOWED_STATUSES.join(', ')}`,
          });
        }
        filter.status = cleanStatus;
      }
    }

    // Newest first
    const jobs = await JobApplication.find(filter).sort({ createdAt: -1 });

    return res.status(200).json({ count: jobs.length, jobs });
  } catch (error) {
    return handleError(res, error, 'fetching job applications');
  }
};

// @desc    Get one job application by ID
// @route   GET /api/jobs/:id
// @access  Private
export const getJobById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidId(id)) {
      return res.status(400).json({ message: 'Invalid job application ID' });
    }

    // Matches only if the document has this ID AND belongs to this user
    const job = await JobApplication.findOne({ _id: id, userId: req.user.id });

    if (!job) {
      return res.status(404).json({ message: 'Job application not found' });
    }

    return res.status(200).json({ job });
  } catch (error) {
    return handleError(res, error, 'fetching job application');
  }
};

// @desc    Update a job application (only the fields you send are changed)
// @route   PUT /api/jobs/:id
// @access  Private
export const updateJob = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidId(id)) {
      return res.status(400).json({ message: 'Invalid job application ID' });
    }

    const { errors, data } = validateJobData(req.body, false);

    if (errors.length > 0) {
      return res.status(400).json({ message: 'Validation failed', errors });
    }

    if (Object.keys(data).length === 0) {
      return res
        .status(400)
        .json({ message: 'No valid fields provided to update' });
    }

    // Finds the document by ID AND owner, then updates it in one step
    const job = await JobApplication.findOneAndUpdate(
      { _id: id, userId: req.user.id },
      { $set: data },
      { new: true, runValidators: true }
    );

    if (!job) {
      return res.status(404).json({ message: 'Job application not found' });
    }

    return res.status(200).json({
      message: 'Job application updated successfully',
      job,
    });
  } catch (error) {
    return handleError(res, error, 'updating job application');
  }
};

// @desc    Delete a job application
// @route   DELETE /api/jobs/:id
// @access  Private
export const deleteJob = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidId(id)) {
      return res.status(400).json({ message: 'Invalid job application ID' });
    }

    const job = await JobApplication.findOneAndDelete({
      _id: id,
      userId: req.user.id,
    });

    if (!job) {
      return res.status(404).json({ message: 'Job application not found' });
    }

    return res.status(200).json({
      message: 'Job application deleted successfully',
      id: job._id,
    });
  } catch (error) {
    return handleError(res, error, 'deleting job application');
  }
};