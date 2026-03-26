import { createClient } from '@supabase/supabase-js';

/**
 * Initialize Supabase client
 * Uses environment variables for URL and public key
 * @type {import('@supabase/supabase-js').SupabaseClient}
 */
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error(
    'Missing Supabase credentials. Please check your .env file.'
  );
}

export const supabase = createClient(supabaseUrl, supabaseKey);
