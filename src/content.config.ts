import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const optionalDate = z.preprocess(
  (val) => (val === '' || val === null || val === undefined ? undefined : val),
  z.coerce.date().optional()
);

const posts = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/posts' }),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().optional().default(''),
    date: z.coerce.date(),
    updated: optionalDate,
    tags: z
      .array(z.string().trim().min(1))
      .optional()
      .default([]),
    draft: z.boolean().optional().default(false),
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/pages' }),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().optional().default(''),
  }),
});

export const collections = { posts, pages };
