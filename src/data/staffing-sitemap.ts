import type { SitemapData } from '@/components/case/Sitemap.astro';

// Coordinates in the same design space as the Interstack board (Figma 2146:88546).
const modules = [
  {
    name: 'Order management',
    tabs: ['All orders', 'Perm placement', 'Re-orders', 'Incomplete', 'Templates'],
  },
  { name: 'Candidates', tabs: ['Candidate list', 'Assignment'] },
  { name: 'Timesheets', tabs: ['All timesheets', 'Missing timesheets'] },
  { name: 'Invoices', tabs: ['All', 'Submitted', 'Approved', 'Adjustments', 'Manual invoices'] },
  { name: 'Analytics', tabs: ['Reports'] },
  { name: 'Administration', tabs: ['Users', 'Roles and access', 'Notification templates'] },
];

const shortcuts = ['Customisable widgets', 'My Tasks', 'Quick Order'];
const notes = new Map([
  ['All orders', 'Review orders and candidates\nside by side.'],
  ['Incomplete', 'Resume an unfinished order.'],
  ['Templates', 'Reuse a previous order.'],
  ['Candidate list', 'Review profiles and credentials.'],
  ['Missing timesheets', 'Follow up on missing entries.'],
  ['Roles and access', 'Set permissions by role.'],
]);
const nodes: SitemapData['nodes'] = [];
const links: SitemapData['links'] = [];
const annotations: SitemapData['notes'] = [];

function pill(label: string, x: number, center: number, width: number) {
  nodes.push({ label, x, y: center - 16.2, w: width, status: 'plain' });
}

const homeY = 412;
nodes.push({ label: 'Dashboard', x: 505, y: homeY - 18.5, w: 128, h: 37, status: 'root' });
shortcuts.forEach((label, i) => {
  const y = homeY + (i - 1) * 68;
  pill(label, 267, y, 156);
  links.push([423, y, 464, y]);
});
links.push([464, homeY - 68, 464, homeY + 68], [464, homeY, 505, homeY], [633, homeY, 661, homeY]);

// Centre each module on its own set of tabs, then join the modules to the dashboard.
const row = 44;
let top = 20;
const centers = modules.map(({ name, tabs }) => {
  const bottom = top + (tabs.length - 1) * row;
  const center = (top + bottom) / 2;
  const width = Math.ceil(45 + name.length * 5.5);
  pill(name, 689, center, width);
  links.push([661, center, 689, center], [689 + width, center, 878, center]);
  if (bottom > top) links.push([878, top, 878, bottom]);
  tabs.forEach((tab, index) => {
    const y = top + index * row;
    const w = Math.ceil(45 + tab.length * 5.5);
    pill(tab, 916, y, w);
    links.push([878, y, 916, y]);
    const text = notes.get(tab);
    if (text)
      annotations.push({ x: 916 + w + 9, y: y - (text.includes('\n') ? 11.58 : 5.79), text });
  });
  top = bottom + 64;
  return center;
});
links.push([661, centers[0], 661, centers[centers.length - 1]]);

export const staffingMap: SitemapData = {
  width: 1341,
  height: top - 44,
  nodes,
  links,
  notes: annotations,
};
export const staffingLabel = `Dashboard: ${shortcuts.join(', ')}. ${modules
  .map(({ name, tabs }) => `${name}: ${tabs.join(', ')}`)
  .join('; ')}.`;
