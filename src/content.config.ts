import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const pageSchema = z.object({
  title: z.string(),
  seoTitle: z.string(),
  seoDescription: z.string(),
  order: z.number().default(10),
  detailsHeading: z.string().optional(),
  relatedLinkText: z.string().optional(),
  relatedLinkUrl: z.string().optional(),
});

const therapyArticles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/therapy-articles' }),
  schema: pageSchema,
});

const diagnosis = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/diagnosis' }),
  schema: pageSchema,
});

const research = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/research' }),
  schema: pageSchema,
});

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    urlSlug: z.string().nullable().optional(),
    excerpt: z.string(),
    date: z.coerce.date(),
    readTime: z.string().default('3 דקות קריאה'),
    order: z.number().nullable().optional(),
    primaryBadge: z.string(),
    tags: z.array(z.string()).default([]),
    cardImage: z.string().nullable().optional(),
    bodyImage: z.string().nullable().optional(),
    coverImage: z.string().nullable().optional(),
    imageAlt: z.string().nullable().optional(),
    ogImage: z.string().nullable().optional(),
    seoTitle: z.string().nullable().optional(),
    metaDescription: z.string().nullable().optional(),
    youtubeUrl: z.string().nullable().optional(),
  }),});

export const collections = {
  'therapy-articles': therapyArticles,
  diagnosis,
  research,
  articles,
};