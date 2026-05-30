import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const recipes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/recipes' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    category: z.string(),
    tags: z.array(z.string()).default([]),
    prepTime: z.string().optional(),
    cookTime: z.string().optional(),
    servings: z.number().optional(),
    difficulty: z.enum(['Easy', 'Medium', 'Hard']).optional(),
    image: z.string().optional(),
    tiktok: z.string().url().optional(),
    featured: z.boolean().default(false),
    date: z.coerce.date().optional(),
  }),
});

export const collections = { recipes };
