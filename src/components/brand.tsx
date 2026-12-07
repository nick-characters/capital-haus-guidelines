// Brand-specific building blocks: Logo, Fingerprint, Swatch, Media.
import { useEffect, useId, useRef, type CSSProperties } from 'react';
import primary from '../assets/logos/primary-dark.svg?raw';
import inline from '../assets/logos/inline-dark.svg?raw';
import icon from '../assets/logos/icon-dark.svg?raw';
import { cssGradient, type AccentId } from '../design/fingerprint';
import type { LogoVariant } from '../content/logo';
import { asset } from '../lib/io';
import dims from '../content/generated/dims.json';
import './brand.css';

const parse = (raw: string) => ({
  viewBox: raw.match(/viewBox="([^"]+)"/)![1],
  d: raw.match(/ d="([^"]+)"/)![1],
});
const LOGOS: Record<LogoVariant, { viewBox: string; d: string }> = { primary: parse(primary), inline: parse(inline), icon: parse(icon) };

/** The logo, drawn from the master SVG. Colour follows `--logo` unless `colour` is set. */
export function Logo({ variant, colour, gradient, className = '', style, title = 'Capital Haus' }: { variant: LogoVariant; colour?: 'dark' | 'light'; gradient?: [string, string]; className?: string; style?: CSSProperties; title?: string }) {
  const l = LOGOS[variant];
  const gid = useId();
  const fill = gradient ? `url(#${gid})` : colour ? `var(--logo-${colour})` : 'var(--logo)';
  return (
    <svg className={`c-logo ${className}`} viewBox={l.viewBox} role="img" aria-label={title} style={style}>
      {gradient && (
        <defs>
          <linearGradient id={gid}>
            <stop offset="0" stopColor={gradient[0]} />
            <stop offset="1" stopColor={gradient[1]} />
          </linearGradient>
        </defs>
      )}
      <path d={l.d} fill={fill} />
    </svg>
  );
}

/** A fingerprint (radial gradient). `drift` adds the slow on-screen motion. */
export function Fingerprint({ centre, edge, opacity, drift, className = '', style }: { centre: AccentId; edge: AccentId; opacity?: number; drift?: boolean; className?: string; style?: CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // Drifting fingerprints pause while off screen, so they cost nothing there.
    const el = ref.current;
    if (!drift || !el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([e]) => el.classList.toggle('is-offscreen', !e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, [drift]);
  return <div ref={ref} className={`c-fp${drift ? ' is-drift' : ''} ${className}`} style={{ background: cssGradient(centre, edge, opacity), ...style }} aria-hidden />;
}

/** Image from the site's own files, lazy-loaded. */
export function Media({ src, alt, ratio, className = '', fit = 'cover', eager }: { src: string; alt: string; ratio?: string; className?: string; fit?: 'cover' | 'contain'; eager?: boolean }) {
  const d = (dims as Record<string, number[]>)[src];
  return (
    <img
      className={`c-media ${className}`}
      src={asset(src)}
      alt={alt}
      width={d?.[0]}
      height={d?.[1]}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      style={{ aspectRatio: ratio ?? (d ? `${d[0]} / ${d[1]}` : undefined), objectFit: fit }}
    />
  );
}
