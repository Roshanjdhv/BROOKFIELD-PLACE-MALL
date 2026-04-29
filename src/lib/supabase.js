import { createClient } from '@supabase/supabase-js'

console.log('Initializing Supabase client...')

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

let supabaseInstance = null;

try {
  const isValidUrl = supabaseUrl && 
                    supabaseUrl.startsWith('http') && 
                    !supabaseUrl.includes('your_supabase_url_here');
  
  const isValidKey = supabaseAnonKey && 
                    !supabaseAnonKey.includes('your_supabase_anon_key_here');

  if (isValidUrl && isValidKey) {
    supabaseInstance = createClient(supabaseUrl, supabaseAnonKey)
    console.log('Supabase client initialized successfully.')
  } else {
    console.warn('Supabase credentials missing or invalid placeholders. Database features will be disabled.')
  }
} catch (e) {
  console.error('Failed to initialize Supabase:', e)
}

// Export a dummy object if supabase failed to initialize to prevent crashes in components
export const supabase = supabaseInstance || {
  from: () => ({
    insert: async () => ({ data: null, error: new Error('Supabase not initialized') }),
    select: () => ({
      order: () => ({ data: [], error: null }),
      eq: () => ({ data: [], error: null }),
      limit: () => ({ data: [], error: null })
    })
  })
}
