import { createClient } from '@supabase/supabase-js';

const url = "https://mvudkqxlkhwexmnkxfmn.supabase.co";
const anonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im12dWRrcXhsa2h3ZXhtbmt4Zm1uIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODAxMjIyNzMsImV4cCI6MjA5NTY5ODI3M30.qLySi7lzBu0oXln-eu0k2yo6RveB8oPHgHKi9yC6l60";
const supabaseConfigured = Boolean(anonKey);
if (!supabaseConfigured) {
  console.warn(
    "[supabase] PUBLIC_SUPABASE_URL or PUBLIC_SUPABASE_ANON_KEY missing. Set them in .env (local) or Vercel project settings."
  );
}
const supabase = createClient(
  url,
  anonKey,
  {
    auth: {
      persistSession: true,
      autoRefreshToken: true
    }
  }
);

export { supabaseConfigured as a, supabase as s };
