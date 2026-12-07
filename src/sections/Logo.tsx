import { useEffect, useRef, useState } from 'react';
import { Block, Controls, Panel, Section, Stack, Cluster, Table, Split } from '../components/layout';
import { DownloadButton, FlipCard, Pill, Range, Segmented, T } from '../components/ui';
import { Fingerprint, Logo, Media } from '../components/brand';
import { grounds, misuse, spaces, variants, type Ground, type LogoColour, type LogoVariant, type Space } from '../content/logo';

const logoPath = (v: LogoVariant, c: LogoColour, ext: string) => `dl/logos/capital-haus-logo-${v}-${c}${ext}`;

function Stage({ ground, children }: { ground: Ground; children: React.ReactNode }) {
  return (
    <div className={`x-stage x-stage--${ground}`}>
      {ground === 'image' && <Media src="img/imagery/imagery-05-kerb.jpg" alt="" className="x-stage__img" />}
      {ground === 'fingerprint' && <Fingerprint centre="gold" edge="blue" className="x-stage__fp" />}
      {children}
    </div>
  );
}

export function LogoSection() {
  const [space, setSpace] = useState<Space>('wide');
  const [ground, setGround] = useState<Ground>('n-05');
  const sp = spaces.find((s) => s.id === space)!;
  const gr = grounds.find((g) => g.id === ground)!;
  const variant = variants.find((v) => v.id === sp.variant)!;

  const [sizeVar, setSizeVar] = useState<LogoVariant>('primary');
  const [showSpace, setShowSpace] = useState(true);
  const [width, setWidth] = useState(240);
  const sv = variants.find((v) => v.id === sizeVar)!;
  const tooSmall = width < sv.minPx;
  const shown = tooSmall && sizeVar !== 'icon' ? variants.find((v) => v.id === 'icon')! : sv;
  const shownW = shown.id === sv.id ? width : Math.max(width * (sv.ratio[1] / sv.ratio[0]), variants[2].minPx);
  const logoH = shownW * (shown.ratio[1] / shown.ratio[0]); // x = the logo's own height
  const pad = logoH * shown.clearSpace;
  // Fit the whole drawing (logo, clear space and the x reference) inside the frame on narrow screens.
  const fitRef = useRef<HTMLDivElement>(null);
  const [avail, setAvail] = useState(Infinity);
  useEffect(() => {
    const el = fitRef.current?.firstElementChild as HTMLElement | null;
    if (!el) return;
    const measure = () => {
      const cs = getComputedStyle(el);
      setAvail(el.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const refRoom = showSpace ? 2 * 56 : 0; // room each side for the x marker (token-lint-ignore)
  const fit = Math.min(1, (avail - refRoom) / (shownW + 2 * (showSpace ? pad : 0)));
  const dW = shownW * fit, dH = logoH * fit, dPad = pad * fit;
  const csLabel = (v: number) => `${v === 1 ? '1' : v}x`;

  return (
    <Section id="logo">
      <Block id="logo-selector">
        <Stack gap={5}>
          <Controls
            rows={[
              { label: 'Version', control: <Segmented label="Logo version" value={space} onChange={setSpace} options={spaces.map((s) => ({ value: s.id, label: s.label }))} /> },
              { label: 'Used on', control: <Segmented label="Background" value={ground} onChange={setGround} options={grounds.map((g) => ({ value: g.id, label: g.label }))} /> },
            ]}
          />
          <Stage ground={ground}>
            <div className={`x-stage__logo is-${variant.id}`}>
              <Logo variant={variant.id} colour={gr.colour} />
            </div>
          </Stage>
          <Split>
            <Stack gap={2}>
              <T v="strong">
                Use: {variant.name}, {gr.colour}
              </T>
              <T v="body-sm" muted>
                {sp.why} {gr.rule}
              </T>
            </Stack>
            <Cluster>
              <DownloadButton path={logoPath(variant.id, gr.colour, '.svg')}>SVG</DownloadButton>
              <DownloadButton path={logoPath(variant.id, gr.colour, '@2x.png')}>PNG</DownloadButton>
            </Cluster>
          </Split>
        </Stack>
      </Block>

      <Block id="logo-size">
        <Stack gap={5}>
          <Controls
            rows={[
              { label: 'Version', control: <Segmented label="Logo version" value={sizeVar} onChange={setSizeVar} options={variants.map((v) => ({ value: v.id, label: v.name }))} /> },
              {
                label: 'Show',
                control: (
                  <Pill size="sm" pressed={showSpace} onClick={() => setShowSpace(!showSpace)}>
                    Clear space
                  </Pill>
                ),
              },
            ]}
          />
          <div ref={fitRef}>
          <Panel className="x-sizer">
            <div className={`x-sizer__wrap${showSpace ? ' is-zone' : ''}`} style={{ padding: showSpace ? dPad : 0 }}>
              <div className="x-sizer__logo" style={{ width: dW }}>
                <Logo variant={shown.id} />
                {showSpace && (
                  <span className="x-sizer__ref" style={{ height: dH, right: `calc(100% + ${dPad}px + var(--s-4))` }}>
                    <T v="label">x</T>
                  </span>
                )}
              </div>
              {showSpace && (
                <span className="x-sizer__pad t-label" style={{ height: dPad }}>
                  {csLabel(shown.clearSpace)}
                </span>
              )}
            </div>
          </Panel>
          {fit < 1 && <T v="fine" muted className="x-sizer__note">Drawn at {Math.round(fit * 100)}% to fit this screen.</T>}
          </div>
          <Range label="Width on screen" value={width} min={8} max={400} onChange={setWidth} format={(v) => `${v} px`} />
          <div className={`x-note${tooSmall ? ' is-warn' : ''}`}>
            <T v="body-sm">
              {tooSmall
                ? sizeVar === 'icon'
                  ? `Too small. The icon’s minimum is ${sv.minPx} px on screen.`
                  : `Below the ${sv.name.toLowerCase()} minimum of ${sv.minPx} px, so the icon takes over.`
                : `Clear space: ${csLabel(sv.clearSpace)} on every side, where x is the height of the ${sv.name.toLowerCase()} logo itself.`}
            </T>
          </div>
          <Table
            columns={[{ head: 'Logo' }, { head: 'Screen min.', kind: 'num' }, { head: 'Print min.', kind: 'num' }, { head: 'Clear space', kind: 'num' }]}
            rows={variants.map((v) => ({ key: v.id, cells: [v.name, `${v.minPx} px`, `${v.minMm} mm`, `${csLabel(v.clearSpace)} logo height`] }))}
          />
        </Stack>
      </Block>

      <Block id="logo-misuse">
        <div className="auto-grid is-two-up" style={{ ['--min' as string]: 'calc(var(--size-swatch) * 1.4)' }}>
          {misuse.map((m) => (
            <FlipCard
              key={m.id}
              caption={{ wrong: m.wrong, fix: m.fix }}
              front={<div className={`x-mis x-mis--${m.id}`}>{m.id === 'centre' && <Fingerprint centre="red" edge="orange" opacity={1} className="x-mis__fp" />}{m.id === 'rearrange' ? <RearrangedLogo /> : <Logo variant="primary" gradient={m.id === 'gradient' ? ['var(--c-red)', 'var(--c-gold)'] : undefined} />}</div>}
              back={<div className={`x-mis x-mis--ok${m.id === 'centre' ? ' is-dark' : ''}`}>{m.id === 'centre' && <Fingerprint centre="red" edge="orange" className="x-mis__fp is-edge" />}<Logo variant="primary" colour={m.id === 'centre' ? 'light' : undefined} /></div>}
            />
          ))}
        </div>
      </Block>

      <Block id="logo-downloads">
        <Stack gap={5}>
          <Table
            className="x-table--dl"
            columns={[{ head: 'Logo', kind: 'node' }, { head: 'Vector', kind: 'node' }, { head: 'PNG', kind: 'node' }]}
            rows={variants.flatMap((v) =>
              (['dark', 'light'] as LogoColour[]).map((c) => ({
                key: v.id + c,
                cells: [
                  <div className="x-dl-name">
                    <span className={`x-dl-thumb ${c === 'light' ? 'on-dark' : 'on-light'}`}>
                      <Logo variant={v.id} colour={c} />
                    </span>
                    <T v="body-sm" as="span">
                      {v.name}, {c}
                    </T>
                  </div>,
                  <Cluster gap={3}>
                    <DownloadButton path={logoPath(v.id, c, '.svg')} showSize={false}>SVG</DownloadButton>
                    <DownloadButton path={logoPath(v.id, c, '.pdf')} showSize={false}>PDF</DownloadButton>
                  </Cluster>,
                  <Cluster gap={3}>
                    {[1, 2, 4].map((k) => (
                      <DownloadButton key={k} path={logoPath(v.id, c, `@${k}x.png`)} showSize={false}>
                        {k}x
                      </DownloadButton>
                    ))}
                  </Cluster>,
                ],
              })),
            )}
          />
          <div>
            <DownloadButton pack="logos" variant="primary" size="md">
              All logos (zip)
            </DownloadButton>
          </div>
        </Stack>
      </Block>
    </Section>
  );
}

/** Wordmark and icon in the wrong arrangement, for the misuse card. */
function RearrangedLogo() {
  return (
    <div className="x-mis__rearr">
      <Logo variant="icon" />
      <T v="subheading">Capital Haus</T>
    </div>
  );
}
