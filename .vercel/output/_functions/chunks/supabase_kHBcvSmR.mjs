import { createClient } from '@supabase/supabase-js';

{
  console.warn(
    "[supabase] PUBLIC_SUPABASE_URL or PUBLIC_SUPABASE_ANON_KEY missing. Set them in .env (local) or Vercel project settings."
  );
}
const supabase = createClient("", "", {
  auth: {
    persistSession: true,
    autoRefreshToken: true
  }
});

export { supabase as s };
