import { useState } from 'react';
import { Block, Section, Stack, Cluster } from '../components/layout';
import { CopyButton, Disclosure, Segmented, T } from '../components/ui';
import { Fingerprint, Logo, Media } from '../components/brand';
import { galleryStudio, mission, objective, pillars, platform, positioning, valueProposition, values, weatherman } from '../content/brand';
import { audiences } from '../content/voice';

type Mode = keyof typeof galleryStudio.modes;

export function Brand() {
  const [aud, setAud] = useState(platform.audiences[0]);
  const [mode, setMode] = useState<Mode>('investors');
  const m = galleryStudio.modes[mode];
  const usedBy = (pillar: string) =>
    Object.values(audiences)
      .filter((a) => a.pillars.includes(pillar))
      .map((a) => a.label);

  return (
    <Section id="brand">
      <Block id="brand-platform" wide>
        <div className="x-platform">
          <T v="label" muted>
            The platform
          </T>
          <T v="display" as="p">{platform.line}</T>
          <T v="label" muted>
            Tailored to an audience
          </T>
          <T v="display" as="p" className="x-platform__line" aria-live="polite">
            {platform.stem} <span className="x-platform__aud">{aud}</span>
          </T>
          <Cluster>
            <Segmented label="Audience" value={aud} onChange={setAud} options={platform.audiences.map((a) => ({ value: a, label: a }))} />
            <CopyButton value={() => `${platform.stem} ${aud}`}>Copy line</CopyButton>
          </Cluster>
        </div>
      </Block>

      <Block id="brand-positioning">
        <Stack gap={5}>
          <T v="subheading" as="p" className="measure x-statement">{positioning}</T>
          <div>
            <CopyButton value={positioning}>Copy positioning</CopyButton>
          </div>
        </Stack>
      </Block>

      <Block id="brand-value">
        <Stack gap={5}>
          <T v="subheading" as="p" className="measure x-statement">{valueProposition}</T>
          <div>
            <CopyButton value={valueProposition}>Copy value proposition</CopyButton>
          </div>
        </Stack>
      </Block>

      <Block id="brand-mission">
        <div className="x-pair">
          {[
            ['Mission', mission],
            ['Objective', objective],
          ].map(([k, v]) => (
            <Stack key={k}>
              <T v="label" muted>
                {k}
              </T>
              <T v="strong" as="p">{v}</T>
              <div>
                <CopyButton value={v}>Copy</CopyButton>
              </div>
            </Stack>
          ))}
        </div>
      </Block>

      <Block id="brand-gallery">
        <Stack gap={5}>
          <Cluster>
            <Segmented label="Audience" size="md" value={mode} onChange={setMode} options={(Object.keys(galleryStudio.modes) as Mode[]).map((k) => ({ value: k, label: galleryStudio.modes[k].label }))} />
          </Cluster>
          <div className="x-ratio" aria-label={`${m.gallery}% gallery, ${m.studio}% studio`}>
            <div className="x-ratio__g" style={{ flexBasis: `${m.gallery}%` }}>
              <T v="label">Gallery {m.gallery}%</T>
            </div>
            <div className="x-ratio__s" style={{ flexBasis: `${m.studio}%` }}>
              <T v="label">Studio {m.studio}%</T>
            </div>
          </div>
          <div className={`x-gs is-${mode}`} aria-hidden>
            <Fingerprint centre="red" edge="orange" opacity={1} className="x-gs__fp" />
            <div className="x-gs__logo">
              <Logo variant="inline" />
            </div>
            <span className="x-gs__label t-label">{mode === 'investors' ? 'Annual letter · 2026' : 'Founders · In the studio'}</span>
            <p className="x-gs__head">{mode === 'investors' ? 'Capital, managed with rigour.' : 'Your business stays yours.'}</p>
            <p className="x-gs__body">Capital Haus invests in exceptional people and stays closely involved in what they build.</p>
            <span className="x-gs__cta t-label">{mode === 'investors' ? 'Read the letter' : 'Start a conversation'}</span>
            <figure className="x-gs__img">
              <Media src="img/imagery/imagery-03-hands.jpg" alt="" />
              <figcaption className="t-label">Plate 01 · The work, in progress</figcaption>
            </figure>
          </div>
          <T muted className="measure">
            {m.note}
          </T>
        </Stack>
      </Block>

      <Block id="brand-pillars">
        <div>
          {pillars.map((p) => (
            <Disclosure key={p.name} title={p.name} kicker={p.job}>
              <Stack>
                <T className="measure">{p.text}</T>
                <T v="label" muted>
                  Leads the messaging for:{' '}
                  {usedBy(p.name).map((a, i) => (
                    <span key={a}>
                      {i > 0 && ', '}
                      <a href="#voice-audiences">{a}</a>
                    </span>
                  ))}
                </T>
              </Stack>
            </Disclosure>
          ))}
        </div>
      </Block>

      <Block id="brand-values">
        <div>
          {values.map((v) => (
            <Disclosure key={v.name} title={v.name} summary={v.line}>
              <T className="measure">{v.text}</T>
            </Disclosure>
          ))}
        </div>
      </Block>

      <Block id="brand-weatherman">
        <Stack gap={5}>
          <T v="callout" as="p" className="measure">{weatherman.lead}</T>
          <Disclosure title="Read the platform">
            <div className="prose measure">
              {weatherman.body.map((p) => (
                <T key={p.slice(0, 12)}>{p}</T>
              ))}
            </div>
          </Disclosure>
          <div>
            <CopyButton value={weatherman.brief} what="Brief starter copied">
              Copy as brief starter
            </CopyButton>
          </div>
        </Stack>
      </Block>
    </Section>
  );
}
