import { useState } from 'preact/hooks';
import type { ComponentChildren } from 'preact';

interface Props {
  views: string[]; // tab names, e.g. ['Talent', 'Recruiter']
  caption?: string;
  /** Panel content comes from named slots in MDX: <Media slot="panel0" …/>, panel1, … */
  [panel: `panel${number}`]: ComponentChildren;
}

/** Role switcher: crossfades between server-rendered panels (one per role). Arrow keys move tabs. */
export default function RolePrototype({ views, caption = 'Live prototype', ...rest }: Props) {
  const [active, setActive] = useState(0);
  const panels = rest as Record<string, ComponentChildren>;
  const onKey = (e: KeyboardEvent) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const next = (active + (e.key === 'ArrowRight' ? 1 : -1) + views.length) % views.length;
    setActive(next);
    (e.currentTarget as HTMLElement)
      .querySelectorAll<HTMLButtonElement>('[role="tab"]')
      [next]?.focus();
  };
  return (
    <figure style="margin:0;display:flex;flex-direction:column;gap:12px">
      <div class="caps" role="tablist" onKeyDown={onKey} style="display:flex;gap:8px">
        {views.map((name, i) => (
          <>
            {i > 0 && <span class="muted">/</span>}
            <button
              role="tab"
              id={`role-tab-${i}`}
              aria-selected={i === active}
              aria-controls={`role-panel-${i}`}
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              style={`background:none;border:0;padding:0;cursor:pointer;font-size:var(--fs-caps);text-transform:uppercase;letter-spacing:0.02em;display:flex;align-items:center;gap:6px;opacity:${i === active ? 1 : 0.45}`}
            >
              <span
                aria-hidden="true"
                style={`width:6px;height:6px;border-radius:50%;background:${i === active ? 'var(--case-accent)' : 'transparent'};transition:background .3s`}
              />
              {name}
            </button>
          </>
        ))}
      </div>
      <div style="display:grid">
        {views.map((_, i) => (
          <div
            role="tabpanel"
            id={`role-panel-${i}`}
            aria-labelledby={`role-tab-${i}`}
            aria-hidden={i !== active}
            style={`grid-area:1/1;transition:opacity .6s var(--ease-out),visibility .6s;opacity:${i === active ? 1 : 0};visibility:${i === active ? 'visible' : 'hidden'}`}
          >
            {panels[`panel${i}`]}
          </div>
        ))}
      </div>
      <figcaption class="caps">{caption}</figcaption>
    </figure>
  );
}
