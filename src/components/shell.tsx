// Site chrome: sidebar navigation, mobile bar, search (⌘K) and the theme toggle.
import { useEffect, useMemo, useRef, useState } from 'react';
import { sections } from '../content/nav';
import tokens from '../design/tokens.json';
import { variants } from '../content/logo';
import { Logo } from './brand';
import { DownloadButton, Icon, T } from './ui';
import './shell.css';
import { Cluster } from './primitives';

type Theme = 'light' | 'dark';
/** Light by default. Uses its own attribute so the viewer's theme never overrides the brand's. */
function initialTheme(): Theme {
  let saved: string | null = null;
  try {
    saved = localStorage.getItem('ch-theme');
  } catch {
    /* storage unavailable */
  }
  const t: Theme = saved === 'dark' ? 'dark' : 'light';
  document.documentElement.dataset.chTheme = t;
  return t;
}
export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(initialTheme);
  const flip = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.chTheme = next;
    try {
      localStorage.setItem('ch-theme', next);
    } catch {
      /* storage unavailable */
    }
    setTheme(next);
  };
  return (
    <button type="button" className="s-theme t-label" onClick={flip} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} background`}>
      <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
      <span>{theme === 'dark' ? 'On 5' : 'On 0.5'}</span>
    </button>
  );
}

function useActiveSection() {
  const [active, setActive] = useState(sections[0].id);
  useEffect(() => {
    const els = [...document.querySelectorAll<HTMLElement>('[data-section]')];
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setActive(vis[0].target.id);
      },
      { rootMargin: '-30% 0px -60% 0px' }, // token-lint-ignore: observer margin, not a layout value
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return active;
}

/* ---------- Search ---------- */
interface Hit {
  id: string;
  title: string;
  where: string;
  text: string;
}
function buildIndex(): Hit[] {
  const hits: Hit[] = [];
  for (const s of sections) {
    hits.push({ id: s.id, title: s.title, where: s.num, text: `${s.title} ${s.question}` });
    for (const b of s.blocks) hits.push({ id: b.id, title: b.title, where: `${s.num} ${s.title}`, text: `${b.title} ${b.intro ?? ''} ${b.keywords ?? ''}` });
  }
  for (const c of [...tokens.color.neutral, ...tokens.color.accent])
    hits.push({ id: 'colour-swatches', title: `${c.name.length < 4 ? `Neutral ${c.name}` : c.name} · ${c.hex}`, where: '03 Colour', text: `${c.name} ${c.hex} ${c.role} ${c.pantone}` });
  for (const t of tokens.type.scale)
    hits.push({ id: 'type-scale', title: `${t.name} · ${t.max === t.min ? t.max : `${t.min}–${t.max}`}`, where: '04 Typography', text: `${t.name} type size ${t.id}` });
  for (const v of variants) hits.push({ id: 'logo-size', title: `${v.name} minimum size`, where: '02 Logo', text: `${v.name} minimum ${v.minPx} ${v.minMm} mm` });
  return hits;
}

export function Search({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(0);
  const index = useMemo(buildIndex, []);
  const results = useMemo(() => {
    const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) return index.filter((h) => sections.some((s) => s.id === h.id));
    return index
      .map((h) => {
        const hay = `${h.title} ${h.text}`.toLowerCase();
        if (!terms.every((t) => hay.includes(t))) return null;
        const score = terms.reduce((n, t) => n + (h.title.toLowerCase().includes(t) ? 3 : 1), 0);
        return { h, score };
      })
      .filter((x): x is { h: Hit; score: number } => !!x)
      .sort((a, b) => b.score - a.score)
      .slice(0, 12)
      .map((x) => x.h);
  }, [q, index]);

  useEffect(() => {
    const d = ref.current!;
    if (open && !d.open) {
      d.showModal();
      setQ('');
      setSel(0);
      setTimeout(() => input.current?.focus(), 0);
    }
    if (!open && d.open) d.close();
  }, [open]);

  const go = (h: Hit) => {
    onClose();
    setTimeout(() => {
      document.getElementById(h.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      history.replaceState(null, '', `#${h.id}`);
    }, 0);
  };

  return (
    <dialog ref={ref} className="s-search" onClose={onClose} onClick={(e) => e.target === e.currentTarget && onClose()} aria-label="Search the guidelines">
      <div className="s-search__box">
        <div className="s-search__input">
          <Icon name="search" />
          <input
            ref={input}
            value={q}
            placeholder="Search rules, values, files…"
            onChange={(e) => {
              setQ(e.target.value);
              setSel(0);
            }}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') (e.preventDefault(), setSel((s) => Math.min(s + 1, results.length - 1)));
              if (e.key === 'ArrowUp') (e.preventDefault(), setSel((s) => Math.max(s - 1, 0)));
              if (e.key === 'Enter' && results[sel]) go(results[sel]);
            }}
            aria-label="Search"
          />
          <kbd className="t-label muted">Esc</kbd>
        </div>
        <ul className="s-search__list" role="listbox">
          {results.length === 0 && <li className="s-search__empty muted">Nothing matches “{q}”. Try a colour name, “logo”, or “download”.</li>}
          {results.map((h, i) => (
            <li key={`${h.id}-${h.title}`} role="option" aria-selected={i === sel}>
              <button type="button" onMouseEnter={() => setSel(i)} onClick={() => go(h)}>
                <T v="strong">{h.title}</T>
                <T v="label" muted>{h.where}</T>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </dialog>
  );
}

/* ---------- Sidebar ---------- */
export function Sidebar({ onSearch }: { onSearch: () => void }) {
  const active = useActiveSection();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);
  return (
    <>
      <div className="s-bar">
        <a href="#top" className="s-bar__logo" aria-label="Capital Haus guidelines, top">
          <Logo variant="inline" />
        </a>
        <Cluster>
          <button type="button" className="s-iconbtn" onClick={onSearch} aria-label="Search">
            <Icon name="search" />
          </button>
          <button type="button" className="s-iconbtn" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="s-nav" aria-label="Menu">
            <Icon name={open ? 'close' : 'menu'} />
          </button>
        </Cluster>
      </div>
      <aside id="s-nav" className={`s-side${open ? ' is-open' : ''}`}>
        <a href="#top" className="s-side__logo" aria-label="Capital Haus guidelines, top" onClick={() => setOpen(false)}>
          <Logo variant="primary" />
        </a>
        <button type="button" className="s-searchbtn" onClick={onSearch}>
          <Icon name="search" />
          <T v="body-sm" as="span">Search</T>
          <kbd className="t-label muted">⌘K</kbd>
        </button>
        <nav aria-label="Sections">
          <ol className="s-nav">
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} aria-current={active === s.id ? 'true' : undefined} onClick={() => setOpen(false)}>
                  <T v="label" muted>{s.num}</T>
                  <T v="body-sm" as="span">{s.title}</T>
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="s-side__foot">
          <DownloadButton pack="all" variant="primary" size="sm">
            Brand pack
          </DownloadButton>
          <ThemeToggle />
          <T v="label" muted>v{tokens.version}</T>
        </div>
      </aside>
    </>
  );
}
