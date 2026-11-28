import { defineCollection, reference } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { CATEGORY_IDS } from './lib/categories';

const posts = defineCollection({
  // One folder per post: src/content/posts/<slug>/index.md with its images beside it.
  // A single file src/content/posts/<slug>.md works too.
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/posts' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      date: z.coerce.date(),
      updated: z.coerce.date().optional(),
      authors: z.array(reference('authors')).min(1),
      category: z.enum(CATEGORY_IDS),
      tags: z.array(z.string()).default([]),
      thumbnail: image().optional(),
      thumbnailAlt: z.string().optional(),
      draft: z.boolean().default(false),
    }),
});

const authors = defineCollection({
  loader: file('src/content/authors.json'),
  schema: z.object({
    name: z.string(),
    role: z.string().optional(),
    bio: z.string(),
    github: z.string().optional(),
    // Image URL. Left out, the GitHub profile picture is used.
    avatar: z.string().optional(),
  }),
});

export const collections = { posts, authors };
