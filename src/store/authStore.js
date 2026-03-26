import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { supabase } from '../lib/supabaseClient';

/**
 * Auth store using Zustand
 * Manages authentication state and provides auth methods
 * Persists session in localStorage for auto-login
 */
export const useAuthStore = create(
  persist(
    (set, get) => ({
      // State
      user: null,
      session: null,
      isLoading: false,
      error: null,

      /**
       * Register new user with email and password
       * @param {string} email - User email
       * @param {string} password - User password
       * @returns {Promise<{user, error}>} Registration result
       */
      register: async (email, password) => {
        set({ isLoading: true, error: null });
        try {
          const { data, error } = await supabase.auth.signUp({
            email,
            password,
          });

          if (error) {
            set({ error: error.message, isLoading: false });
            return { user: null, error: error.message };
          }

          set({
            user: data.user,
            session: data.session,
            isLoading: false,
          });

          return { user: data.user, error: null };
        } catch (err) {
          const errorMessage = err.message || 'Registration failed';
          set({ error: errorMessage, isLoading: false });
          return { user: null, error: errorMessage };
        }
      },

      /**
       * Log in user with email and password
       * @param {string} email - User email
       * @param {string} password - User password
       * @returns {Promise<{user, error}>} Login result
       */
      login: async (email, password) => {
        set({ isLoading: true, error: null });
        try {
          const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password,
          });

          if (error) {
            set({ error: error.message, isLoading: false });
            return { user: null, error: error.message };
          }

          set({
            user: data.user,
            session: data.session,
            isLoading: false,
          });

          return { user: data.user, error: null };
        } catch (err) {
          const errorMessage = err.message || 'Login failed';
          set({ error: errorMessage, isLoading: false });
          return { user: null, error: errorMessage };
        }
      },

      /**
       * Log out current user
       * @returns {Promise<{error}>} Logout result
       */
      logout: async () => {
        set({ isLoading: true, error: null });
        try {
          const { error } = await supabase.auth.signOut();

          if (error) {
            set({ error: error.message, isLoading: false });
            return { error: error.message };
          }

          set({
            user: null,
            session: null,
            isLoading: false,
          });

          return { error: null };
        } catch (err) {
          const errorMessage = err.message || 'Logout failed';
          set({ error: errorMessage, isLoading: false });
          return { error: errorMessage };
        }
      },

      /**
       * Set user and session from auth state
       * Called during initialization and auth state changes
       * @param {Object} user - Supabase user object
       * @param {Object} session - Supabase session object
       */
      setAuth: (user, session) => {
        set({ user, session });
      },

      /**
       * Clear all auth state
       */
      clearAuth: () => {
        set({
          user: null,
          session: null,
          isLoading: false,
          error: null,
        });
      },

      /**
       * Set error message
       * @param {string} error - Error message
       */
      setError: (error) => {
        set({ error });
      },

      /**
       * Check if user is authenticated
       * @returns {boolean} True if user exists
       */
      isAuthenticated: () => {
        return get().user !== null;
      },

      /**
       * Get user email
       * @returns {string|null} User email or null
       */
      getUserEmail: () => {
        return get().user?.email || null;
      },
    }),
    {
      name: 'auth-store', // Key in localStorage
      partialize: (state) => ({
        user: state.user,
        session: state.session,
      }), // Only persist user and session
    }
  )
);
