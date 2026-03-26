import { useEffect, useState } from 'react';
import { useAuthStore } from '../store/authStore';
import { useClientStore } from '../store/clientStore';
import ClientForm from '../components/ClientForm';
import ClientCard from '../components/ClientCard';
import Button from '../components/Button';
import MaterialIcon from '../components/MaterialIcon';

/**
 * Clients Page - Complete Client Management System
 * 
 * Features:
 * - Fetch all clients from Supabase (user-scoped)
 * - Create new clients with form validation
 * - Edit existing client details
 * - Delete clients with confirmation
 * - Real-time UI updates
 * - Comprehensive error handling
 * - Loading and empty states
 * 
 * Data Flow:
 * 1. Fetch clients with user_id filter on component mount
 * 2. Display in responsive grid layout
 * 3. Form toggled for create/edit operations
 * 4. Actions immediately update UI and Supabase
 * 5. Error messages shown with retry option
 */
export default function Clients() {
  // Get authenticated user from Zustand store
  const user = useAuthStore((state) => state.user);

  // Get client data and loading/error states from Zustand store
  const clients = useClientStore((state) => state.clients);
  const isLoading = useClientStore((state) => state.isLoading);
  const error = useClientStore((state) => state.error);
  const selectedClient = useClientStore((state) => state.selectedClient);

  // Get store action methods
  const fetchClients = useClientStore((state) => state.fetchClients);
  const createClient = useClientStore((state) => state.createClient);
  const updateClient = useClientStore((state) => state.updateClient);
  const deleteClient = useClientStore((state) => state.deleteClient);
  const setSelectedClient = useClientStore((state) => state.setSelectedClient);
  const clearError = useClientStore((state) => state.clearError);

  // Local UI state
  const [showForm, setShowForm] = useState(false);

  /**
   * Fetch clients on component mount
   * Re-fetches whenever user ID changes (e.g., after login)
   */
  useEffect(() => {
    if (user?.id) {
      fetchClients(user.id);
    }
  }, [user?.id, fetchClients]);

  /**
   * Handle form submission for both create and update operations
   * @param {Object} formData - Form data (name, email, company, phone, status)
   */
  const handleFormSubmit = async (formData) => {
    if (selectedClient) {
      // Update existing client
      const { error } = await updateClient(selectedClient.id, formData);
      if (!error) {
        setShowForm(false);
        setSelectedClient(null);
      }
    } else {
      // Create new client
      const { error } = await createClient(user.id, formData);
      if (!error) {
        setShowForm(false);
      }
    }
  };

  /**
   * Handle edit button - Opens form with client data pre-filled
   * @param {Object} client - Client to edit
   */
  const handleEditClick = (client) => {
    setSelectedClient(client);
    setShowForm(true);
    clearError();
  };

  /**
   * Handle delete button - Shows confirmation then deletes from Supabase
   * @param {Object} client - Client to delete
   */
  const handleDeleteClick = async (client) => {
    if (window.confirm(`Are you sure you want to delete "${client.name}"? This action cannot be undone.`)) {
      await deleteClient(client.id);
    }
  };

  /**
   * Handle cancel form button - Closes form and clears state
   */
  const handleCancel = () => {
    setShowForm(false);
    setSelectedClient(null);
    clearError();
  };

  /**
   * Handle add new client button - Opens empty form for new client
   */
  const handleAddNewClient = () => {
    setSelectedClient(null);
    setShowForm(true);
    clearError();
  };

  return (
    <div className="p-8">
      {/* Page Header */}
      <div className="mb-12">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="font-headline text-4xl font-extrabold text-on-surface mb-2">
              Clients
            </h1>
            <p className="text-on-surface-variant">
              Manage and organize your client relationships
            </p>
          </div>

          {/* Add Client Button - Hidden when form is open */}
          {!showForm && (
            <Button
              onClick={handleAddNewClient}
              variant="primary"
              className="w-auto px-6"
              icon="person_add"
            >
              Add Client
            </Button>
          )}
        </div>
      </div>

      {/* Main Content Grid - Responsive layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form Section - Left Column (1/3 width when visible) */}
        {showForm && (
          <div className="lg:col-span-1">
            <ClientForm
              client={selectedClient}
              onSubmit={handleFormSubmit}
              onCancel={handleCancel}
              isLoading={isLoading}
              error={error}
            />
          </div>
        )}

        {/* Clients List Section - Right Column (2/3 or full width) */}
        <div className={showForm ? 'lg:col-span-2' : 'lg:col-span-3'}>
          {/* Statistics Cards - Shows only when clients exist */}
          {clients.length > 0 && (
            <div className="mb-8 grid grid-cols-3 gap-4">
              {/* Total Clients Card */}
              <div className="bg-surface-container p-4 rounded-lg">
                <p className="text-sm text-on-surface-variant">Total Clients</p>
                <p className="text-2xl font-bold text-on-surface">
                  {clients.length}
                </p>
              </div>

              {/* Active Clients Card */}
              <div className="bg-surface-container p-4 rounded-lg">
                <p className="text-sm text-on-surface-variant">Active</p>
                <p className="text-2xl font-bold text-green-600">
                  {clients.filter((c) => c.status === 'active').length}
                </p>
              </div>

              {/* Prospects Card */}
              <div className="bg-surface-container p-4 rounded-lg">
                <p className="text-sm text-on-surface-variant">Prospects</p>
                <p className="text-2xl font-bold text-blue-600">
                  {clients.filter((c) => c.status === 'prospect').length}
                </p>
              </div>
            </div>
          )}

          {/* Empty State - Shows when no clients and not loading/in form */}
          {clients.length === 0 && !showForm && !isLoading && (
            <div className="bg-surface-container rounded-xl p-12 text-center">
              <div className="flex justify-center mb-4">
                <div className="p-4 rounded-full bg-surface-container-high">
                  <MaterialIcon
                    icon="person"
                    className="text-4xl text-on-surface-variant"
                  />
                </div>
              </div>
              <h3 className="font-headline text-xl font-bold text-on-surface mb-2">
                No clients yet
              </h3>
              <p className="text-on-surface-variant mb-6">
                Start by creating your first client record. Click the button above to get started.
              </p>
              <Button
                onClick={handleAddNewClient}
                variant="primary"
                className="w-auto px-6"
                icon="person_add"
              >
                Add First Client
              </Button>
            </div>
          )}

          {/* Clients Grid - Responsive cards layout */}
          {clients.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {clients.map((client) => (
                <ClientCard
                  key={client.id}
                  client={client}
                  onEdit={handleEditClick}
                  onDelete={handleDeleteClick}
                  isLoading={isLoading}
                />
              ))}
            </div>
          )}

          {/* Loading State - Spinner while fetching clients */}
          {isLoading && clients.length === 0 && (
            <div className="bg-surface-container rounded-xl p-12 text-center">
              <div className="mb-4 flex justify-center">
                <MaterialIcon
                  icon="hourglass_top"
                  className="text-3xl text-on-surface-variant animate-spin"
                />
              </div>
              <p className="text-on-surface-variant font-medium">
                Loading your clients...
              </p>
            </div>
          )}

          {/* Error State - Shows when fetch fails */}
          {error && clients.length === 0 && !isLoading && (
            <div className="bg-error/10 border border-error rounded-xl p-8 text-center">
              <div className="flex justify-center mb-4">
                <MaterialIcon
                  icon="error_outline"
                  className="text-4xl text-error"
                />
              </div>
              <h3 className="font-headline text-lg font-bold text-error mb-2">
                Failed to Load Clients
              </h3>
              <p className="text-error/80 mb-6 max-w-md mx-auto">
                {error}
              </p>
              <Button
                onClick={() => user?.id && fetchClients(user.id)}
                variant="primary"
                className="w-auto px-6"
                icon="refresh"
              >
                Try Again
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
