// Layout primitives shared by every component and section.
import type { CSSProperties, ElementType, ReactNode } from 'react';

/* Spacing comes only from the spacing scale (--s-1 … --s-10), so a gap can't drift off the system. */
export type Space = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;
type BoxProps = { gap?: Space; as?: ElementType; className?: string; style?: CSSProperties; children?: ReactNode } & Record<string, unknown>;

function box(base: string) {
  return function Box({ gap, as: Tag = 'div', className = '', style, children, ...rest }: BoxProps) {
    const s = gap ? ({ ['--gap' as string]: `var(--s-${gap})`, ...style } as CSSProperties) : style;
    return (
      <Tag className={`${base} ${className}`.trim()} style={s} {...rest}>
        {children}
      </Tag>
    );
  };
}

/** Vertical rhythm: children stacked with one gap from the spacing scale. */
export const Stack = box('stack');
/** Inline group that wraps: buttons, chips, controls in a row. */
export const Cluster = box('cluster');
/** Two ends of a row: content on one side, actions on the other; wraps when narrow. */
export const Split = box('split');

/** Two-digit index for numbered lists (01, 02 … 10, 11). */
export const num = (i: number) => String(i + 1).padStart(2, '0');
export function Num({ i, prefix, className = '' }: { i: number; prefix?: string; className?: string }) {
  return <span className={`t-label muted ${className}`.trim()}>{prefix ? `${prefix} ${num(i)}` : num(i)}</span>;
}
