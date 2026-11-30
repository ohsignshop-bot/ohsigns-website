import { getCollection } from 'astro:content';
import { marked } from 'marked';
import { existsSync } from 'node:fs';
import { join } from 'node:path';

export const COLOR_VAR = {
  cyan: 'var(--cyan)',
  magenta: 'var(--magenta)',
  yellow: 'var(--yellow)',
} as const;

/** Editor text with [links](/url) and **bold** → inline HTML (no <p> wrapper). */
export const inlineMd = (s = '') => marked.parseInline(s) as string;

/** Editor text with paragraphs and formatting → block HTML. */
export const blockMd = (s = '') => marked.parse(s) as string;

/** Plain multi-line text → HTML with <br/> line breaks, safely escaped. */
export const lines = (s = '') =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!))
   .replace(/\n/g, '<br/>');

export async function getServices() {
  return (await getCollection('services')).sort((a, b) => a.data.order - b.data.order);
}

export async function getProducts() {
  return (await getCollection('products'))
    .filter((p) => p.data.available)
    .sort((a, b) => a.data.order - b.data.order || a.data.name.localeCompare(b.data.name));
}

/** Returns the .webp sibling of a /public PNG/JPG if one exists, else null. */
export function webpSibling(src: string) {
  if (!/\.(png|jpe?g)$/i.test(src) || /^https?:/i.test(src)) return null;
  const webp = src.replace(/\.(png|jpe?g)$/i, '.webp');
  return existsSync(join(process.cwd(), 'public', webp)) ? webp : null;
}
