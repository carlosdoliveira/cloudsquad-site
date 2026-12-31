import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const accessTierSchema = z.enum(['public', 'free', 'insider', 'pro']).default('public');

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
    accessTier: accessTierSchema,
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
    draft: z.boolean().default(false),
    accessTier: accessTierSchema,
  }),
});

const newsletters = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/newsletters' }),
  schema: z.object({
    issueNumber: z.number(),
    title: z.string(),
    subject: z.string(),
    status: z.enum(['draft', 'scheduled', 'ready', 'sent']).default('draft'),
    sendDate: z.coerce.date(),
    audience: z.enum(['all', 'free', 'insider', 'pro']).default('all'),
    preheader: z.string().optional().default(''),
  }),
});

export const collections = { posts, podcast, newsletters };
