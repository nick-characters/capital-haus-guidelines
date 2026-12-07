// Primitive components. Every interactive element on the site is built from these.
import { useEffect, useId, useRef, useState, type ElementType, type ReactNode } from 'react';
import { copyText, fileSize, saveAsset, saveFile, type SaveResult } from '../lib/io';
import { buildPack, packName, packSize, type PackId } from '../lib/packs';
import type { AccentId } from '../design/fingerprint';
import './ui.css';
import { Stack } from './primitives';

/* ---------- Text ---------- */
type Variant = 'display' | 'title' | 'heading' | 'subheading' | 'strong' | 'body' | 'body-sm' | 'label' | 'callout' | 'fine';
export function T({ v = 'body', as, muted, className = '', children, ...rest }: { v?: Variant; as?: ElementType; muted?: boolean; className?: string; children: ReactNode } & Record<string, unknown>) {
  const Tag = as ?? (v === 'body' || v === 'body-sm' || v === 'fine' ? 'p' : 'span');
  return (
    <Tag className={`t-${v}${muted ? ' muted' : ''} ${className}`.trim()} {...rest}>
      {children}
    </Tag>
  );
}

/* ---------- Toast ---------- */
type ToastFn = (msg: string) => void;
let pushToast: ToastFn = () => {};
export const toast: ToastFn = (m) => pushToast(m);
export function Toaster() {
  const [msg, setMsg] = useState('');
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => {
    pushToast = (m) => {
      setMsg(m);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setMsg(''), 2200);
    };
  }, []);
  return (
    <div className={`c-toast${msg ? ' is-on' : ''}`} role="status" aria-live="polite">
      <T v="label">{msg}</T>
    </div>
  );
}

/* ---------- Pill (button or link) ---------- */
export type PillProps = {
  variant?: 'primary' | 'outline' | 'ghost';
  accent?: AccentId;
  size?: 'md' | 'sm';
  href?: string;
  pressed?: boolean;
  icon?: ReactNode;
  className?: string;
  children?: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  label?: string; // aria-label when children aren't descriptive
  type?: 'button' | 'submit';
};
export function Pill({ variant = 'outline', accent = 'gold', size = 'md', href, pressed, icon, className = '', children, onClick, disabled, label, type = 'button' }: PillProps) {
  const cls = `c-pill c-pill--${variant} c-pill--${size} t-label ${className}`;
  void accent; // accents are no longer used for actions
  const style = undefined;
  const inner = (
    <>
      {icon && <span className="c-pill__icon" aria-hidden>{icon}</span>}
      {children != null && <span>{children}</span>}
    </>
  );
  if (href)
    return (
      <a className={cls} style={style} href={href} aria-label={label}>
        {inner}
      </a>
    );
  return (
    <button type={type} className={cls} style={style} onClick={onClick} disabled={disabled} aria-pressed={pressed} aria-label={label}>
      {inner}
    </button>
  );
}

export function Badge({ children, title }: { children: ReactNode; title?: string }) {
  return (
    <span className="c-badge t-label" title={title}>
      {children}
    </span>
  );
}

/* ---------- Icons (stroke, currentColor) ---------- */
const paths: Record<string, string> = {
  copy: 'M8 8h11v11H8zM5 16H4V4h12v1',
  download: 'M12 4v11m0 0l-4.5-4.5M12 15l4.5-4.5M5 19h14',
  check: 'M5 12.5l4.5 4.5L19 7',
  link: 'M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1',
  search: 'M11 18a7 7 0 100-14 7 7 0 000 14zM20 20l-4-4',
  close: 'M6 6l12 12M18 6L6 18',
  left: 'M15 5l-7 7 7 7',
  right: 'M9 5l7 7-7 7',
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
  sun: 'M12 16a4 4 0 100-8 4 4 0 000 8zM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4',
  moon: 'M20 14.5A8 8 0 019.5 4 8 8 0 1020 14.5z',
  menu: 'M4 7h16M4 12h16M4 17h16',
  play: 'M8 5v14l11-7z',
  pause: 'M8 5h3v14H8zM13 5h3v14h-3z',
  flip: 'M4 12a8 8 0 0114-5.3M20 12a8 8 0 01-14 5.3M18 3v4h-4M6 21v-4h4',
};
export function Icon({ name }: { name: keyof typeof paths | string }) {
  return (
    <svg className="c-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={paths[name]} />
    </svg>
  );
}

/* ---------- Copy ---------- */
export function CopyButton({ value, children, size = 'sm', variant = 'outline', what = 'Copied' }: { value: string | (() => string); children?: ReactNode; size?: 'md' | 'sm'; variant?: PillProps['variant']; what?: string }) {
  const [done, setDone] = useState(false);
  return (
    <Pill
      size={size}
      variant={variant}
      className="c-btn"
      icon={<Icon name={done ? 'check' : 'copy'} />}
      onClick={async () => {
        const ok = await copyText(typeof value === 'function' ? value() : value);
        toast(ok ? what : 'Copy failed: select and copy manually');
        if (ok) {
          setDone(true);
          setTimeout(() => setDone(false), 1600);
        }
      }}
    >
      {children ?? 'Copy'}
    </Pill>
  );
}

/** A value (hex, token, line of copy) that copies itself when clicked. */
export function CopyValue({ value, display, className = '' }: { value: string; display?: ReactNode; className?: string }) {
  return (
    <button
      type="button"
      className={`c-copyvalue ${className}`}
      title={`Copy ${value}`}
      onClick={async () => toast((await copyText(value)) ? `Copied ${value}` : 'Copy failed')}
    >
      <span>{display ?? value}</span>
      <Icon name="copy" />
    </button>
  );
}

/* ---------- Download ---------- */
const resultMsg: Record<SaveResult, string> = { saved: 'Download started', declined: 'Download cancelled', failed: 'Download failed, try again', unavailable: 'Downloads aren’t available in this view: open the guidelines in claude.ai' };
export function DownloadButton({ path, pack, make, filename, children, size = 'sm', variant = 'outline', showSize = true }: { path?: string; pack?: PackId; make?: () => Promise<Blob | string>; filename?: string; children?: ReactNode; size?: 'md' | 'sm'; variant?: PillProps['variant']; showSize?: boolean }) {
  const [busy, setBusy] = useState(false);
  const sz = !showSize ? '' : path ? fileSize(path) : pack ? packSize(pack) : '';
  return (
    <Pill
      size={size}
      variant={variant}
      className="c-btn"
      disabled={busy}
      icon={<Icon name="download" />}
      onClick={async () => {
        setBusy(true);
        try {
          if (pack) toast('Preparing zip…');
          const r = path ? await saveAsset(path, filename) : pack ? await saveFile(packName(pack), await buildPack(pack)) : await saveFile(filename!, await make!());
          toast(resultMsg[r]);
        } catch {
          toast(resultMsg.failed);
        }
        setBusy(false);
      }}
    >
      {children ?? 'Download'}
      {sz && <span className="c-pill__meta"> {sz}</span>}
    </Pill>
  );
}

/* ---------- Segmented control (radio group) ---------- */
export function Segmented<V extends string>({ options, value, onChange, label, size = 'sm' }: { options: { value: V; label: ReactNode }[]; value: V; onChange: (v: V) => void; label: string; size?: 'sm' | 'md' }) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const idx = options.findIndex((o) => o.value === value);
  useEffect(() => {
    // On a phone the options scroll sideways: keep the chosen one visible.
    const el = refs.current[idx];
    const rail = el?.parentElement;
    if (el && rail && rail.scrollWidth > rail.clientWidth) rail.scrollTo({ left: el.offsetLeft - rail.clientWidth / 2 + el.offsetWidth / 2, behavior: 'smooth' });
  }, [idx]);
  const move = (d: number) => {
    const n = (idx + d + options.length) % options.length;
    onChange(options[n].value);
    refs.current[n]?.focus();
  };
  return (
    <div className={`c-seg c-seg--${size}`} role="radiogroup" aria-label={label}>
      {options.map((o, i) => (
        <button
          key={o.value}
          ref={(el) => {
            refs.current[i] = el;
          }}
          type="button"
          role="radio"
          aria-checked={o.value === value}
          tabIndex={o.value === value ? 0 : -1}
          className="c-seg__opt t-label"
          onClick={() => onChange(o.value)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight' || e.key === 'ArrowDown') (e.preventDefault(), move(1));
            if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') (e.preventDefault(), move(-1));
          }}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

/* ---------- Form fields ---------- */
export function Field({ label, value, onChange, placeholder, suffix, multiline, hint }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string; suffix?: string; multiline?: boolean; hint?: string }) {
  const id = useId();
  return (
    <label className="c-field" htmlFor={id}>
      <T v="label" muted>{label}</T>
      <span className="c-field__box">
        {multiline ? (
          <textarea id={id} value={value} placeholder={placeholder} rows={5} onChange={(e) => onChange(e.target.value)} />
        ) : (
          <input id={id} value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
        )}
        {suffix && <span className="c-field__suffix muted">{suffix}</span>}
      </span>
      {hint && <T v="fine" muted as="span">{hint}</T>}
    </label>
  );
}

export function Range({ label, value, min, max, step = 1, onChange, format = String }: { label: string; value: number; min: number; max: number; step?: number; onChange: (v: number) => void; format?: (v: number) => string }) {
  const id = useId();
  return (
    <label className="c-range" htmlFor={id}>
      <span className="c-range__top">
        <T v="label" muted>{label}</T>
        <T v="label" className="t-num">{format(value)}</T>
      </span>
      <input id={id} type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(+e.target.value)} />
    </label>
  );
}

/* ---------- Disclosure card ---------- */
export function Disclosure({ title, summary, children, kicker }: { title: ReactNode; summary?: ReactNode; children: ReactNode; kicker?: ReactNode }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className={`c-disc${open ? ' is-open' : ''}`}>
      <button type="button" className="c-disc__head" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
        <Stack as="span" gap={3}>
          {kicker && <T v="label" muted>{kicker}</T>}
          <T v="subheading">{title}</T>
          {summary && <T v="label">{summary}</T>}
        </Stack>
        <Icon name={open ? 'minus' : 'plus'} />
      </button>
      <div id={id} className="c-disc__body" hidden={!open}>
        {children}
      </div>
    </div>
  );
}

/* ---------- Flip card (don't / do) ---------- */
export function FlipCard({ front, back, frontLabel = 'Don’t', backLabel = 'Do', caption }: { front: ReactNode; back: ReactNode; frontLabel?: string; backLabel?: string; caption: { wrong: string; fix: string } }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <button type="button" className={`c-flip${flipped ? ' is-flipped' : ''}`} aria-pressed={flipped} onClick={() => setFlipped(!flipped)}>
      <span className="c-flip__stage">{flipped ? back : front}</span>
      <span className="c-flip__cap">
        <span className={`c-flip__tag t-label ${flipped ? 'is-do' : 'is-dont'}`}>{flipped ? backLabel : frontLabel}</span>
        <T v="body-sm" as="span">{flipped ? caption.fix : caption.wrong}</T>
        <span className="c-flip__hint t-label muted">
          <Icon name="flip" /> {flipped ? 'Show mistake' : 'Show fix'}
        </span>
      </span>
    </button>
  );
}
