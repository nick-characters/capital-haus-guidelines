import { useState } from 'react';
import { Block, Panel, Section, Stack, Split } from '../components/layout';
import { CopyButton, CopyValue, DownloadButton, Pill, T } from '../components/ui';
import { accents, allColours, contrast, cssVar, cssVariables, label, neutrals, rgb, type Colour } from '../lib/colour';

function Swatch({ c, tall }: { c: Colour; tall?: boolean }) {
  const [r, g, b] = rgb(c.hex);
  return (
    <div className="x-swatch">
      <div className={`x-swatch__chip${tall ? ' is-tall' : ''}`} style={{ background: cssVar(c) }} />
      <div className="x-swatch__info">
        <T v="strong" as="span">
          {label(c)}
        </T>
        <T v="body-sm" muted>
          {c.role}
        </T>
        <dl className="x-swatch__vals">
          <dt className="t-label muted">HEX</dt>
          <dd><CopyValue value={c.hex} /></dd>
          <dt className="t-label muted">RGB</dt>
          <dd><CopyValue value={`${r}, ${g}, ${b}`} /></dd>
          <dt className="t-label muted">CMYK</dt>
          <dd><CopyValue value={c.cmyk.join(', ')} /></dd>
          <dt className="t-label muted">Pantone</dt>
          <dd><CopyValue value={c.pantone} /></dd>
        </dl>
      </div>
    </div>
  );
}

function Picker({ label: l, value, onChange, options }: { label: string; value: string; onChange: (id: string) => void; options: Colour[] }) {
  return (
    <Stack gap={2}>
      <T v="label" muted>{l}</T>
      <div className="x-picker" role="radiogroup" aria-label={l}>
        {options.map((c) => (
          <button key={c.id} type="button" role="radio" aria-checked={value === c.id} aria-label={label(c)} title={label(c)} className="x-picker__dot" style={{ background: cssVar(c) }} onClick={() => onChange(c.id)} />
        ))}
      </div>
    </Stack>
  );
}

const pass = (ok: boolean) => <span className={`x-pass t-label ${ok ? 'is-ok' : 'is-no'}`}>{ok ? 'Pass' : 'Fail'}</span>;

export function ColourSection() {
  const [bg, setBg] = useState('n-05');
  const [fg, setFg] = useState('n-5');
  const B = allColours.find((c) => c.id === bg)!;
  const F = allColours.find((c) => c.id === fg)!;
  const ratio = contrast(B.hex, F.hex);
  const textIsAccent = accents.some((a) => a.id === fg);

  const linkCss = ".link {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  min-height: 32px;\n  font-family: 'NB Architekt Pro', sans-serif;\n  font-size: 12px;\n  letter-spacing: 0.04em;\n  text-transform: uppercase;\n  color: var(--ch-n-5);\n  text-decoration: underline;\n  text-decoration-thickness: 1px;\n  text-underline-offset: 0.35em;\n}\n.link:hover { text-underline-offset: 0.2em; }\n.link--secondary { color: var(--ch-n-4); }\n.on-dark .link { color: var(--ch-n-05); }\n.link:focus-visible { outline: 1px solid var(--ch-blue); outline-offset: 4px; }\n\n/* Button: padded frame, only the four corners show */\n.button {\n  --corner: 12px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  padding: 8px 16px;\n  font-family: 'NB Architekt Pro', sans-serif;\n  font-size: 12px;\n  letter-spacing: 0.04em;\n  text-transform: uppercase;\n  color: var(--ch-n-5);\n  background:\n    linear-gradient(currentColor, currentColor) top left / var(--corner) 1px,\n    linear-gradient(currentColor, currentColor) top left / 1px var(--corner),\n    linear-gradient(currentColor, currentColor) top right / var(--corner) 1px,\n    linear-gradient(currentColor, currentColor) top right / 1px var(--corner),\n    linear-gradient(currentColor, currentColor) bottom left / var(--corner) 1px,\n    linear-gradient(currentColor, currentColor) bottom left / 1px var(--corner),\n    linear-gradient(currentColor, currentColor) bottom right / var(--corner) 1px,\n    linear-gradient(currentColor, currentColor) bottom right / 1px var(--corner);\n  background-repeat: no-repeat;\n  transition: --corner 240ms ease;\n}\n.button:hover { --corner: 51%; }\n.on-dark .button { color: var(--ch-n-05); }\n@property --corner { syntax: '<length-percentage>'; inherits: false; initial-value: 0px; }"; // token-lint-ignore: exported CSS for developers

  return (
    <Section id="colour">
      <Block id="colour-swatches" wide>
        <Stack gap={7}>
          <Stack>
            <T v="label" muted>
              Neutrals
            </T>
            <div className="x-swatches x-swatches--neutral">{neutrals.map((c) => <Swatch key={c.id} c={c} />)}</div>
          </Stack>
          <Stack>
            <T v="label" muted>
              Accents
            </T>
            <div className="x-swatches x-swatches--neutral">{accents.map((c) => <Swatch key={c.id} c={c} />)}</div>
          </Stack>
        </Stack>
      </Block>

      <Block id="colour-contrast">
        <Stack gap={5}>
          <div className="x-controls">
            <Picker label="Background" value={bg} onChange={setBg} options={allColours} />
            <Picker label="Text" value={fg} onChange={setFg} options={allColours} />
          </div>
          <div className="x-contrast" style={{ background: cssVar(B), color: cssVar(F) }}>
            <T v="heading" as="p">Capital Haus invests in exceptional people.</T>
            <T v="body">Founders keep their identity and vision while gaining the strength of a much larger organisation.</T>
          </div>
          <Split>
            <Stack gap={1}>
              <T v="heading" className="t-num">{ratio.toFixed(2)}:1</T>
              <T v="label" muted>
                {label(F)} on {label(B)}
              </T>
            </Stack>
            <div className="x-passes">
              <T v="label" muted>Body text (4.5:1)</T>
              {pass(ratio >= 4.5)}
              <T v="label" muted>Large text (3:1)</T>
              {pass(ratio >= 3)}
            </div>
          </Split>
          {textIsAccent && (
            <div className="x-note is-warn">
              <T v="body-sm">Accents are never used for text, whatever the ratio. Text is always neutral 5 or 0.5.</T>
            </div>
          )}
        </Stack>
      </Block>

      <Block id="colour-links">
        <Stack gap={5}>
          <Panel label="On 0.5" className="on-light">
            <div className="x-links">
              <DownloadButton path="dl/logos/capital-haus-logo-primary-dark.svg" size="md" showSize={false}>
                Download the logo
              </DownloadButton>
              <Pill>Read the annual letter</Pill>
              <Pill variant="ghost">Secondary link</Pill>
            </div>
          </Panel>
          <Panel label="On 5" className="on-dark">
            <div className="x-links">
              <DownloadButton path="dl/logos/capital-haus-logo-primary-light.svg" size="md" showSize={false}>
                Download the logo
              </DownloadButton>
              <Pill>Read the annual letter</Pill>
              <Pill variant="ghost">Secondary link</Pill>
            </div>
          </Panel>
          <T v="body-sm" muted className="measure">
            Hover and tab through them to see their states. Buttons sit in a corner frame; links are underlined. Both are neutral 5 on light and 0.5 on dark; accents are never used for actions.
          </T>
          <div>
            <CopyButton value={linkCss}>Copy button and link CSS</CopyButton>
          </div>
        </Stack>
      </Block>

      <Block id="colour-files">
        <div className="x-files">
          <div className="x-file">
            <T v="strong">All colour files</T>
            <T v="body-sm" muted>
              ASE swatches for Adobe apps, CSS variables and JSON tokens.
            </T>
            <DownloadButton pack="colours" variant="primary">
              Zip
            </DownloadButton>
          </div>
          <div className="x-file">
            <T v="strong">JSON tokens</T>
            <T v="body-sm" muted>
              Every colour with HEX, RGB, CMYK, Pantone and role.
            </T>
            <DownloadButton path="dl/colour/capital-haus-colours.json">JSON</DownloadButton>
          </div>
          <div className="x-file">
            <T v="strong">CSS variables</T>
            <T v="body-sm" muted>
              Paste into any stylesheet.
            </T>
            <CopyButton value={cssVariables()}>Copy CSS</CopyButton>
          </div>
        </div>
      </Block>
    </Section>
  );
}
