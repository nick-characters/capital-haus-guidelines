import { useLayoutEffect, useRef, useState } from 'react';
import { Block, Panel, Section, Stack, Cluster, Table } from '../components/layout';
import { DownloadButton, Range, Segmented, T, toast } from '../components/ui';
import { copyText } from '../lib/io';
import tokens from '../design/tokens.json';

const fam = tokens.type.family;
const scale = tokens.type.scale;
const lh = tokens.type.lineHeight as Record<string, number>;
const familyName = (f: string) => `${fam[f as keyof typeof fam].name} ${f === 'label' ? '' : f === 'title' ? 'Bold' : 'Book'}`.trim();

const families = [
  { key: 'title', cls: 't-title', file: 'dl/fonts/MaisonNeue-Bold.ttf', sample: 'Enabling ambition' },
  { key: 'body', cls: 't-subheading x-book', file: 'dl/fonts/MaisonNeue-Book.ttf', sample: 'Capital, expertise and support to take it further.' },
  { key: 'label', cls: 't-callout', file: 'dl/fonts/NBArchitektPro-Regular.ttf', sample: 'Active ownership' },
] as const;

const roles = ['title', 'heading', 'body', 'label', 'callout'] as const;
type Role = (typeof roles)[number];

function cssFor(id: string) {
  const s = scale.find((x) => x.id === id)!;
  const f = fam[s.family as keyof typeof fam];
  const lines = [
    `font-family: '${f.name}', sans-serif;`,
    `font-weight: ${f.weight};`,
    s.min === s.max ? `font-size: ${s.max}px;` : `font-size: clamp(${s.min}px, 4vw, ${s.max}px);`, // token-lint-ignore: exported CSS
    `line-height: ${lh[s.lh]};`,
  ];
  if (s.family === 'label') lines.push('text-transform: uppercase;');
  return lines.join('\n');
}

const fund = [
  ['Fund I', '2019', '148.0', '2.41x', '21.8%'],
  ['Fund II', '2021', '311.5', '1.87x', '19.4%'],
  ['Fund III', '2024', '1,104.2', '1.11x', '11.0%'],
  ['Co-invest', '2025', '76.9', '1.30x', '14.7%'],
];

const hierarchy: Record<string, string> = {
  label: 'Label · NB Architekt Pro · 12 · uppercase',
  title: 'Title · Maison Neue Bold · 36–56 · 1.0',
  body: 'Body · Maison Neue Book · 16 · 1.5',
  callout: 'Callout · NB Architekt Pro · 24–40 · uppercase · 1.0',
  num: 'Numbers · NB Architekt Pro · uppercase',
  sub: 'Subheading · Maison Neue Bold · 20–24 · 1.0',
  fine: 'Fine print · Maison Neue Book · 10 · 1.5',
};

export function TypeSection() {
  const [text, setText] = useState('Enabling ambitious founders');
  const [role, setRole] = useState<Role>('title');
  const [size, setSize] = useState(56);
  const [ground, setGround] = useState<'light' | 'dark'>('light');
  const [picked, setPicked] = useState<string>('title');
  const testerRef = useRef<HTMLTextAreaElement>(null);
  useLayoutEffect(() => {
    // Grow the sample to fit its text so the box reads as a specimen, not a form field.
    const el = testerRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${el.scrollHeight}px`;
  }, [text, size, role]);

  const roleScale = scale.find((s) => s.id === role)!;
  const pick = (k: string) => ({ 'data-h': k, onClick: () => setPicked(k), onKeyDown: (e: React.KeyboardEvent) => e.key === 'Enter' && setPicked(k), tabIndex: 0, role: 'button' });

  return (
    <Section id="type">
      <Block id="type-families" wide>
        <div className="x-fams">
          {families.map((f) => {
            const d = fam[f.key];
            return (
              <div key={f.key} className="x-fam">
                <p className={f.cls}>{f.sample}</p>
                <Stack gap={2}>
                  <T v="strong" as="span">
                    {familyName(f.key)}
                  </T>
                  <T v="body-sm" muted>
                    {d.use}
                  </T>
                  <T v="label">{d.case}</T>
                </Stack>
                <DownloadButton path={f.file}>TTF</DownloadButton>
              </div>
            );
          })}
        </div>
        <Cluster style={{ marginTop: 'var(--s-6)' }}>
          <DownloadButton pack="fonts" variant="primary" size="md">
            All fonts (zip)
          </DownloadButton>
          <T v="body-sm" muted className="measure">
            Each person or agency using these fonts needs their own licence from the foundries: Milieu Grotesque (Maison Neue) and Neubau (NB Architekt Pro).
          </T>
        </Cluster>
      </Block>

      <Block id="type-tester" wide>
        <Stack gap={5}>
          <div className="x-controls">
            <Segmented
              label="Style"
              value={role}
              onChange={(r) => {
                setRole(r);
                setSize(scale.find((s) => s.id === r)!.max);
              }}
              options={roles.map((r) => ({ value: r, label: scale.find((s) => s.id === r)!.name }))}
            />
            <Segmented label="Background" value={ground} onChange={setGround} options={[{ value: 'light', label: 'On 0.5' }, { value: 'dark', label: 'On 5' }]} />
          </div>
          <div className={`x-tester ${ground === 'dark' ? 'on-dark' : 'on-light'}`}>
            <span className="x-tester__hint t-label muted" aria-hidden="true">Type to edit</span>
            <textarea
              ref={testerRef}
              className={`x-tester__out t-${role}`}
              aria-label="Sample text"
              rows={1}
              spellCheck={false}
              value={text}
              placeholder="Type something"
              onChange={(e) => setText(e.target.value)}
              style={{ fontSize: `min(calc(var(--s-1) * ${size / 4}), 14cqi)`, lineHeight: lh[roleScale.lh] }}
            />
          </div>
          <div className="x-tester__foot">
            <div className="x-tester__field">
              <Range label="Size" value={size} min={roleScale.min} max={Math.max(roleScale.max, 120)} onChange={setSize} format={(v) => `${v} px`} />
            </div>
          </div>
          <T v="body-sm" muted>
            {familyName(roleScale.family)} · line height {lh[roleScale.lh]}
            {roleScale.family === 'label' ? ' · always uppercase' : ' · sentence case'}
          </T>
        </Stack>
      </Block>

      <Block id="type-scale" wide>
        <div className="x-scale">
          {scale.map((s) => (
            <button
              key={s.id}
              type="button"
              className="x-scale__row"
              onClick={async () => toast((await copyText(cssFor(s.id))) ? `${s.name} CSS copied` : 'Copy failed')}
            >
              <span className={`t-${s.id} x-scale__sample`}>{s.family === 'label' ? s.name : 'Enabling ambition'}</span>
              <span className="x-scale__meta">
                <T v="label">{s.name}</T>
                <T v="label" muted className="t-num">
                  {s.min === s.max ? s.max : `${s.min}–${s.max}`} · {lh[s.lh]}
                </T>
                <T v="label" muted>{familyName(s.family)}</T>
              </span>
            </button>
          ))}
        </div>
      </Block>

      <Block id="type-numbers">
        <Stack gap={4}>
          <p className="x-scroll-hint t-label muted" aria-hidden="true">Swipe the table →</p>
          <Panel className="x-scroll">
            <Table
              className="x-fund"
              columns={[{ head: 'Fund' }, { head: 'Vintage', kind: 'figure' }, { head: 'Committed (AUDm)', kind: 'figure' }, { head: 'MOIC', kind: 'figure' }, { head: 'Net IRR', kind: 'figure' }]}
              rows={fund.map((r) => ({ key: r[0], cells: r }))}
            />
          </Panel>
          <T v="body-sm" muted>
            Figures right-aligned, in Architekt, so decimals line up. Labels stay in Maison Neue. Sample figures for illustration.
          </T>
        </Stack>
      </Block>

      <Block id="type-hierarchy">
        <Stack gap={4}>
          <Panel className="x-hier on-light">
            <span {...pick('label')} className={`t-label ${picked === 'label' ? 'is-picked' : ''}`}>
              Portfolio
            </span>
            <h4 {...pick('title')} className={`t-title ${picked === 'title' ? 'is-picked' : ''}`}>
              Independent brands. Ambitious founders. One house.
            </h4>
            <p {...pick('sub')} className={`t-subheading ${picked === 'sub' ? 'is-picked' : ''}`}>
              A founder-led platform joins the house.
            </p>
            <p {...pick('body')} className={`t-body measure ${picked === 'body' ? 'is-picked' : ''}`}>
              The team stays, the name stays, and the business gains the capital and expertise of a much larger organisation. Capital Haus stays closely involved as it grows.
            </p>
            <div className="x-hier__row">
              <p {...pick('callout')} className={`t-callout ${picked === 'callout' ? 'is-picked' : ''}`}>
                Say less than you know
              </p>
              <p {...pick('num')} className={`t-heading t-num x-hier__num ${picked === 'num' ? 'is-picked' : ''}`} style={{ fontFamily: 'var(--font-label)' }}>
                3.2x
              </p>
            </div>
            <p {...pick('fine')} className={`t-fine muted ${picked === 'fine' ? 'is-picked' : ''}`}>
              Past performance is not a reliable indicator of future results.
            </p>
          </Panel>
          <T v="label" aria-live="polite">
            {hierarchy[picked]}
          </T>
        </Stack>
      </Block>
    </Section>
  );
}
