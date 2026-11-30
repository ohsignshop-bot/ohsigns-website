import { defineCollection, z } from 'astro:content';

const work = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    category: z.enum(['decals', 'uv', 'design', 'other']),
    tags: z.array(z.string()).default([]),
    image: z.string(),          // path relative to /public
    imageAlt: z.string(),
    date: z.coerce.date(),
    featured: z.boolean().default(false),
    client: z.string().optional(),
  }),
});

const nameDesc = z.object({ name: z.string(), desc: z.string() });

const services = defineCollection({
  type: 'data',
  schema: z.object({
    title: z.string(),
    order: z.number().default(0),
    color: z.enum(['cyan', 'magenta', 'yellow']).default('cyan'),
    code: z.string().max(2).default(''),
    seo_description: z.string().default(''),
    card_title: z.string(),
    card_blurb: z.string(),
    card_link_text: z.string().default('Learn more →'),
    intro: z.string(),
    quote_button: z.string().default('Get a Quote'),
    show_sample_link: z.boolean().default(true),
    items_heading: z.string().default('What We Make'),
    items: z.array(nameDesc).default([]),
    side_list: z.object({
      heading: z.string().default(''),
      items: z.array(z.string()).default([]),
      note: z.string().default(''),
    }).optional(),
    process: z.object({
      heading: z.string().default(''),
      steps: z.array(z.object({ title: z.string(), body: z.string() })).default([]),
      button: z.string().default(''),
    }).optional(),
    specs_heading: z.string().default('What to send us.'),
    specs: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
    specs_button: z.string().default(''),
  }),
});

const products = defineCollection({
  type: 'data',
  schema: z.object({
    name: z.string(),
    order: z.number().default(0),
    available: z.boolean().default(true),
    featured: z.boolean().default(false),
    category: z.string().default(''),
    price: z.string().default(''),
    image: z.string().default(''),
    image_alt: z.string().default(''),
    summary: z.string().default(''),
    description: z.string().default(''),
    button_label: z.string().default('Ask about this'),
    button_link: z.string().default(''),
  }),
});

export const collections = { work, services, products };
