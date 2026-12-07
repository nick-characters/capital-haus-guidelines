import { useState } from 'react';
import { Block, Panel, Section, Stack, Cluster, Split } from '../components/layout';
import { CopyButton, DownloadButton, FlipCard, Pill, Range, Segmented, T, Icon } from '../components/ui';
import { Fingerprint } from '../components/brand';
import { CANONICAL, accent, cssGradient, fileName, isCanonical, partners, svg, type AccentId, type Background } from '../design/fingerprint';
import { svgToPng } from '../lib/io';
import tokens from '../design/tokens.json';

const cycle = tokens.fingerprint.cycle as AccentId[];
const short = (id: AccentId) => accent(id).name.replace('Capital ', '');
const aspects = { '1:1': [1, 1], '16:9': [16, 9], '9:16': [9, 16], '4:5': [4, 5] } as const;
type Aspect = keyof typeof aspects;

const motionCss = `@keyframes fingerprint-drift {\n  0% { transform: translate(0, 0) scale(1); }\n  50% { transform: translate(6%, -4%) scale(1.06); }\n  100% { transform: translate(-5%, 3%) scale(0.97); }\n}\n.fingerprint {\n  animation: fingerprint-drift ${tokens.motion.drift / 1000}s ${tokens.motion.ease} infinite alternate;\n}\n@media (prefers-reduced-motion: reduce) {\n  .fingerprint { animation: none; }\n}`;

export function FingerprintSection() {
  const [sel, setSel] = useState<AccentId>('red');
  const [centre, setCentre] = useState<AccentId>('gold');
  const [edge, setEdge] = useState<AccentId>('blue');
  const [ground, setGround] = useState<Background>('light');
  const [aspect, setAspect] = useState<Aspect>('16:9');
  const [scale, setScale] = useState(100);
  const [playing, setPlaying] = useState(true);

  const [aw, ah] = aspects[aspect];
  const W = 2400;
  const H = Math.round((W * ah) / aw);
  const exportW = aw >= ah ? W : Math.round((W * aw) / ah);
  const exportH = aw >= ah ? H : W;
  const build = () => svg(centre, edge, { width: exportW, height: exportH, background: ground, scale: scale / 100 });
  const pickCentre = (c: AccentId) => {
    setCentre(c);
    if (!partners(c).includes(edge)) setEdge(partners(c)[1]);
  };

  return (
    <Section id="fingerprints">
      <Block id="fp-cycle">
        <div className="x-cycle">
          <svg className="x-cycle__ring" viewBox="0 0 200 200" role="group" aria-label="Accent cycle">
            <circle cx="100" cy="100" r="70" fill="none" stroke="var(--line)" />
            {cycle.map((c, i) => {
              const a = (i / cycle.length) * Math.PI * 2 - Math.PI / 2;
              const x = 100 + Math.cos(a) * 70;
              const y = 100 + Math.sin(a) * 70;
              const on = c === sel || partners(sel).includes(c);
              return (
                <g key={c} className={`x-cycle__node${c === sel ? ' is-sel' : ''}${on ? ' is-on' : ''}`} onClick={() => setSel(c)} role="button" tabIndex={0} aria-label={short(c)} aria-pressed={c === sel} onKeyDown={(e) => e.key === 'Enter' && setSel(c)}>
                  <circle cx={x} cy={y} r={c === sel ? 20 : 15} fill={`var(--c-${c})`} />
                  <text x={x} y={y + (y > 100 ? 40 : -30)} textAnchor="middle" className="t-label" fill="currentColor">
                    {short(c)}
                  </text>
                </g>
              );
            })}
          </svg>
          <Stack gap={4}>
            <T v="strong">
              {short(sel)} meets {partners(sel).map(short).join(' and ')} only.
            </T>
            <div className="x-cycle__pair">
              {partners(sel).map((p) => (
                <div key={p} className="x-mini on-dark">
                  <Fingerprint centre={sel} edge={p} className="x-mini__fp" />
                  <T v="label">
                    {short(sel)} → {short(p)}
                  </T>
                </div>
              ))}
            </div>
            <T v="body-sm" muted>
              {short(sel)} never meets {short(cycle.find((c) => c !== sel && !partners(sel).includes(c))!)}: opposite accents blend to grey.
            </T>
          </Stack>
        </div>
      </Block>

      <Block id="fp-builder" wide>
        <div className="x-builder">
          <div className="x-builder__controls">
            <Stack gap={2}>
              <T v="label" muted>1. Centre</T>
              <Segmented label="Centre accent" value={centre} onChange={pickCentre} options={cycle.map((c) => ({ value: c, label: short(c) }))} />
            </Stack>
            <Stack gap={2}>
              <T v="label" muted>2. Edge</T>
              <Segmented label="Edge accent" value={edge} onChange={setEdge} options={partners(centre).map((c) => ({ value: c, label: short(c) }))} />
            </Stack>
            <Stack gap={2}>
              <T v="label" muted>3. Background</T>
              <Segmented label="Background" value={ground} onChange={setGround} options={[{ value: 'light', label: 'On 0.5' }, { value: 'dark', label: 'On 5' }, { value: 'none', label: 'Transparent' }]} />
            </Stack>
            <Stack gap={2}>
              <T v="label" muted>4. Format</T>
              <Segmented label="Format" value={aspect} onChange={setAspect} options={(Object.keys(aspects) as Aspect[]).map((a) => ({ value: a, label: a }))} />
            </Stack>
            <Range label="Size" value={scale} min={60} max={140} step={5} onChange={setScale} format={(v) => `${v}%`} />
          </div>
          <Stack gap={4} className="x-builder__preview">
            <div className={`x-builder__stage is-${ground}`} style={{ aspectRatio: `${aw} / ${ah}`, width: `min(100%, calc(70vh * ${aw / ah}))`, ['--fit-w' as string]: `calc(34vh * ${aw / ah})` }}>
              <div className="x-builder__fp" style={{ background: cssGradient(centre, edge), width: `${(aw >= ah ? ah / aw : 1) * scale}%` }} />
            </div>
            <Split>
              <Cluster>
                <T v="label">
                  {short(centre)} → {short(edge)} · {aspect} · {exportW}×{exportH}
                </T>
                {isCanonical(centre, edge) ? <span className="x-pass t-label is-ok">Master pair</span> : <span className="x-pass t-label">Reverse pair</span>}
              </Cluster>
              <Cluster>
                <DownloadButton filename={fileName(centre, edge, ground, 'svg')} make={async () => build()}>
                  SVG
                </DownloadButton>
                <DownloadButton filename={fileName(centre, edge, ground, 'png')} make={() => svgToPng(build(), exportW, exportH)}>
                  PNG
                </DownloadButton>
                <CopyButton value={() => `background: ${cssGradient(centre, edge)};`}>CSS</CopyButton>
              </Cluster>
            </Split>
          </Stack>
        </div>
      </Block>

      <Block id="fp-set" wide>
        <Stack gap={6}>
          <div className="x-set">
            {CANONICAL.flatMap(([c, e]) =>
              (['light', 'dark'] as Background[]).map((bg) => (
                <div key={c + e + bg} className="x-set__item">
                  <div className={`x-set__tile ${bg === 'dark' ? 'on-dark' : 'on-light'}`}>
                    <Fingerprint centre={c} edge={e} className="x-set__fp" />
                  </div>
                  <div className="x-set__meta">
                    <T v="label">
                      {short(c)} → {short(e)} · On {bg === 'dark' ? '5' : '0.5'}
                    </T>
                    <Cluster gap={2}>
                      <DownloadButton path={`dl/fingerprints/${fileName(c, e, bg, 'svg')}`} showSize={false}>
                        SVG
                      </DownloadButton>
                      <DownloadButton path={`dl/fingerprints/${fileName(c, e, bg, 'png')}`} showSize={false}>
                        PNG
                      </DownloadButton>
                    </Cluster>
                  </div>
                </div>
              )),
            )}
          </div>
          <div>
            <DownloadButton pack="fingerprints" variant="primary" size="md">
              All fingerprints (zip)
            </DownloadButton>
          </div>
        </Stack>
      </Block>

      <Block id="fp-composition">
        <div className="auto-grid" style={{ ['--min' as string]: 'calc(var(--size-swatch) * 1.4)' }}>
          <FlipCard
            caption={{ wrong: 'Three or more fingerprints in one composition', fix: 'Two at most. They may overlap.' }}
            front={<Comp items={[['red', 'orange', 20, 30, 50], ['gold', 'blue', 70, 30, 50], ['blue', 'red', 45, 75, 50]]} />}
            back={<Comp items={[['red', 'orange', 35, 45, 75], ['gold', 'blue', 70, 60, 60]]} />}
          />
          <FlipCard
            caption={{ wrong: 'Bright centre behind body text', fix: 'Keep the centre clear of text; text sits over the soft edge or plain ground.' }}
            front={<Comp items={[['orange', 'gold', 50, 50, 90]]} text />}
            back={<Comp items={[['orange', 'gold', 80, 40, 90]]} text />}
          />
          <FlipCard
            caption={{ wrong: 'Cropped so the centre is lost', fix: 'A fingerprint may bleed off one edge, but its centre stays in frame.' }}
            front={<Comp items={[['blue', 'red', 105, 105, 90]]} />}
            back={<Comp items={[['blue', 'red', 85, 70, 100]]} />}
          />
        </div>
      </Block>

      <Block id="fp-motion">
        <Stack gap={5}>
          <Panel
            className="x-motion on-dark"
            label={`Drift · ${tokens.motion.drift / 1000}s · ease · alternate`}
            tools={
              <Pill size="sm" variant="ghost" icon={<Icon name={playing ? 'pause' : 'play'} />} onClick={() => setPlaying(!playing)}>
                {playing ? 'Pause' : 'Play'}
              </Pill>
            }
          >
            <div className="x-motion__stage">
              <Fingerprint centre="red" edge="orange" drift className={`x-motion__fp${playing ? '' : ' is-paused'}`} />
            </div>
          </Panel>
          <T v="body-sm" muted className="measure">
            Slow enough that nobody sees it start. Never loop it fast, pulse it, or tie it to the cursor. With reduced motion turned on, it stays still.
          </T>
          <div>
            <CopyButton value={motionCss}>Copy motion CSS</CopyButton>
          </div>
        </Stack>
      </Block>
    </Section>
  );
}

/** Mini composition for the do/don't cards: [centre, edge, x%, y%, size% of short side]. */
function Comp({ items, text }: { items: [AccentId, AccentId, number, number, number][]; text?: boolean }) {
  return (
    <div className="x-comp on-light">
      {items.map(([c, e, x, y, s], i) => (
        <Fingerprint key={i} centre={c} edge={e} opacity={0.7} style={{ left: `${x}%`, top: `${y}%`, width: `${s}%`, transform: 'translate(-50%, -50%)' }} />
      ))}
      {text && (
        <div className="x-comp__text">
          <span className="x-comp__line" />
          <span className="x-comp__line" />
          <span className="x-comp__line is-short" />
        </div>
      )}
    </div>
  );
}
