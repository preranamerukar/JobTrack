import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-200 sm:p-8">
      <h2 className="text-2xl font-bold text-gray-900">Welcome, {user.name}!</h2>
      <p className="mt-2 text-gray-500">
        Your statistics and recent applications will appear here soon. For now, you can manage
        everything from My Applications.
      </p>
      <Link
        to="/applications"
        className="mt-5 inline-flex items-center rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
      >
        Go to My Applications
      </Link>
    </div>
  );
}