import { Link } from 'react-router-dom';
import { ClipboardList, Eye, PlusCircle } from 'lucide-react';
import StatusBadge from '../jobs/StatusBadge';
import EmptyState from '../ui/EmptyState';
import Spinner from '../ui/Spinner';
import { formatDate } from '../../utils/formatters';

// How many applications to show
const RECENT_COUNT = 5;

// A compact card listing the most recently added applications.
// Props:
//   jobs    - the full list from the API (newest first)
//   loading - true while the data is still being fetched
// Errors are handled by the Dashboard page, so this component never sees them.
export default function RecentApplications({ jobs = [], loading = false }) {
  // The API already returns newest first, so the first 5 are the latest 5
  const recentJobs = jobs.slice(0, RECENT_COUNT);

  let content;

  if (loading) {
    content = (
      <div className="flex justify-center py-12">
        <Spinner />
      </div>
    );
  } else if (recentJobs.length === 0) {
    content = (
      <EmptyState
        icon={ClipboardList}
        title="No applications yet"
        description="Add your first job application and it will show up here."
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
    content = (
      <ul className="divide-y divide-gray-100">
        {recentJobs.map((job) => (
          <li
            key={job._id}
            className="flex flex-col gap-3 px-5 py-4 transition hover:bg-gray-50 sm:flex-row sm:items-center sm:justify-between"
          >
            {/* Company and role */}
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-gray-900">{job.company}</p>
              <p className="truncate text-sm text-gray-500">{job.jobRole}</p>
            </div>

            {/* Status, date and the View link */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 sm:shrink-0">
              <StatusBadge status={job.status} />
              <span className="whitespace-nowrap text-sm text-gray-500">
                {formatDate(job.dateApplied)}
              </span>
              <Link
                to={`/applications/${job._id}`}
                aria-label={`View application at ${job.company}`}
                className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-medium text-indigo-600 transition hover:bg-indigo-50 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <Eye className="h-4 w-4" aria-hidden="true" />
                View
              </Link>
            </div>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <section
      aria-labelledby="recent-heading"
      className="overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-gray-200"
    >
      <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
        <h2 id="recent-heading" className="text-base font-semibold text-gray-900">
          Recent Applications
        </h2>
        <Link
          to="/applications"
          className="rounded-lg px-2 py-1 text-sm font-medium text-indigo-600 hover:underline focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          View all
        </Link>
      </div>

      {content}
    </section>
  );
}