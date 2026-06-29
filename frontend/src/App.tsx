import { Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import ClientWelcomePage from './pages/ClientWelcomePage';
import ClientIntakePage from './pages/ClientIntakePage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import { useAuth } from './state/auth';

function ProtectedRoute({ children, allowedRoles }: { children: JSX.Element; allowedRoles: Array<'ADMIN' | 'CLIENT'> }) {
  const auth = useAuth();
  if (!auth.user) {
    return <Navigate to="/login" replace />;
  }
  if (!allowedRoles.includes(auth.user.role)) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/client/welcome"
          element={
            <ProtectedRoute allowedRoles={['CLIENT']}>
              <ClientWelcomePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/client/intake"
          element={
            <ProtectedRoute allowedRoles={['CLIENT']}>
              <ClientIntakePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={['ADMIN']}>
              <AdminDashboardPage />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </div>
  );
}
