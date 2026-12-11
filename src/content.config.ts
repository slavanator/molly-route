import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const bilingual = z.object({ uk: z.string(), en: z.string() });

const works = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/works' }),
  schema: ({ image }) =>
    z.object({
      title: bilingual,
      image: image(),
      year: z.number().optional(),
      medium: bilingual.optional(),
      size: z.string().optional(), // напр. "30 × 40 cm"
      series: bilingual.optional(),
      // available | sold | collection | nfs (not for sale) | unknown
      status: z.enum(['available', 'sold', 'collection', 'nfs', 'unknown']).default('unknown'),
      price: z.string().optional(),
      added: z.coerce.date().optional(), // дата добавления на сайт — для «Нове»
      featured: z.boolean().default(false),
      draft: z.boolean().default(false),
    }),
});

export const collections = { works };
