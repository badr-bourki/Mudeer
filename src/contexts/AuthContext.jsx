import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import { useAuthStore } from '../store/authStore';

/**
 * AuthContext - Provides authentication state and initialization
 */
export const AuthContext = React.createContext();

/**
 * AuthProvider component
 * Initializes auth state from Supabase session
 * Sets up auth state listener for persistent sessions
 * @param {Object} props
 * @param {React.ReactNode} props.children - Child components
 */
export function AuthProvider({ children }) {
  const [isInitializing, setIsInitializing] = useState(true);
  const { setAuth, clearAuth, session } = useAuthStore();

  useEffect(() => {
    /**
     * Initialize auth from stored session
     */
    const initializeAuth = async () => {
      try {
        // Get the stored session from Supabase
        const {
          data: { session: storedSession },
        } = await supabase.auth.getSession();

        if (storedSession) {
          setAuth(storedSession.user, storedSession);
        } else {
          clearAuth();
        }
      } catch (error) {
        console.error('Auth initialization error:', error);
        clearAuth();
      } finally {
        setIsInitializing(false);
      }
    };

    initializeAuth();

    /**
     * Listen for auth state changes
     * This handles logout, token refresh, etc.
     */
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, currentSession) => {
      if (currentSession) {
        setAuth(currentSession.user, currentSession);
      } else {
        clearAuth();
      }
    });

    // Cleanup subscription on unmount
    return () => {
      subscription?.unsubscribe();
    };
  }, []);

  return (
    <AuthContext.Provider value={{ isInitializing }}>
      {children}
    </AuthContext.Provider>
  );
}
