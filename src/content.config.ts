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

export const collections = {
  'therapy-articles': therapyArticles,
  diagnosis,
  research,
};