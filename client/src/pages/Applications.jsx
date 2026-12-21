import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom'; // useLocation, useNavigate: NEW in Batch 3
import { ClipboardList, SearchX, PlusCircle } from 'lucide-react';
import { getJobs, deleteJob } from '../api/jobApi';
import { getErrorMessage } from '../utils/formatters';
import Alert from '../components/ui/Alert';
import Button from '../components/ui/Button';
import EmptyState from '../components/ui/EmptyState';
import Modal from '../components/ui/Modal';
import Spinner from '../components/ui/Spinner';
import JobFilters from '../components/jobs/JobFilters';
import JobTable from '../components/jobs/JobTable';

const DEBOUNCE_MS = 400;

export default function Applications() {
  const location = useLocation(); // NEW in Batch 3
  const navigate = useNavigate(); // NEW in Batch 3

  // What the user has typed or selected right now
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  // The search text that is actually sent to the API (updated after a short pause)
  const [debouncedSearch, setDebouncedSearch] = useState('');

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Delete flow
  const [jobToDelete, setJobToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState('');

  // NEW in Batch 3: show a one-time success message sent by the Add or Edit page.
  // The message arrives in the navigation state. We copy it into our own state,
  // then clear the navigation state so a page refresh does not show it again.
  useEffect(() => {
    const message = location.state?.success;
    if (message) {
      setSuccess(message);
      navigate(location.pathname, { replace: true, state: null });
    }
  }, [location.state, location.pathname, navigate]);

  // Wait until the user stops typing before using the search text
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search.trim()), DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [search]);

  // Load jobs whenever the (debounced) search or the status changes
  useEffect(() => {
    // "ignore" stops an old, slower response from overwriting a newer one
    let ignore = false;

    const loadJobs = async () => {
      setLoading(true);
      setError('');

      // Only send filters that have a value
      const params = {};
      if (debouncedSearch) params.search = debouncedSearch;
      if (status) params.status = status;

      try {
        const data = await getJobs(params);
        if (!ignore) setJobs(data.jobs);
      } catch (err) {
        if (!ignore) setError(getErrorMessage(err));
      } finally {
        if (!ignore) setLoading(false);
      }
    };

    loadJobs();

    return () => {
      ignore = true;
    };
  }, [debouncedSearch, status]);

  const hasFilters = Boolean(debouncedSearch || status);
  // Show "Clear filters" as soon as the user types, not only after the debounce
  const showClear = Boolean(search.trim() || status);

  const handleSearchChange = (value) => {
    setSuccess('');
    setSearch(value);
  };

  const handleStatusChange = (value) => {
    setSuccess('');
    setStatus(value);
  };

  const clearFilters = () => {
    setSearch('');
    setDebouncedSearch('');
    setStatus('');
  };

  // ----- Delete -----
  const openDeleteModal = (job) => {
    setDeleteError('');
    setJobToDelete(job);
  };

  const closeDeleteModal = () => {
    if (deleting) return;
    setJobToDelete(null);
    setDeleteError('');
  };

  const confirmDelete = async () => {
    // The guard also blocks double-clicks
    if (!jobToDelete || deleting) return;

    setDeleting(true);
    setDeleteError('');

    try {
      await deleteJob(jobToDelete._id);
      // Remove it from the list on screen, no extra request needed
      setJobs((current) => current.filter((job) => job._id !== jobToDelete._id));
      setSuccess(`The application at ${jobToDelete.company} was deleted.`);
      setJobToDelete(null);
    } catch (err) {
      setDeleteError(getErrorMessage(err));
    } finally {
      setDeleting(false);
    }
  };

  // ----- What to show inside the card -----
  let content;

  if (loading) {
    content = (
      <div className="flex justify-center py-16">
        <Spinner />
      </div>
    );
  } else if (error) {
    content = (
      <div className="p-4">
        <Alert message={error} />
      </div>
    );
  } else if (jobs.length === 0 && hasFilters) {
    content = (
      <EmptyState
        icon={SearchX}
        title="No matching applications"
        description="Nothing matches your current search or status filter. Try different keywords or clear the filters."
      >
        <Button variant="secondary" onClick={clearFilters}>
          Clear filters
        </Button>
      </EmptyState>
    );
  } else if (jobs.length === 0) {
    content = (
      <EmptyState
        icon={ClipboardList}
        title="No applications yet"
        description="Start tracking your job search by adding your first application."
      >
        <Link
          to="/applications/new"
          className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
        >
          <PlusCircle className="h-4 w-4" />
          Add Application
        </Link>
      </EmptyState>
    );
  } else {
    content = <JobTable jobs={jobs} onDelete={openDeleteModal} />;
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-gray-500" aria-live="polite">
          {!loading && !error
            ? `${jobs.length} ${jobs.length === 1 ? 'application' : 'applications'}${
                hasFilters ? ' found' : ''
              }`
            : '\u00A0'}
        </p>
        <Link
          to="/applications/new"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
        >
          <PlusCircle className="h-4 w-4" />
          Add Application
        </Link>
      </div>

      <Alert type="success" message={success} />

      {/* Filters stay on screen while the list reloads, so typing is never interrupted */}
      <JobFilters
        search={search}
        status={status}
        onSearchChange={handleSearchChange}
        onStatusChange={handleStatusChange}
        onClear={clearFilters}
        showClear={showClear}
      />

      <div className="overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-gray-200">
        {content}
      </div>

      <Modal
        open={Boolean(jobToDelete)}
        title="Delete application?"
        onClose={closeDeleteModal}
        closeDisabled={deleting}
      >
        <p className="text-sm text-gray-600">
          You are about to delete your application for{' '}
          <span className="font-semibold text-gray-900">{jobToDelete?.jobRole}</span> at{' '}
          <span className="font-semibold text-gray-900">{jobToDelete?.company}</span>. This cannot
          be undone.
        </p>

        <div className="mt-4">
          <Alert message={deleteError} />
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <Button variant="secondary" onClick={closeDeleteModal} disabled={deleting}>
            Cancel
          </Button>
          <Button variant="danger" onClick={confirmDelete} loading={deleting}>
            Delete
          </Button>
        </div>
      </Modal>
    </div>
  );
}