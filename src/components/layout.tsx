// Section and Block: every page section is a Section of Blocks. Titles and numbers come from
// content/nav.ts, so components never hard-code structure. Layout primitives live in primitives.tsx.
import type { ReactNode } from 'react';
import { Cluster } from './primitives';
import { blockById, sections } from '../content/nav';
import { copyText } from '../lib/io';
import { siteUrl } from '../content/resources';
import { Badge, Icon, T, toast } from './ui';
import './layout.css';

/** A shareable link to a block. Inside the artifact viewer the page's own address is a sandbox,
 *  so links always use the published address. */
export function linkTo(id: string) {
  return `${siteUrl}#${id}`;
}

export function Section({ id, children, tone }: { id: string; children: ReactNode; tone?: 'dark' }) {
  const s = sections.find((x) => x.id === id)!;
  return (
    <section id={s.id} className={`l-section${tone === 'dark' ? ' on-dark' : ''}`} aria-labelledby={`${s.id}-h`} data-section>
      <header className="l-section__head">
        <T v="label" muted>{s.num}</T>
        <h2 id={`${s.id}-h`} className="t-display">
          {s.title}
        </h2>
      </header>
      {children}
    </section>
  );
}

export function Block({ id, children, aside, wide }: { id: string; children: ReactNode; aside?: ReactNode; wide?: boolean }) {
  const b = blockById[id];
  if (!b) throw new Error(`Unknown block ${id}`);
  return (
    <div id={id} className={`l-block${wide ? ' is-wide' : ''}`}>
      <div className="l-block__head">
        <T v="heading" as="h3">
          {b.title}
          <button
            type="button"
            className="l-block__anchor"
            aria-label={`Copy link to ${b.title}`}
            onClick={async () => toast((await copyText(linkTo(id))) ? 'Link copied' : 'Copy failed')}
          >
            <Icon name="link" />
          </button>
        </T>
        {b.draft && <Badge title={b.draft}>Draft · {b.draft}</Badge>}
        {b.intro && <T muted className="measure">{b.intro}</T>}
        {aside}
      </div>
      <div className="l-block__body">{children}</div>
    </div>
  );
}

/** Labelled rows of controls, stacked with a rule between them, so each choice reads as its own question. */
export function Controls({ rows }: { rows: { label: string; control: ReactNode }[] }) {
  return (
    <div className="l-controls">
      {rows.map((r) => (
        <div key={r.label} className="l-controls__row">
          <T v="label" muted>{r.label}</T>
          <Cluster>{r.control}</Cluster>
        </div>
      ))}
    </div>
  );
}

/** A labelled panel used for previews and tools. */
export function Panel({ children, className = '', label, tools }: { children: ReactNode; className?: string; label?: ReactNode; tools?: ReactNode }) {
  return (
    <div className={`l-panel ${className}`}>
      {(label || tools) && (
        <div className="l-panel__bar">
          {label && <T v="label" muted>{label}</T>}
          {tools && <Cluster>{tools}</Cluster>}
        </div>
      )}
      {children}
    </div>
  );
}

/* ---------- Table ----------
   One table for every data table on the site. Column kind sets the cell's type style:
   text = body copy, num = Architekt label with tabular figures, figure = right-aligned report figure,
   node = whatever the cell holds (buttons, thumbnails). rowHeader makes the first cell a row heading. */
type ColKind = 'text' | 'num' | 'figure' | 'node';
export type Column = { head: string; kind?: ColKind };
const cellClass: Record<ColKind, string | undefined> = { text: 't-body-sm', num: 't-label t-num', figure: 'x-fig', node: undefined };

export function Table({ columns, rows, rowHeader, showHead = true, className = '' }: { columns: Column[]; rows: { key: string; cells: ReactNode[] }[]; rowHeader?: boolean; showHead?: boolean; className?: string }) {
  return (
    <table className={`x-table ${className}`.trim()}>
      {showHead && (
        <thead>
          <tr>
            {columns.map((c) => (
              <th key={c.head} className="t-label">
                {c.head}
              </th>
            ))}
          </tr>
        </thead>
      )}
      <tbody>
        {rows.map((r) => (
          <tr key={r.key}>
            {r.cells.map((cell, i) =>
              rowHeader && i === 0 ? (
                <th key={i} scope="row" className="t-label">
                  {cell}
                </th>
              ) : (
                <td key={i} className={cellClass[columns[i]?.kind ?? 'text']} data-label={columns[i]?.head}>
                  {cell}
                </td>
              ),
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export { Stack, Cluster, Split, Num, num, type Space } from './primitives';
