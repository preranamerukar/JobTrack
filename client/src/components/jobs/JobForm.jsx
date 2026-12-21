import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Input from '../ui/Input';
import Select from '../ui/Select';
import Textarea from '../ui/Textarea';
import Button from '../ui/Button';
import Alert from '../ui/Alert';
import { JOB_STATUSES } from '../../utils/constants';
import { isValidHttpUrl } from '../../utils/validators';

// Frontend-only length limits (the backend has none)
const LIMITS = {
  company: 100,
  jobRole: 100,
  source: 100,
  jobUrl: 2000,
  resumeUrl: 2000,
  notes: 2000,
};

// Names used in error messages
const LABELS = {
  company: 'Company name',
  jobRole: 'Job role',
  source: 'Source',
  jobUrl: 'Job URL',
  resumeUrl: 'Resume URL',
  notes: 'Notes',
};

// These fields are optional
const OPTIONAL_FIELDS = ['source', 'jobUrl', 'resumeUrl', 'notes'];

// Today's date as "yyyy-mm-dd" using the browser's LOCAL date.
// (toISOString() would give the UTC date, which can be the wrong day.)
const getTodayLocal = () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

// Starting values for an empty form
const getDefaultValues = () => ({
  company: '',
  jobRole: '',
  status: 'Applied',
  dateApplied: getTodayLocal(),
  source: '',
  jobUrl: '',
  resumeUrl: '',
  notes: '',
});

// Mixes the values passed in with the defaults, so a missing value never becomes undefined
const buildInitialState = (initialValues) => {
  const defaults = getDefaultValues();
  const state = {};
  for (const key of Object.keys(defaults)) {
    state[key] = initialValues?.[key] ?? defaults[key];
  }
  return state;
};

// Shared form for Add and Edit.
// Props:
//   initialValues     - starting values (Edit passes the saved job, Add passes nothing)
//   onSubmit(payload) - called with clean data once validation passes
//   submitting        - true while the page is saving (disables the button)
//   serverError       - error message from the backend, shown at the top
//   submitLabel       - text of the submit button
//   omitEmptyOptional - true for Add (skip empty optional fields),
//                       false for Edit (send "" so a field can be cleared)
//   cancelTo          - where the Cancel link goes
export default function JobForm({
  initialValues,
  onSubmit,
  submitting = false,
  serverError = '',
  submitLabel = 'Save',
  omitEmptyOptional = true,
  cancelTo = '/applications',
}) {
  const [values, setValues] = useState(() => buildInitialState(initialValues));
  const [errors, setErrors] = useState({});
  const errorRef = useRef(null);

  // When the server sends an error, scroll up so the user sees it
  useEffect(() => {
    if (serverError) {
      errorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [serverError]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((current) => ({ ...current, [name]: value }));

    // Clear this field's error as soon as the user edits it
    if (errors[name]) {
      setErrors((current) => ({ ...current, [name]: '' }));
    }
  };

  // Checks every field and returns an object like { company: 'Company name is required' }
  const validate = () => {
    const found = {};

    // Required text fields
    for (const field of ['company', 'jobRole']) {
      const value = values[field].trim();
      if (!value) {
        found[field] = `${LABELS[field]} is required`;
      } else if (value.length > LIMITS[field]) {
        found[field] = `${LABELS[field]} must be ${LIMITS[field]} characters or fewer`;
      }
    }

    // Status (a safety check, since the dropdown only offers valid values)
    if (!JOB_STATUSES.includes(values.status)) {
      found.status = 'Please choose a valid status';
    }

    // Date applied: required and must look like yyyy-mm-dd and be a real date
    if (!values.dateApplied) {
      found.dateApplied = 'Date applied is required';
    } else if (
      !/^\d{4}-\d{2}-\d{2}$/.test(values.dateApplied) ||
      Number.isNaN(new Date(values.dateApplied).getTime())
    ) {
      found.dateApplied = 'Enter a valid date';
    }

    // Optional fields: only checked when something was typed
    for (const field of OPTIONAL_FIELDS) {
      const value = values[field].trim();
      if (!value) continue;

      if (value.length > LIMITS[field]) {
        found[field] = `${LABELS[field]} must be ${LIMITS[field]} characters or fewer`;
      } else if (
        (field === 'jobUrl' || field === 'resumeUrl') &&
        !isValidHttpUrl(value)
      ) {
        found[field] = `${LABELS[field]} must be a valid link starting with http:// or https://`;
      }
    }

    return found;
  };

  // Builds the clean data that is sent to the backend
  const buildPayload = () => {
    const payload = {
      company: values.company.trim(),
      jobRole: values.jobRole.trim(),
      status: values.status,
      dateApplied: values.dateApplied,
    };

    for (const field of OPTIONAL_FIELDS) {
      const value = values[field].trim();
      // Add: skip empty fields. Edit: send "" so the user can clear a field.
      if (value || !omitEmptyOptional) {
        payload[field] = value;
      }
    }

    return payload;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Blocks double-clicks while a save is already running
    if (submitting) return;

    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    onSubmit(buildPayload());
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="max-w-3xl space-y-5 rounded-xl bg-white p-5 shadow-sm ring-1 ring-gray-200 sm:p-6"
    >
      <p className="text-xs text-gray-500">
        Fields marked with <span className="text-red-600">*</span> are required.
      </p>

      <div ref={errorRef}>
        <Alert message={serverError} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Input
          label="Company name *"
          id="company"
          name="company"
          type="text"
          value={values.company}
          onChange={handleChange}
          error={errors.company}
          autoComplete="off"
        />
        <Input
          label="Job role *"
          id="jobRole"
          name="jobRole"
          type="text"
          value={values.jobRole}
          onChange={handleChange}
          error={errors.jobRole}
          autoComplete="off"
        />

        <Select
          label="Status"
          id="status"
          name="status"
          value={values.status}
          onChange={handleChange}
          error={errors.status}
        >
          {JOB_STATUSES.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </Select>
        <Input
          label="Date applied *"
          id="dateApplied"
          name="dateApplied"
          type="date"
          value={values.dateApplied}
          onChange={handleChange}
          error={errors.dateApplied}
        />

        <Input
          label="Source"
          id="source"
          name="source"
          type="text"
          placeholder="e.g. LinkedIn, referral, company website"
          value={values.source}
          onChange={handleChange}
          error={errors.source}
          autoComplete="off"
        />
        <Input
          label="Job URL"
          id="jobUrl"
          name="jobUrl"
          type="url"
          placeholder="https://..."
          value={values.jobUrl}
          onChange={handleChange}
          error={errors.jobUrl}
          autoComplete="off"
        />
      </div>

      <Input
        label="Resume URL"
        id="resumeUrl"
        name="resumeUrl"
        type="url"
        placeholder="https://... (link to the resume you submitted)"
        value={values.resumeUrl}
        onChange={handleChange}
        error={errors.resumeUrl}
        autoComplete="off"
      />

      <Textarea
        label="Notes"
        id="notes"
        name="notes"
        rows={5}
        placeholder="Interview dates, contacts, salary details, anything worth remembering..."
        value={values.notes}
        onChange={handleChange}
        error={errors.notes}
      />

      <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:justify-end">
        <Link
          to={cancelTo}
          aria-disabled={submitting}
          className={`inline-flex items-center justify-center rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
            submitting ? 'pointer-events-none opacity-60' : ''
          }`}
        >
          Cancel
        </Link>
        <Button type="submit" loading={submitting}>
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}