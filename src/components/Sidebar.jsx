import { Link, useLocation } from 'react-router-dom';
import MaterialIcon from '../components/MaterialIcon';
import { BRAND } from '../constants/config';

/**
 * Navigation items configuration
 */
const NAV_ITEMS = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    path: '/dashboard',
    icon: 'dashboard',
  },
  {
    id: 'clients',
    label: 'Clients',
    path: '/clients',
    icon: 'people',
  },
  {
    id: 'invoices',
    label: 'Invoices',
    path: '/invoices',
    icon: 'receipt_long',
  },
];

/**
 * Sidebar component - Navigation and branding
 * Shows active page highlighting
 * Fixed position on left side
 */
export default function Sidebar() {
  const location = useLocation();

  /**
   * Check if route is active
   */
  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <aside className="w-64 bg-surface-container border-r border-outline flex flex-col">
      {/* Brand Section */}
      <div className="p-6 border-b border-outline">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-primary rounded-lg">
            <MaterialIcon icon={BRAND.icon} className="text-on-primary text-xl" />
          </div>
          <div>
            <h1 className="font-headline text-lg font-bold text-on-surface">
              {BRAND.name}
            </h1>
            <p className="text-xs text-on-surface-variant">SaaS Platform</p>
          </div>
        </div>
      </div>

      {/* Navigation Section */}
      <nav className="flex-1 overflow-y-auto py-6 px-4">
        <ul className="space-y-2">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.path);
            return (
              <li key={item.id}>
                <Link
                  to={item.path}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                    active
                      ? 'bg-primary text-on-primary shadow-lg'
                      : 'text-on-surface hover:bg-surface-container-high'
                  }`}
                >
                  <MaterialIcon
                    icon={item.icon}
                    className={`text-lg ${active ? 'text-on-primary' : 'text-on-surface-variant'}`}
                  />
                  <span className="font-headline font-semibold">{item.label}</span>

                  {/* Active indicator dot */}
                  {active && (
                    <div className="ml-auto w-2 h-2 rounded-full bg-on-primary" />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer Section */}
      <div className="border-t border-outline p-4">
        <div className="text-center text-xs text-on-surface-variant">
          <p>© 2025 {BRAND.name}</p>
          <p>All rights reserved</p>
        </div>
      </div>
    </aside>
  );
}
