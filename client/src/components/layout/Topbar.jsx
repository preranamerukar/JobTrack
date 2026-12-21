import { useLocation } from 'react-router-dom';
import { Menu } from 'lucide-react';

// Page title shown for each route
const getTitle = (pathname) => {
  if (pathname.startsWith('/applications/new')) return 'Add Application';
  if (pathname.startsWith('/applications/') && pathname.endsWith('/edit')) return 'Edit Application'; // NEW in Batch 3
  if (pathname.startsWith('/applications/')) return 'Application Details'; // NEW in Batch 3
  if (pathname.startsWith('/applications')) return 'My Applications';
  return 'Dashboard';
};

export default function Topbar({ user, onMenuClick }) {
  const { pathname } = useLocation();
  const initial = user?.name?.trim().charAt(0).toUpperCase() || '?';

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-gray-200 bg-white px-4 sm:px-6 lg:px-8">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
          className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 lg:hidden"
        >
          <Menu className="h-6 w-6" />
        </button>
        <h1 className="text-lg font-semibold text-gray-900 sm:text-xl">{getTitle(pathname)}</h1>
      </div>

      <div className="flex items-center gap-3">
        <span className="hidden text-sm font-medium text-gray-700 sm:block">{user?.name}</span>
        <div
          className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-600 text-sm font-semibold text-white"
          title={user?.email}
          aria-hidden="true"
        >
          {initial}
        </div>
      </div>
    </header>
  );
}