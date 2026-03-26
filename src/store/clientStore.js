import { create } from 'zustand';
import { supabase } from '../lib/supabaseClient';

/**
 * Client store using Zustand
 * Manages client CRUD operations and state
 * Each client is linked to the authenticated user
 */
export const useClientStore = create((set, get) => ({
  // State
  clients: [],
  isLoading: false,
  error: null,
  selectedClient: null,

  /**
   * Fetch all clients for current user
   * @param {string} userId - Current authenticated user ID
   * @returns {Promise<{clients, error}>}
   */
  fetchClients: async (userId) => {
    set({ isLoading: true, error: null });
    try {
      const { data, error } = await supabase
        .from('clients')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      if (error) throw error;

      set({ clients: data || [], isLoading: false });
      return { clients: data || [], error: null };
    } catch (err) {
      const errorMessage = err.message || 'Failed to fetch clients';
      set({ error: errorMessage, isLoading: false });
      return { clients: [], error: errorMessage };
    }
  },

  /**
   * Create new client
   * @param {string} userId - Current authenticated user ID
   * @param {Object} clientData - Client data (name, email, company, phone, status)
   * @returns {Promise<{client, error}>}
   */
  createClient: async (userId, clientData) => {
    set({ isLoading: true, error: null });
    try {
      const { data, error } = await supabase
        .from('clients')
        .insert([
          {
            user_id: userId,
            ...clientData,
          },
        ])
        .select();

      if (error) throw error;

      const newClient = data?.[0];
      if (newClient) {
        set((state) => ({
          clients: [newClient, ...state.clients],
          isLoading: false,
        }));
      }

      return { client: newClient, error: null };
    } catch (err) {
      const errorMessage = err.message || 'Failed to create client';
      set({ error: errorMessage, isLoading: false });
      return { client: null, error: errorMessage };
    }
  },

  /**
   * Update existing client
   * @param {string} clientId - Client ID to update
   * @param {Object} clientData - Updated client data
   * @returns {Promise<{client, error}>}
   */
  updateClient: async (clientId, clientData) => {
    set({ isLoading: true, error: null });
    try {
      const { data, error } = await supabase
        .from('clients')
        .update({
          ...clientData,
          updated_at: new Date().toISOString(),
        })
        .eq('id', clientId)
        .select();

      if (error) throw error;

      const updatedClient = data?.[0];
      if (updatedClient) {
        set((state) => ({
          clients: state.clients.map((c) =>
            c.id === clientId ? updatedClient : c
          ),
          selectedClient: updatedClient,
          isLoading: false,
        }));
      }

      return { client: updatedClient, error: null };
    } catch (err) {
      const errorMessage = err.message || 'Failed to update client';
      set({ error: errorMessage, isLoading: false });
      return { client: null, error: errorMessage };
    }
  },

  /**
   * Delete client
   * @param {string} clientId - Client ID to delete
   * @returns {Promise<{success, error}>}
   */
  deleteClient: async (clientId) => {
    set({ isLoading: true, error: null });
    try {
      const { error } = await supabase
        .from('clients')
        .delete()
        .eq('id', clientId);

      if (error) throw error;

      set((state) => ({
        clients: state.clients.filter((c) => c.id !== clientId),
        selectedClient:
          state.selectedClient?.id === clientId ? null : state.selectedClient,
        isLoading: false,
      }));

      return { success: true, error: null };
    } catch (err) {
      const errorMessage = err.message || 'Failed to delete client';
      set({ error: errorMessage, isLoading: false });
      return { success: false, error: errorMessage };
    }
  },

  /**
   * Set selected client
   * @param {Object|null} client - Client to select or null
   */
  setSelectedClient: (client) => {
    set({ selectedClient: client });
  },

  /**
   * Clear error message
   */
  clearError: () => {
    set({ error: null });
  },
}));
