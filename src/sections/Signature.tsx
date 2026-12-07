import { useMemo, useState } from 'react';
import { Block, Section, Stack, Cluster, Num, Split } from '../components/layout';
import { Field, Icon, Pill, Segmented, T, toast } from '../components/ui';
import { company, emailFonts, fields, setupSteps, type SignatureData } from '../content/signature';
import fingerprintPng from '../assets/email/signature-fingerprint.png?inline';
import logoPng from '../assets/email/signature-logo.png?inline';
import tokens from '../design/tokens.json';
import { copyRich, copyText } from '../lib/io';

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
const red = tokens.color.accent.find((a) => a.id === 'red')!.hex;

/** Mail clients ignore opacity, so the divider is Capital Red at 50% pre-mixed onto white. */
function mixWithWhite(hex: string, amount: number) {
  const n = parseInt(hex.slice(1), 16);
  const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => Math.round(v * amount + 255 * (1 - amount)));
  return `#${ch.map((v) => v.toString(16).padStart(2, '0')).join('')}`;
}
const divider = mixWithWhite(red, 0.5);

const img = (file: 'signature-logo' | 'signature-fingerprint', inline: string) => (company.imageBase ? `${company.imageBase}${file}.png` : inline);

/** Keeps the person's own spacing; tidies a run-together +61 mobile into groups. */
function formatPhone(v: string) {
  const clean = v.replace(/[^\d+\s()-]/g, '').replace(/\s{2,}/g, ' ');
  return clean.replace(/^(\+61)(4\d{2})(\d{3})(\d{3})$/, '$1 $2 $3 $4');
}

/* Email-safe HTML: nested tables, inline styles, PNG images. No text or background colours are set,
   so the signature takes the mail app's own (light or dark) defaults. Sizes follow the Figma signature frame. token-lint-ignore-file */
function buildHtml(d: SignatureData) {
  const text = (html: string, size: number, font: string, extra = '') =>
    `<td style="padding:0;font-family:${font};font-size:${size}px;line-height:1.25;${extra}">${html}</td>`; // token-lint-ignore
  const row = (cell: string, gapBelow: number) => `<tr><td style="padding:0 0 ${gapBelow}px 0;">${cell}</td></tr>`; // token-lint-ignore
  const table = (inner: string, extra = '') => `<table cellpadding="0" cellspacing="0" border="0" role="presentation" style="border-collapse:collapse;${extra}">${inner}</table>`;
  const link = (href: string, label: string) => `<a href="${esc(href)}" style="color:inherit;text-decoration:none;">${esc(label)}</a>`;

  const name = table(`<tr><td style="padding:0;vertical-align:middle;width:24px;"><img src="${img('signature-fingerprint', fingerprintPng)}" width="24" height="24" alt="" style="display:block;border:0;"></td>${text(`<strong>${esc(d.name || 'Your name')}</strong>`, 14, emailFonts.title, 'vertical-align:middle;font-weight:bold;')}</tr>`); // token-lint-ignore
  const personal = [d.title || 'Job title', d.phone, d.location || 'Office location'].filter(Boolean).map((v, i, all) => {
    const html = v === d.phone ? link(`tel:${v.replace(/\s/g, '')}`, v) : esc(v);
    return `<tr>${text(html, 12, emailFonts.body, i < all.length - 1 ? 'padding-bottom:8px;' : '')}</tr>`; // token-lint-ignore
  }).join('');
  const rule = `<table cellpadding="0" cellspacing="0" border="0" role="presentation" width="100%" style="border-collapse:collapse;width:100%;"><tr><td style="border-top:1px solid ${divider};font-size:0;line-height:0;height:1px;">&nbsp;</td></tr></table>`; // token-lint-ignore
  const logo = `<a href="${esc(company.websiteUrl)}" style="text-decoration:none;"><img src="${img('signature-logo', logoPng)}" width="166" height="24" alt="${esc(company.name)}" style="display:block;border:0;"></a>`; // token-lint-ignore
  const links = table(`<tr>${text(link(company.websiteUrl, company.website), 12, emailFonts.body, 'padding-right:16px;')}${text(link(company.socialUrl, company.social), 12, emailFonts.body)}</tr>`); // token-lint-ignore
  const offices = table(`<tr>${company.offices.map((o, i) => text(esc(o.toUpperCase()), 8, emailFonts.label, `letter-spacing:0.8px;${i < company.offices.length - 1 ? 'padding-right:8px;' : ''}`)).join('')}</tr>`); // token-lint-ignore

  return table(
    [row(name, 16), row(table(personal), 16), row(rule, 16), row(logo, 16), row(links, 16), row(offices, 0)].join(''), // token-lint-ignore
    'width:100%;max-width:600px;', // token-lint-ignore
  );
}

function buildText(d: SignatureData) {
  return [d.name, d.title, d.phone, d.location, '', company.name, `${company.website}   ${company.social}`, company.offices.join('  ').toUpperCase()]
    .filter((x, i, a) => !(x === '' && a[i - 1] === ''))
    .join('\n')
    .trim();
}

export function SignatureSection() {
  const [d, setD] = useState<SignatureData>({ name: '', title: '', phone: '', location: '' });
  const [bg, setBg] = useState<'light' | 'dark'>('light');
  const [client, setClient] = useState(Object.keys(setupSteps)[0]);
  const html = useMemo(() => buildHtml(d), [d]);
  const missing = fields.filter((f) => f.required && !d[f.id].trim()).map((f) => f.label.toLowerCase());

  const copy = async (kind: 'rich' | 'html') => {
    if (missing.length) {
      toast(`Add your ${missing.join(', ')} first`);
      return;
    }
    const ok = kind === 'rich' ? await copyRich(html, buildText(d)) : await copyText(html);
    toast(ok ? (kind === 'rich' ? 'Signature copied: paste it into your mail settings' : 'Copied') : 'Copy failed');
  };

  return (
    <Section id="signature">
      <Block id="sig-builder" wide>
        <div className="x-sig">
          <form className="x-sig__form" onSubmit={(e) => e.preventDefault()}>
            {fields.map((f) => (
              <Field
                key={f.id}
                label={f.label}
                value={d[f.id]}
                placeholder={f.placeholder}
                onChange={(v) => setD({ ...d, [f.id]: f.id === 'phone' ? formatPhone(v) : v })}
              />
            ))}
          </form>
          <Stack gap={4}>
            <Split>
              <T v="label" muted>Preview</T>
              <Segmented label="Email background" value={bg} onChange={setBg} options={[{ value: 'light', label: 'Light mode' }, { value: 'dark', label: 'Dark mode' }]} />
            </Split>
            <div className={`x-sig__preview is-${bg}`}>
              <div className="x-sig__mail">
                <div dangerouslySetInnerHTML={{ __html: html }} />
              </div>
            </div>
            <Cluster>
              <Pill variant="primary" className="c-btn" icon={<Icon name="copy" />} onClick={() => copy('rich')}>
                Copy signature
              </Pill>
              <Pill size="sm" className="c-btn" onClick={() => copy('html')}>
                Copy HTML (for IT)
              </Pill>
            </Cluster>
            <T v="fine" muted className="measure">
              Shows in Maison Neue and Architekt where they’re installed, otherwise Helvetica or Arial. The web address, Instagram and offices are the same on every signature. Text and background follow each mail app’s own settings, including dark mode. Nothing you type is stored.
            </T>
          </Stack>
        </div>
      </Block>

      <Block id="sig-setup">
        <Stack gap={5}>
          <Segmented label="Mail app" value={client} onChange={setClient} options={Object.keys(setupSteps).map((k) => ({ value: k, label: k }))} />
          <ol className="x-steps">
            {setupSteps[client].map((s, i) => (
              <li key={i}>
                <Num i={i} />
                <T v="body">{s}</T>
              </li>
            ))}
          </ol>
        </Stack>
      </Block>
    </Section>
  );
}
