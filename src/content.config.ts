import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const profile = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/profile' }),
  schema: z.object({ name: z.string(), role: z.string(), intro: z.string() }),
});

const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  schema: z.object({
    title: z.string(),
    category: z.string(),
    description: z.string(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    presentation: z.enum(['image', 'typographic']).default('image'),
    detail: z.boolean().default(false),
    role: z.string().optional(),
    featured: z.boolean().default(false),
    order: z.number().default(99),
  }),
});
export const collections = { profile, work };
