import { getCollection } from 'astro:content';

/** Drafts are visible in dev, hidden in production builds. */
const visible = (d: { draft?: boolean }) => import.meta.env.DEV || !d.draft;

export async function getCases() {
  return (await getCollection('cases', ({ data }) => visible(data))).sort(
    (a, b) => a.data.order - b.data.order,
  );
}

export async function getLab() {
  return (await getCollection('lab', ({ data }) => visible(data))).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  );
}
