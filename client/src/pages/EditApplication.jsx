import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, FileX } from 'lucide-react';
import { getJob, updateJob } from '../api/jobApi';
import { getErrorMessage, toInputDate } from '../utils/formatters';
import Alert from '../components/ui/Alert';
import EmptyState from '../components/ui/EmptyState';
import Spinner from '../components/ui/Spinner';
import JobForm from '../components/jobs/JobForm';

const backLinkClass =
  'inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500';

export default function EditApplication() {
  // The :id part of the URL /applications/:id/edit
  const { id } = useParams();
  const navigate = useNavigate();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [loadError, setLoadError] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');

  // Load the saved application when the page opens (or when the ID changes)
  useEffect(() => {
    // "ignore" stops an old response from overwriting a newer one
    let ignore = false;

    const loadJob = async () => {
      setLoading(true);
      setNotFound(false);
      setLoadError('');
      setJob(null);

      try {
        const data = await getJob(id);
        if (!ignore) setJob(data.job);
      } catch (err) {
        if (ignore) return;

        const status = err.response?.status;
        // 400 = malformed ID, 404 = missing or belongs to another user.
        // The backend answers 404 for both, so we show one friendly message.
        if (status === 400 || status === 404) {
          setNotFound(true);
        } else {
          setLoadError(getErrorMessage(err));
        }
      } finally {
        if (!ignore) setLoading(false);
      }
    };

    loadJob();

    return () => {
      ignore = true;
    };
  }, [id]);

  // Called by JobForm after all of its checks pass
  const handleSubmit = async (payload) => {
    // Blocks a second save while one is already running
    if (submitting) return;

    setSubmitting(true);
    setServerError('');

    try {
      const data = await updateJob(id, payload);
      // Go back to the list and show a one-time success message there.
      // "submitting" stays true, so the button stays disabled until the page changes.
      navigate('/applications', {
        state: { success: `The application at ${data.job.company} was updated.` },
      });
    } catch (err) {
      setServerError(getErrorMessage(err));
      setSubmitting(false);
    }
  };

  // ----- Loading -----
  if (loading) {
    return (
      <div className="flex justify-center py-16">
        <Spinner />
      </div>
    );
  }

  // ----- Missing or inaccessible application -----
  if (notFound) {
    return (
      <div className="overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-gray-200">
        <EmptyState
          icon={FileX}
          title="Application not found"
          description="This application doesn't exist, or you don't have access to it."
        >
          <Link to="/applications" className={backLinkClass}>
            <ArrowLeft className="h-4 w-4" />
            Back to My Applications
          </Link>
        </EmptyState>
      </div>
    );
  }

  // ----- Network or server error while loading -----
  if (loadError) {
    return (
      <div className="max-w-3xl space-y-4">
        <Alert message={loadError} />
        <Link to="/applications" className={backLinkClass}>
          <ArrowLeft className="h-4 w-4" />
          Back to My Applications
        </Link>
      </div>
    );
  }

  // ----- The form, pre-filled with the saved values -----
  const initialValues = {
    company: job.company,
    jobRole: job.jobRole,
    status: job.status,
    dateApplied: toInputDate(job.dateApplied),
    source: job.source,
    jobUrl: job.jobUrl,
    resumeUrl: job.resumeUrl,
    notes: job.notes,
  };

  return (
    <div className="space-y-4">
      <p className="text-sm text-gray-500">
        Editing the application for{' '}
        <span className="font-medium text-gray-900">{job.jobRole}</span> at{' '}
        <span className="font-medium text-gray-900">{job.company}</span>.
      </p>

      <JobForm
        key={job._id}
        initialValues={initialValues}
        onSubmit={handleSubmit}
        submitting={submitting}
        serverError={serverError}
        submitLabel="Save changes"
        omitEmptyOptional={false}
        cancelTo="/applications"
      />
    </div>
  );
}