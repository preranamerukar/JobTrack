import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ExternalLink, FileX, Pencil } from 'lucide-react';
import { getJob } from '../api/jobApi';
import { formatDate, getErrorMessage } from '../utils/formatters';
import { isValidHttpUrl } from '../utils/validators';
import Alert from '../components/ui/Alert';
import EmptyState from '../components/ui/EmptyState';
import Spinner from '../components/ui/Spinner';
import StatusBadge from '../components/jobs/StatusBadge';

const secondaryLinkClass =
  'inline-flex items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500';

const primaryLinkClass =
  'inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2';

// One row of the details card: a small label and its value
function DetailItem({ label, children, wide = false }) {
  return (
    <div className={wide ? 'sm:col-span-2' : ''}>
      <dt className="text-xs font-medium uppercase tracking-wide text-gray-500">{label}</dt>
      <dd className="mt-1 text-sm text-gray-900">{children}</dd>
    </div>
  );
}

const NotProvided = () => <span className="text-gray-400">Not provided</span>;

// Shows a saved URL as a link only if it is a safe http/https address.
// Anything else is shown as plain text, so it can never act as a "javascript:" link.
function UrlValue({ value }) {
  if (!value) return <NotProvided />;

  if (!isValidHttpUrl(value)) {
    return <span className="break-all">{value}</span>;
  }

  return (
    <a
      href={value}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1 break-all text-indigo-600 hover:underline focus:outline-none focus:ring-2 focus:ring-indigo-500"
    >
      {value}
      <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
    </a>
  );
}

export default function ViewApplication() {
  // The :id part of the URL /applications/:id
  const { id } = useParams();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [error, setError] = useState('');

  // Load the application when the page opens (or when the ID changes)
  useEffect(() => {
    // "ignore" stops an old response from overwriting a newer one
    let ignore = false;

    const loadJob = async () => {
      setLoading(true);
      setNotFound(false);
      setError('');
      setJob(null);

      try {
        const data = await getJob(id);
        if (!ignore) setJob(data.job);
      } catch (err) {
        if (ignore) return;

        const status = err.response?.status;
        // 400 = malformed ID, 404 = missing or belongs to another user
        if (status === 400 || status === 404) {
          setNotFound(true);
        } else {
          setError(getErrorMessage(err));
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
          <Link to="/applications" className={secondaryLinkClass}>
            <ArrowLeft className="h-4 w-4" />
            Back to My Applications
          </Link>
        </EmptyState>
      </div>
    );
  }

  // ----- Network or server error -----
  if (error) {
    return (
      <div className="max-w-3xl space-y-4">
        <Alert message={error} />
        <Link to="/applications" className={secondaryLinkClass}>
          <ArrowLeft className="h-4 w-4" />
          Back to My Applications
        </Link>
      </div>
    );
  }

  // ----- The details -----
  return (
    <div className="max-w-3xl space-y-4">
      <Link
        to="/applications"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to My Applications
      </Link>

      <div className="rounded-xl bg-white shadow-sm ring-1 ring-gray-200">
        {/* Header: company, role, status and the Edit button */}
        <div className="flex flex-col gap-4 border-b border-gray-100 p-5 sm:flex-row sm:items-start sm:justify-between sm:p-6">
          <div className="min-w-0">
            <h2 className="break-words text-xl font-semibold text-gray-900">{job.company}</h2>
            <p className="mt-1 break-words text-gray-600">{job.jobRole}</p>
            <div className="mt-3">
              <StatusBadge status={job.status} />
            </div>
          </div>
          <Link to={`/applications/${job._id}/edit`} className={primaryLinkClass}>
            <Pencil className="h-4 w-4" />
            Edit Application
          </Link>
        </div>

        {/* Details grid: one column on phones, two from the sm breakpoint up */}
        <dl className="grid gap-6 p-5 sm:grid-cols-2 sm:p-6">
          <DetailItem label="Company">{job.company}</DetailItem>
          <DetailItem label="Job role">{job.jobRole}</DetailItem>
          <DetailItem label="Status">
            <StatusBadge status={job.status} />
          </DetailItem>
          <DetailItem label="Date applied">{formatDate(job.dateApplied)}</DetailItem>
          <DetailItem label="Source">{job.source || <NotProvided />}</DetailItem>
          <DetailItem label="Job URL">
            <UrlValue value={job.jobUrl} />
          </DetailItem>
          <DetailItem label="Resume URL" wide>
            <UrlValue value={job.resumeUrl} />
          </DetailItem>
          <DetailItem label="Notes" wide>
            {job.notes ? (
              <p className="whitespace-pre-wrap break-words">{job.notes}</p>
            ) : (
              <NotProvided />
            )}
          </DetailItem>
          <DetailItem label="Added on">{formatDate(job.createdAt)}</DetailItem>
          <DetailItem label="Last updated">{formatDate(job.updatedAt)}</DetailItem>
        </dl>
      </div>
    </div>
  );
}