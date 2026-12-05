import { defineCollection, z } from 'astro:content';

/** The website editor saves empty optional fields as null; treat that the same as "not set". */
const opt = <T extends z.ZodTypeAny>(schema: T) =>
  z.preprocess((v) => (v === null ? undefined : v), schema);

const str = (fallback = '') => opt(z.string().default(fallback));
const list = <T extends z.ZodTypeAny>(item: T) => opt(z.array(item).default([]));

const work = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    category: z.enum(['decals', 'uv', 'design', 'other']),
    tags: list(z.string()),
    image: z.string(),          // path relative to /public
    imageAlt: z.string(),
    date: z.coerce.date(),
    featured: opt(z.boolean().default(false)),
    client: opt(z.string().optional()),
  }),
});

const nameDesc = z.object({ name: z.string(), desc: str() });

const services = defineCollection({
  type: 'data',
  schema: z.object({
    title: z.string(),
    order: opt(z.number().default(0)),
    color: opt(z.enum(['cyan', 'magenta', 'yellow']).default('cyan')),
    code: opt(z.string().max(2).default('')),
    seo_description: str(),
    card_title: z.string(),
    card_blurb: z.string(),
    card_link_text: str('Learn more →'),
    intro: z.string(),
    quote_button: str('Get a Quote'),
    items_heading: str('What We Make'),
    items: list(nameDesc),
    side_list: opt(z.object({
      heading: str(),
      items: list(z.string()),
      note: str(),
    }).optional()),
    process: opt(z.object({
      heading: str(),
      steps: list(z.object({ title: z.string(), body: str() })),
      button: str(),
    }).optional()),
    specs_heading: str('What to send us.'),
    specs: list(z.object({ label: z.string(), value: str() })),
    specs_button: str(),
  }),
});

const products = defineCollection({
  type: 'data',
  schema: z.object({
    name: z.string(),
    order: opt(z.number().default(0)),
    available: opt(z.boolean().default(true)),
    featured: opt(z.boolean().default(false)),
    category: str(),
    price: str(),
    image: str(),
    image_alt: str(),
    summary: str(),
    description: str(),
    button_label: str('Ask about this'),
    button_link: str(),
  }),
});

export const collections = { work, services, products };
