import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

// Shown for any URL that does not match a real page.
// Logged-in users see it inside the dashboard layout (App.jsx adds the layout).
// Logged-out users see it as a standalone, full-screen page.
export default function NotFound() {
  const { user } = useAuth();

  // Same button style as the primary Button component, but this is a link
  const linkClasses =
    'inline-flex items-center justify-center rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2';

  const content = (
    <div className="flex flex-col items-center px-4 py-14 text-center sm:py-20">
      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-indigo-50">
        <Compass className="h-7 w-7 text-indigo-600" />
      </div>

      <p className="text-sm font-semibold uppercase tracking-wide text-indigo-600">Error 404</p>
      <h1 className="mt-2 text-3xl font-bold text-gray-900 sm:text-4xl">Page Not Found</h1>
      <p className="mt-3 max-w-md text-sm text-gray-500 sm:text-base">
        Sorry, we couldn&apos;t find the page you&apos;re looking for. It may have been moved, or
        the address may be typed incorrectly.
      </p>

      <div className="mt-8">
        {user ? (
          <Link to="/dashboard" className={linkClasses}>
            Back to Dashboard
          </Link>
        ) : (
          <Link to="/login" className={linkClasses}>
            Go to Login
          </Link>
        )}
      </div>
    </div>
  );

  // Logged in: a card that sits inside the dashboard page area
  if (user) {
    return (
      <div className="rounded-xl border border-gray-200 bg-white shadow-sm">{content}</div>
    );
  }

  // Logged out: a standalone page that fills the screen
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 p-4">
      <div className="w-full max-w-lg rounded-xl border border-gray-200 bg-white shadow-sm">
        {content}
      </div>
    </div>
  );
}