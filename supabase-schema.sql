-- ============================================================
-- Lutuin Natin — Supabase schema
-- Run this in your Supabase project: SQL Editor → New query → paste → Run
-- ============================================================

create table if not exists public.recipes (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  category text not null,
  tags text[] not null default '{}',
  prep_time text,
  cook_time text,
  servings int,
  difficulty text check (difficulty in ('Easy', 'Medium', 'Hard')),
  image_url text,
  tiktok_url text,
  ingredients text not null default '',
  instructions text not null default '',
  featured boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists recipes_created_at_idx on public.recipes (created_at desc);
create index if not exists recipes_category_idx on public.recipes (category);

-- updated_at trigger
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end $$;

drop trigger if exists recipes_set_updated_at on public.recipes;
create trigger recipes_set_updated_at
  before update on public.recipes
  for each row execute function public.set_updated_at();

-- ============================================================
-- Row Level Security
-- Anyone can READ recipes. Only logged-in users can INSERT/UPDATE/DELETE.
-- ============================================================

alter table public.recipes enable row level security;

drop policy if exists "Public can read recipes" on public.recipes;
create policy "Public can read recipes"
  on public.recipes for select
  using (true);

drop policy if exists "Authenticated can insert" on public.recipes;
create policy "Authenticated can insert"
  on public.recipes for insert
  to authenticated
  with check (true);

drop policy if exists "Authenticated can update" on public.recipes;
create policy "Authenticated can update"
  on public.recipes for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Authenticated can delete" on public.recipes;
create policy "Authenticated can delete"
  on public.recipes for delete
  to authenticated
  using (true);

-- ============================================================
-- Sample recipes (delete or edit later from the website)
-- ============================================================

insert into public.recipes (title, description, category, tags, prep_time, cook_time, servings, difficulty, image_url, tiktok_url, ingredients, instructions, featured)
values
(
  'Chicken Adobo',
  'The classic Filipino comfort dish — chicken braised in soy sauce, vinegar, garlic, and bay leaves.',
  'Ulam',
  ARRAY['chicken', 'classic', 'soy sauce', 'vinegar'],
  '10 mins',
  '40 mins',
  4,
  'Easy',
  'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=800',
  'https://www.tiktok.com/@panlasangpinoy/video/7234567890123456789',
  '1 kg chicken (thighs and drumsticks), cut into pieces
1/2 cup soy sauce
1/3 cup cane vinegar
1 whole head garlic, crushed
3 bay leaves
1 tsp whole peppercorns
1 tbsp brown sugar
1 cup water
2 tbsp cooking oil
Salt to taste',
  'Marinate chicken with soy sauce, half the garlic, and peppercorns for 30 minutes.
Heat oil in a pot. Sear the chicken until lightly browned on all sides.
Toss in the rest of the garlic and bay leaves. Stir 30 seconds until fragrant.
Pour in the marinade and water. Bring to a boil, lower heat, cover, simmer 25 minutes.
Add vinegar — do NOT stir for 3 minutes. Then stir, add brown sugar, simmer uncovered 10 minutes until sauce thickens.
Taste, adjust salt, serve hot with rice.',
  true
),
(
  'Sinigang na Baboy',
  'A sour and savory pork soup with tamarind broth and fresh vegetables.',
  'Sabaw',
  ARRAY['pork', 'soup', 'sour', 'comfort food'],
  '15 mins',
  '1 hr',
  6,
  'Easy',
  'https://images.unsplash.com/photo-1547592180-85f173990554?w=800',
  'https://www.tiktok.com/@kawalingpinoy/video/7245678901234567890',
  '1 kg pork ribs or pork belly
1 large onion, quartered
2 large tomatoes, quartered
1 pack sinigang sa sampalok mix
1 medium radish, sliced
1 bunch string beans
1 bunch kangkong
2 long green chilies
2 pieces gabi (optional)
2 L water
Fish sauce to taste',
  'Boil pork, onion, tomatoes in water. Skim off scum.
Lower heat, simmer 45 minutes until pork is tender.
Add gabi (if using), simmer 10 minutes.
Stir in sinigang mix. Taste — add more if you want sourer.
Add radish (3 mins), then string beans (3 mins), chilies, finally kangkong (1 min).
Season with fish sauce. Serve hot with rice.',
  true
),
(
  'Pancit Canton',
  'Stir-fried egg noodles loaded with pork, shrimp, and vegetables — a party staple.',
  'Pancit',
  ARRAY['noodles', 'stir-fry', 'pork', 'shrimp'],
  '20 mins',
  '25 mins',
  6,
  'Medium',
  'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=800',
  'https://www.tiktok.com/@panlasangpinoy/video/7256789012345678901',
  '250 g pancit canton noodles
200 g pork, thinly sliced
200 g shrimp, peeled
1 piece Chinese sausage, sliced
1 medium carrot, julienned
1 cup cabbage, shredded
1 cup snow peas
1 small head broccoli florets
4 cloves garlic, minced
1 medium onion, sliced
4 cups chicken broth
3 tbsp soy sauce
2 tbsp oyster sauce
Calamansi for serving',
  'Sauté garlic and onion until fragrant.
Cook pork and sausage 5 minutes. Add shrimp, cook 2 minutes more, set aside half.
Toss in carrot, broccoli, snow peas. Stir-fry 2 minutes.
Pour in broth, soy sauce, oyster sauce. Bring to boil.
Add noodles. Submerge, stir occasionally, 5-7 minutes until soft.
Add cabbage last for 1 minute. Top with reserved shrimp. Serve with calamansi.',
  false
);

-- Done! Check Table Editor → recipes — you should see 3 rows.
