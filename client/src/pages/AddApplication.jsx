import { Link } from 'react-router-dom';
import { PlusCircle } from 'lucide-react';
import EmptyState from '../components/ui/EmptyState';

// Placeholder only. The real form is built in Batch 3 and replaces this file.
export default function AddApplication() {
  return (
    <div className="rounded-xl bg-white shadow-sm ring-1 ring-gray-200">
      <EmptyState
        icon={PlusCircle}
        title="Add Application is coming soon"
        description="The form for adding a new job application will be available in the next update."
      >
        <Link
          to="/applications"
          className="inline-flex items-center rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          Back to My Applications
        </Link>
      </EmptyState>
    </div>
  );
}