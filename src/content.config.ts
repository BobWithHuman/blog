import { defineCollection, reference } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  // One folder per post: src/content/posts/<slug>/index.md with its images beside it.
  // A single file src/content/posts/<slug>.md works too.
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/posts' }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string(),
        description: z.string(),
        date: z.coerce.date(),
        updated: z.coerce.date().optional(),
        // Dev log posts leave this out; they are the team's and show no author
        authors: z.array(reference('authors')).min(1).optional(),
        // Posts are grouped by author now; older posts may still carry a category
        category: z.string().optional(),
        tags: z.array(z.string()).default([]),
        thumbnail: image().optional(),
        thumbnailAlt: z.string().optional(),
        // Older name for thumbnail, still accepted
        hero: image().optional(),
        heroAlt: z.string().optional(),
        draft: z.boolean().default(false),
        // Hidden everywhere, even in `astro dev`; for posts kept aside until their turn
        hidden: z.boolean().default(false),
        // Dev log: which project week this post covers (0 = the week before the start, then 1–16)
        week: z.number().int().min(0).max(16).optional(),
        // Dev log: the decisions made that week, one line each. Each matches a `### ` heading in the body
        decisions: z.array(z.string()).default([]),
      })
      .transform(({ hero, heroAlt, authors, ...data }) => ({
        ...data,
        authors: authors ?? [{ collection: 'authors' as const, id: 'withhuman' }],
        thumbnail: data.thumbnail ?? hero,
        thumbnailAlt: data.thumbnailAlt ?? heroAlt,
      })),
});

const authors = defineCollection({
  loader: file('src/content/authors.json'),
  schema: z.object({
    name: z.string(),
    role: z.string().optional(),
    bio: z.string().optional(),
    github: z.string().optional(),
    // Listed under 팀원 on the team page
    team: z.boolean().default(false),
    // "/avatars/x.png" for a file in public/avatars, or a full URL.
    // Left out, the GitHub profile picture is used.
    avatar: z.string().optional(),
  }),
});

export const collections = { posts, authors };
