import { Navigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { useAuthContext } from '../hooks/useAuth';

/**
 * ProtectedRoute component
 * Redirects to login if user is not authenticated
 * Shows loading state while auth is initializing
 * @param {Object} props
 * @param {React.ReactNode} props.children - Component to render if authenticated
 */
export default function ProtectedRoute({ children }) {
  const isAuthenticated = useAuthStore((state) => state.user !== null);
  const { isInitializing } = useAuthContext();

  // Show loading state while auth is initializing
  if (isInitializing) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface-container-lowest">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          <p className="mt-4 text-on-surface-variant">Loading...</p>
        </div>
      </div>
    );
  }

  // Redirect to login if not authenticated
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Render protected component
  return children;
}
