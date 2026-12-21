import { Routes, Route, Navigate } from 'react-router-dom';
import PublicRoute from './routes/PublicRoute';
import ProtectedRoute from './routes/ProtectedRoute';
import DashboardLayout from './layouts/DashboardLayout';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Applications from './pages/Applications';
import AddApplication from './pages/AddApplication';
import ViewApplication from './pages/ViewApplication'; // NEW in Batch 3
import EditApplication from './pages/EditApplication'; // NEW in Batch 3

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
          <Route path="/applications/:id" element={<ViewApplication />} /> {/* NEW in Batch 3 */}
          <Route path="/applications/:id/edit" element={<EditApplication />} /> {/* NEW in Batch 3 */}
        </Route>
      </Route>

      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      {/* Temporary catch-all; the NotFound page arrives in Batch 4 */}
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}