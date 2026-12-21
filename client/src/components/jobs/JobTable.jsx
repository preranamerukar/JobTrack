import { Eye, Pencil, Trash2 } from 'lucide-react';
import StatusBadge from './StatusBadge';
import { formatDate } from '../../utils/formatters';

const iconButton =
  'rounded-lg p-2 transition focus:outline-none focus:ring-2 focus:ring-indigo-500';

// Shows a list of jobs. The parent decides what happens on delete.
export default function JobTable({ jobs, onDelete }) {
  return (
    // overflow-x-auto lets the table scroll sideways on small screens
    <div className="overflow-x-auto">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead className="border-b border-gray-200 bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
          <tr>
            <th scope="col" className="px-4 py-3 font-medium">Company</th>
            <th scope="col" className="px-4 py-3 font-medium">Job Role</th>
            <th scope="col" className="px-4 py-3 font-medium">Status</th>
            <th scope="col" className="px-4 py-3 font-medium">Date Applied</th>
            <th scope="col" className="px-4 py-3 text-right font-medium">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {jobs.map((job) => (
            <tr key={job._id} className="transition hover:bg-gray-50">
              <td className="px-4 py-3 font-medium text-gray-900">{job.company}</td>
              <td className="px-4 py-3 text-gray-600">{job.jobRole}</td>
              <td className="px-4 py-3">
                <StatusBadge status={job.status} />
              </td>
              <td className="whitespace-nowrap px-4 py-3 text-gray-600">
                {formatDate(job.dateApplied)}
              </td>
              <td className="px-4 py-3">
                <div className="flex items-center justify-end gap-1">
                  {/* View and Edit become real links in Batch 3 */}
                  <button
                    type="button"
                    disabled
                    title="Available in the next update"
                    aria-label={`View application at ${job.company} (coming soon)`}
                    className={`${iconButton} cursor-not-allowed text-gray-300`}
                  >
                    <Eye className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    disabled
                    title="Available in the next update"
                    aria-label={`Edit application at ${job.company} (coming soon)`}
                    className={`${iconButton} cursor-not-allowed text-gray-300`}
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(job)}
                    title="Delete"
                    aria-label={`Delete application at ${job.company}`}
                    className={`${iconButton} text-gray-500 hover:bg-red-50 hover:text-red-600`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}