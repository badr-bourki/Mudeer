import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import Button from '../components/Button';
import MaterialIcon from '../components/MaterialIcon';

/**
 * Topbar component - User info and logout
 * Fixed at top of dashboard
 * Shows user email and account options
 */
export default function Topbar() {
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const isLoading = useAuthStore((state) => state.isLoading);

  /**
   * Handle logout
   */
  const handleLogout = async () => {
    const { error } = await logout();

    if (!error) {
      navigate('/login');
    }
  };

  /**
   * Extract email name part
   */
  const getEmailName = () => {
    return user?.email?.split('@')[0] || 'User';
  };

  return (
    <header className="bg-surface-container border-b border-outline h-16 flex items-center justify-between px-8">
      {/* Left side - Empty or could add breadcrumbs */}
      <div></div>

      {/* Right side - User info and logout */}
      <div className="flex items-center gap-6">
        {/* User Info */}
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-full bg-surface-container-high">
            <MaterialIcon icon="person" className="text-on-surface-variant text-lg" />
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-on-surface capitalize">
              {getEmailName()}
            </p>
            <p className="text-xs text-on-surface-variant">{user?.email}</p>
          </div>
        </div>

        {/* Divider */}
        <div className="hidden sm:block w-px h-6 bg-outline"></div>

        {/* Logout Button */}
        <Button
          onClick={handleLogout}
          disabled={isLoading}
          variant="tertiary"
          className="w-auto px-4"
          icon="logout"
        >
          <span className="hidden sm:inline">Logout</span>
        </Button>
      </div>
    </header>
  );
}
