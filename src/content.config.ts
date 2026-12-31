import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional().default(''),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    slug: z.string().optional(),
    featureImage: z.string().optional(),
    tags: z.array(z.string()).default(['Cloud']),
    draft: z.boolean().default(false),
  }),
});

const podcast = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/podcast' }),
  schema: z.object({
    episodeNumber: z.number(),
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    duration: z.string().optional().default(''),
    spotifyEmbedUrl: z.string().optional().default(''),
    githubUrl: z.string().optional().default(''),
    tags: z.array(z.string()).default(['Podcast']),
  }),
});

export const collections = { posts, podcast };
