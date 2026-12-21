import { Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Spinner from './components/ui/Spinner';
import PublicRoute from './routes/PublicRoute';
import ProtectedRoute from './routes/ProtectedRoute';
import DashboardLayout from './layouts/DashboardLayout';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Applications from './pages/Applications';
import AddApplication from './pages/AddApplication';
import ViewApplication from './pages/ViewApplication';
import EditApplication from './pages/EditApplication';
import NotFound from './pages/NotFound'; // NEW in Batch 4c

// Layout for unknown URLs (NEW in Batch 4c).
// - Logged in: show the 404 page inside the normal dashboard layout.
// - Logged out: show the 404 page on its own (no redirect to Login).
function CatchAllLayout() {
  const { user, loading } = useAuth();

  // Wait until we know whether the saved login is still valid
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Spinner />
      </div>
    );
  }

  return user ? <DashboardLayout /> : <Outlet />;
}

export default function App() {
  return (
    <Routes>
      {/* Only for logged-out users */}
      <Route element={<PublicRoute />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>

      {/* Only for logged-in users. DashboardLayout wraps every page inside it. */}
      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/applications" element={<Applications />} />
          <Route path="/applications/new" element={<AddApplication />} />
          <Route path="/applications/:id" element={<ViewApplication />} />
          <Route path="/applications/:id/edit" element={<EditApplication />} />
        </Route>
      </Route>

      <Route path="/" element={<Navigate to="/dashboard" replace />} />

      {/* Any other URL: 404 page (NEW in Batch 4c) */}
      <Route element={<CatchAllLayout />}>
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}