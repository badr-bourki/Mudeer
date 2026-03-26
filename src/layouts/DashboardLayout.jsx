import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';

/**
 * DashboardLayout - Main layout component for authenticated pages
 * Contains sidebar navigation and topbar with user info
 * Wraps all protected page content
 */
export default function DashboardLayout() {
  return (
    <div className="flex h-screen bg-surface-container-lowest">
      {/* Sidebar Navigation */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex flex-col flex-1 overflow-hidden">
        {/* Topbar */}
        <Topbar />

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
