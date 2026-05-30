import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const url = import.meta.env.PUBLIC_SUPABASE_URL;
const anonKey = import.meta.env.PUBLIC_SUPABASE_ANON_KEY;

if (!url || !anonKey) {
  console.warn(
    '[supabase] PUBLIC_SUPABASE_URL or PUBLIC_SUPABASE_ANON_KEY missing. Set them in .env (local) or Vercel project settings.'
  );
}

export const supabase: SupabaseClient = createClient(url ?? '', anonKey ?? '', {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
});

export type Recipe = {
  id: string;
  title: string;
  description: string | null;
  category: string;
  tags: string[];
  prep_time: string | null;
  cook_time: string | null;
  servings: number | null;
  difficulty: 'Easy' | 'Medium' | 'Hard' | null;
  image_url: string | null;
  tiktok_url: string | null;
  ingredients: string;
  instructions: string;
  featured: boolean;
  created_at: string;
  updated_at: string;
};

export type NewRecipe = Omit<Recipe, 'id' | 'created_at' | 'updated_at'>;
