import type { ImageMetadata } from 'astro';

/**
 * Slide decks for the alternative Interstack case (Figma: Research Outcomes, Brand Strategy,
 * Brandbook OUTCOME, used by the hero stage via frontmatter). Files: src/assets/cases/interstack/alt/<deck>/<NN>.jpg, in canvas order.
 * Labels feed the lightbox and screen readers.
 */
const files = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/cases/interstack/alt/*/*.jpg',
  { eager: true },
);

const deck = (name: string, labels: Record<string, string>) =>
  // keys like "10" are integer-like and would otherwise come before "01"
  Object.entries(labels)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([n, label]) => {
      const file = files[`../assets/cases/interstack/alt/${name}/${n}.jpg`];
      if (!file) throw new Error(`Missing slide ${name}/${n}.jpg`);
      return { src: file.default, label };
    });

export const research = deck('research', {
  '01': 'Research outcomes — cover',
  '02': 'Contents',
  '03': 'Contents, continued',
  '04': 'Purpose of the analysis',
  '05': 'The product idea',
  '06': 'Research objectives',
  '07': 'Methodology',
  '08': 'Who are our users?',
  '09': 'Talent persona',
  '10': 'Recruiter persona',
  '11': 'Job resources and favourite filters',
  '13': 'What users like and dislike',
  '14': 'Associations — anonymous job search',
  '15': 'Associations — community and network',
  '16': 'Colour preferences',
  '17': 'User research output',
  '18': 'Who are our competitors?',
  '19': 'Competitor landscape',
  '20': 'National and international competitors',
  '21': 'Pros and cons — national',
  '22': 'Pros and cons — international',
  '23': 'Pros and cons — substitutes',
  '24': 'Web sites',
  '25': 'Slogans and stop words',
  '26': 'Positioning map',
  '27': 'Logo colours',
  '28': 'Marketing output',
  '29': 'Functional analysis',
  '30': 'Scoring method',
  '31': 'Average ratings',
  '32': 'Functional output',
  '33': 'Next steps',
});

export const strategy = deck('strategy', {
  '01': 'Brand strategy — cover',
  '04': 'Qualitative goal',
  '05': 'Quantitative goal',
  '06': 'Market and brand problems',
  '10': 'Competitor job pages',
  '11': 'Best practice',
  '12': 'Worst practice',
  '13': 'Market output',
  '17': 'Why people use job platforms',
  '18': 'Positioning',
  '19': 'Jobs to be done',
  '20': 'Service, simplicity, convenience',
  '21': '3C diagram',
  '22': 'Just doing our job',
  '23': 'Archetype',
  '24': 'Tone of voice',
  '25': 'Brand model',
});
