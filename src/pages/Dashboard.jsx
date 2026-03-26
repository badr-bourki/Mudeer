import { useAuthStore } from '../store/authStore';
import MaterialIcon from '../components/MaterialIcon';

/**
 * Dashboard page - Protected page for authenticated users
 * Shows user profile cards and account overview
 */
export default function Dashboard() {
  const user = useAuthStore((state) => state.user);

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-headline text-4xl font-extrabold text-on-surface mb-2">
          Dashboard
        </h1>
        <p className="text-on-surface-variant">
          Welcome back, {user?.email}
        </p>
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Profile Card */}
        <div className="bg-surface-container p-8 rounded-xl border border-outline hover:border-primary transition-colors">
          <div className="flex items-center gap-4">
            <div className="p-4 rounded-lg bg-surface-container-high">
              <MaterialIcon icon="person" className="text-primary text-2xl" />
            </div>
            <div>
              <p className="text-sm text-on-surface-variant">Email</p>
              <p className="font-headline font-bold text-on-surface">
                {user?.email}
              </p>
            </div>
          </div>
        </div>

        {/* Status Card */}
        <div className="bg-surface-container p-8 rounded-xl border border-outline hover:border-primary transition-colors">
          <div className="flex items-center gap-4">
            <div className="p-4 rounded-lg bg-surface-container-high">
              <MaterialIcon
                icon="verified_user"
                className="text-primary text-2xl"
              />
            </div>
            <div>
              <p className="text-sm text-on-surface-variant">Status</p>
              <p className="font-headline font-bold text-primary">
                Authenticated
              </p>
            </div>
          </div>
        </div>

        {/* Session Card */}
        <div className="bg-surface-container p-8 rounded-xl border border-outline hover:border-primary transition-colors">
          <div className="flex items-center gap-4">
            <div className="p-4 rounded-lg bg-surface-container-high">
              <MaterialIcon
                icon="security"
                className="text-primary text-2xl"
              />
            </div>
            <div>
              <p className="text-sm text-on-surface-variant">Session</p>
              <p className="font-headline font-bold text-on-surface">
                Active
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="mt-12">
        <h2 className="font-headline text-2xl font-bold text-on-surface mb-6">
          Features
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-surface-container p-6 rounded-xl flex items-start gap-4 border border-outline">
            <div className="p-3 rounded-lg bg-surface-container-high flex-shrink-0">
              <MaterialIcon icon="cloud_sync" className="text-primary" />
            </div>
            <div>
              <h3 className="font-headline font-bold text-on-surface mb-1">
                Auto-Sync
              </h3>
              <p className="text-sm text-on-surface-variant">
                Your session persists across browser refreshes
              </p>
            </div>
          </div>

          <div className="bg-surface-container p-6 rounded-xl flex items-start gap-4 border border-outline">
            <div className="p-3 rounded-lg bg-surface-container-high flex-shrink-0">
              <MaterialIcon icon="lock" className="text-primary" />
            </div>
            <div>
              <h3 className="font-headline font-bold text-on-surface mb-1">
                Secure Auth
              </h3>
              <p className="text-sm text-on-surface-variant">
                All credentials handled securely by Supabase
              </p>
            </div>
          </div>

          <div className="bg-surface-container p-6 rounded-xl flex items-start gap-4 border border-outline">
            <div className="p-3 rounded-lg bg-surface-container-high flex-shrink-0">
              <MaterialIcon icon="shield" className="text-primary" />
            </div>
            <div>
              <h3 className="font-headline font-bold text-on-surface mb-1">
                Protected Routes
              </h3>
              <p className="text-sm text-on-surface-variant">
                Access to this page requires authentication
              </p>
            </div>
          </div>

          <div className="bg-surface-container p-6 rounded-xl flex items-start gap-4 border border-outline">
            <div className="p-3 rounded-lg bg-surface-container-high flex-shrink-0">
              <MaterialIcon icon="storage" className="text-primary" />
            </div>
            <div>
              <h3 className="font-headline font-bold text-on-surface mb-1">
                Zustand Store
              </h3>
              <p className="text-sm text-on-surface-variant">
                Global auth state management with persistence
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

