import { useMemo, useState } from 'react';
import { Block, Section, Stack, Cluster, Num, Table } from '../components/layout';
import { CopyButton, Disclosure, Field, Segmented, T } from '../components/ui';
import { archetype, audiences, character, cliches, rules, style, tone, voiceSummary, type Audience } from '../content/voice';

function findCliches(text: string) {
  const lower = text.toLowerCase();
  const hits: { start: number; end: number; phrase: string; why: string }[] = [];
  for (const c of [...cliches].sort((a, b) => b.phrase.length - a.phrase.length)) {
    let i = lower.indexOf(c.phrase);
    while (i !== -1) {
      const end = i + c.phrase.length;
      if (!hits.some((h) => i < h.end && end > h.start)) hits.push({ start: i, end, phrase: c.phrase, why: c.why });
      i = lower.indexOf(c.phrase, end);
    }
  }
  return hits.sort((a, b) => a.start - b.start);
}

export function VoiceSection() {
  const [view, setView] = useState<('before' | 'after')[]>(rules.map(() => 'before'));
  const [draft, setDraft] = useState(rules[0].before);
  const [aud, setAud] = useState<Audience>('investors');
  const hits = useMemo(() => findCliches(draft), [draft]);
  const A = audiences[aud];

  const marked: React.ReactNode[] = [];
  let pos = 0;
  hits.forEach((h, i) => {
    marked.push(draft.slice(pos, h.start));
    marked.push(
      <mark key={i} title={h.why}>
        {draft.slice(h.start, h.end)}
      </mark>,
    );
    pos = h.end;
  });
  marked.push(draft.slice(pos));

  return (
    <Section id="voice">
      <Block id="voice-character">
        <Stack gap={6}>
          <div className="x-traits">
            {character.map((c) => (
              <div key={c.name} className="x-trait">
                <T v="subheading" as="p">{c.name}</T>
                <T v="body-sm" muted>
                  {c.text}
                </T>
              </div>
            ))}
          </div>
          <Disclosure title={`Why: the ${archetype.primary}, with a ${archetype.secondary} streak`} kicker="Archetype">
            <Stack>
              <T className="measure">{archetype.text}</T>
              <T v="callout" as="p" className="measure">{archetype.line}</T>
            </Stack>
          </Disclosure>
        </Stack>
      </Block>

      <Block id="voice-tone">
        <div>
          {tone.map((t) => (
            <Disclosure key={t.name} title={t.name} summary={t.line}>
              <T className="measure">{t.text}</T>
            </Disclosure>
          ))}
        </div>
      </Block>

      <Block id="voice-rules" wide>
        <Stack gap={6}>
          <T className="measure">{voiceSummary}</T>
          <div className="x-rules">
            {rules.map((r, i) => (
              <div key={r.rule} className="x-rule">
                <Num i={i} prefix="Rule" />
                <T v="strong">{r.rule}</T>
                <Segmented
                  label={`Rule ${i + 1} example`}
                  value={view[i]}
                  onChange={(v) => setView(view.map((x, j) => (j === i ? v : x)))}
                  options={[
                    { value: 'before', label: '✗ Category' },
                    { value: 'after', label: '✓ Capital Haus' },
                  ]}
                />
                <blockquote className={`x-rule__ex is-${view[i]}`}>
                  <T>{view[i] === 'before' ? r.before : r.after}</T>
                </blockquote>
              </div>
            ))}
          </div>
        </Stack>
      </Block>

      <Block id="voice-checker" wide>
        <div className="x-checker">
          <Field label="Your draft" value={draft} onChange={setDraft} multiline placeholder="Paste an email, post or announcement" />
          <Stack gap={4}>
            <Cluster>
              <span className={`x-pass t-label ${hits.length ? '' : draft.trim() ? 'is-ok' : ''}`}>{hits.length ? `${hits.length} to fix` : draft.trim() ? 'Clear' : 'Waiting'}</span>
            </Cluster>
            <div className="x-checker__out t-body" aria-live="polite">
              {draft ? marked : <span className="muted">Highlighted phrases appear here.</span>}
            </div>
            {hits.length > 0 && (
              <ul className="x-checker__list">
                {hits.map((h, i) => (
                  <li key={i}>
                    <T v="label">“{h.phrase}”</T>
                    <T v="body-sm" muted as="span">{h.why}</T>
                  </li>
                ))}
              </ul>
            )}
            <T v="fine" muted>
              The checker catches borrowed phrases, not tone. A clear result is a start, not an approval.
            </T>
          </Stack>
        </div>
      </Block>

      <Block id="voice-audiences" wide>
        <Stack gap={6}>
          <Segmented label="Audience" size="md" value={aud} onChange={setAud} options={(Object.keys(audiences) as Audience[]).map((k) => ({ value: k, label: audiences[k].label }))} />
          <div className="x-aud">
            <Stack gap={4}>
              <T v="label" muted>
                Key message
              </T>
              <T v="heading" as="p" className="measure">{A.message}</T>
              <Cluster>
                {A.pillars.map((p) => (
                  <a key={p} href="#brand-pillars" className="x-chip t-label">
                    {p}
                  </a>
                ))}
                <CopyButton value={A.message}>Copy message</CopyButton>
              </Cluster>
            </Stack>
            {A.profile ? (
              <dl className="x-profile">
                {(
                  [
                    ['Profile', A.profile],
                    ['Traits', A.traits],
                    ['Mindset', A.mindset],
                  ] as const
                ).map(([k, v]) => (
                  <div key={k}>
                    <dt className="t-label muted">{k}</dt>
                    <dd className="t-body-sm">{v}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <T v="body-sm" muted className="measure">
                Talent is a messaging audience only: write to people who want room to grow and the backing to do it.
              </T>
            )}
          </div>
        </Stack>
      </Block>

      <Block id="voice-style">
        <Table
          className="x-style"
          showHead={false}
          rowHeader
          columns={[{ head: 'Term' }, { head: 'Rule' }]}
          rows={style.map((s) => ({ key: s.term, cells: [s.term, s.rule] }))}
        />
      </Block>
    </Section>
  );
}
