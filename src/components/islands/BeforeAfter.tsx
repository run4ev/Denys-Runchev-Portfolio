import { useState } from 'preact/hooks';

interface Props {
  before: string; // image URL or label
  after: string;
  beforeLabel?: string;
  afterLabel?: string;
  caption?: string;
  ratio?: string;
}

const isUrl = (s: string) => /^(\/|https?:)/.test(s);

/** Draggable before/after comparison. Keyboard: arrow keys move the handle. */
export default function BeforeAfter({
  before,
  after,
  beforeLabel = 'Before',
  afterLabel = 'After',
  caption,
  ratio = '16 / 9',
}: Props) {
  const [split, setSplit] = useState(50);
  const layer = (src: string, label: string, side: 'left' | 'right') =>
    isUrl(src) ? (
      <img src={src} alt={label} style="width:100%;height:100%;object-fit:cover" />
    ) : (
      <span class="caps" style={`position:absolute;${side}:12px;bottom:12px;color:var(--ph-ink)`}>
        {label} · {src}
      </span>
    );
  return (
    <figure style="margin:0;display:flex;flex-direction:column;gap:10px" data-reveal>
      <div style={`position:relative;aspect-ratio:${ratio};overflow:hidden;background:var(--ph)`}>
        <div style="position:absolute;inset:0">{layer(before, beforeLabel, 'right')}</div>
        <div
          style={`position:absolute;inset:0;background:var(--case-tint);clip-path:inset(0 ${100 - split}% 0 0)`}
        >
          {layer(after, afterLabel, 'left')}
        </div>
        <div
          style={`position:absolute;top:0;bottom:0;left:${split}%;width:1px;background:var(--fg)`}
        />
      </div>
      <label class="caps" style="display:flex;align-items:center;gap:12px">
        {caption ?? 'Before / after'}
        <input
          type="range"
          min={0}
          max={100}
          value={split}
          onInput={(e) => setSplit(Number((e.target as HTMLInputElement).value))}
          style="flex:1;accent-color:var(--fg)"
          aria-label="Compare before and after"
        />
      </label>
    </figure>
  );
}
