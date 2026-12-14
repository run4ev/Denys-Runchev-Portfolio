import { getCollection } from 'astro:content';

/** Drafts are visible in dev, hidden in production builds. */
const visible = (d: { draft?: boolean }) => import.meta.env.DEV || !d.draft;

/** Listed cases (Work index, case nav). Alternative versions (variantOf) are excluded. */
export async function getCases() {
  return (await getCollection('cases', ({ data }) => visible(data) && !data.variantOf)).sort(
    (a, b) => a.data.order - b.data.order,
  );
}

/** Unlisted alternative versions of cases, reachable only by URL. */
export async function getVariants() {
  return getCollection('cases', ({ data }) => visible(data) && !!data.variantOf);
}

export async function getLab() {
  return (await getCollection('lab', ({ data }) => visible(data))).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  );
}
