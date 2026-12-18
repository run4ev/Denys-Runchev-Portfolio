import type { ImageMetadata } from 'astro';

/**
 * UI guideline pages for the People Management System case, in Figma order (Strip slides).
 * Every page is exported at the same 3:4 size (width-fit, top-aligned) so the strip reads evenly.
 */
const files = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/cases/people-management-system/guidelines/*.webp',
  { eager: true },
);

const pages: [string, string][] = [
  ['colour', 'Colour'],
  ['elevation', 'Elevation'],
  ['typography', 'Typography'],
  ['icons', 'Icons'],
  ['buttons', 'Buttons'],
  ['forms', 'Forms'],
  ['controls', 'Controls'],
  ['table-usage', 'Table usage'],
  ['tables', 'Tables'],
  ['modals', 'Modals'],
  ['comments', 'Comments'],
  ['upload', 'Upload'],
];

export const guidelines = pages.map(([file, label]) => {
  const mod = files[`../assets/cases/people-management-system/guidelines/${file}.webp`];
  if (!mod) throw new Error(`Missing guideline page ${file}.webp`);
  return { src: mod.default, label };
});
