import { useState } from 'preact/hooks';

interface View {
  name: string;
  header: string;
  cards: string[];
}
interface Props {
  views: View[];
  caption?: string;
}

/** Live mini-prototype: switch between roles (e.g. Talent / Recruiter). Replace blocks with real UI later. */
export default function RolePrototype({ views, caption = 'Live prototype' }: Props) {
  const [active, setActive] = useState(0);
  const v = views[active];
  return (
    <figure style="margin:0;display:flex;flex-direction:column;gap:10px" data-reveal>
      <div style="background:var(--ph-2);padding:24px;display:flex;flex-direction:column;gap:16px">
        <div class="caps" role="tablist" style="display:flex;gap:8px">
          {views.map((x, i) => (
            <>
              {i > 0 && <span class="muted">/</span>}
              <button
                role="tab"
                aria-selected={i === active}
                onClick={() => setActive(i)}
                style={`background:none;border:0;padding:0;cursor:pointer;font-size:var(--fs-caps);text-transform:uppercase;opacity:${i === active ? 1 : 0.4}`}
              >
                {x.name}
              </button>
            </>
          ))}
        </div>
        <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px">
          <div
            class="caps"
            style="grid-column:1/-1;height:56px;background:var(--case-tint);padding:12px;display:flex;align-items:flex-end"
          >
            {v.header}
          </div>
          {v.cards.map((c) => (
            <div
              class="caps"
              style="height:120px;background:var(--ph);padding:12px;display:flex;align-items:flex-end;color:var(--ph-ink)"
            >
              {c}
            </div>
          ))}
        </div>
      </div>
      <figcaption class="caps">{caption}</figcaption>
    </figure>
  );
}
