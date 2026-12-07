// Downloads and clipboard, with fallbacks for when the site runs outside the artifact host.
import manifest from '../content/generated/manifest.json';

type Downloads = { save: (r: { filename: string; data: Blob | string }) => Promise<unknown> } | null;
type ClaudeHost = { use: (name: string) => Promise<unknown> };

let downloadsNs: Promise<Downloads> | null = null;
function downloads(): Promise<Downloads> {
  if (!downloadsNs) {
    const host = (window as unknown as { claude?: ClaudeHost }).claude;
    downloadsNs = host?.use ? (host.use('downloads') as Promise<Downloads>).catch(() => null) : Promise.resolve(null);
  }
  return downloadsNs;
}
// Start resolving early so the first click is fast.
if (typeof window !== 'undefined') setTimeout(() => void downloads(), 0);

export type SaveResult = 'saved' | 'declined' | 'failed' | 'unavailable';

export async function saveFile(filename: string, data: Blob | string): Promise<SaveResult> {
  const ns = await downloads();
  const hosted = !!(window as unknown as { claude?: ClaudeHost }).claude;
  if (hosted && !ns) return 'unavailable'; // inside the viewer, a plain browser download is blocked
  if (ns) {
    try {
      await ns.save({ filename, data });
      return 'saved';
    } catch (e) {
      const code = (e as { code?: string })?.code;
      if (code === 'declined') return 'declined';
      if (code === 'rate_limited') return 'failed';
      return 'unavailable';
    }
  }
  try {
    const blob = typeof data === 'string' ? new Blob([data]) : data;
    const url = URL.createObjectURL(blob);
    const a = Object.assign(document.createElement('a'), { href: url, download: filename });
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    return 'saved';
  } catch {
    return 'failed';
  }
}

/** Download one of the site's own files (path relative to the site root, e.g. "dl/logos/x.svg"). */
export async function saveAsset(path: string, filename = path.split('/').pop() || 'download'): Promise<SaveResult> {
  const res = await fetch(asset(path));
  if (!res.ok) return 'failed';
  return saveFile(filename, await res.blob());
}

export const asset = (path: string) => `./${path}`;

export function fileSize(path: string) {
  const b = (manifest as Record<string, number>)[path];
  if (b == null) return '';
  if (b < 1e6) return `${Math.max(1, Math.round(b / 1e3))} KB`;
  return `${(b / 1e6).toFixed(1)} MB`;
}

export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = Object.assign(document.createElement('textarea'), { value: text });
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.append(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  }
}

/** Copy formatted HTML (for pasting into mail clients) with a plain-text alternative. */
export async function copyRich(html: string, text: string): Promise<boolean> {
  try {
    if (typeof ClipboardItem === 'undefined') throw new Error('no ClipboardItem');
    await navigator.clipboard.write([
      new ClipboardItem({
        'text/html': new Blob([html], { type: 'text/html' }),
        'text/plain': new Blob([text], { type: 'text/plain' }),
      }),
    ]);
    return true;
  } catch {
    const box = document.createElement('div');
    box.contentEditable = 'true';
    box.innerHTML = html;
    box.style.position = 'fixed';
    box.style.opacity = '0';
    document.body.append(box);
    const range = document.createRange();
    range.selectNodeContents(box);
    const sel = window.getSelection();
    sel?.removeAllRanges();
    sel?.addRange(range);
    const ok = document.execCommand('copy');
    sel?.removeAllRanges();
    box.remove();
    return ok;
  }
}

/** Render an SVG string to a PNG blob at the given pixel size. */
export async function svgToPng(svg: string, width: number, height: number): Promise<Blob> {
  const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    const canvas = Object.assign(document.createElement('canvas'), { width, height });
    canvas.getContext('2d')!.drawImage(img, 0, 0, width, height);
    return await new Promise<Blob>((res, rej) => canvas.toBlob((b) => (b ? res(b) : rej(new Error('png'))), 'image/png'));
  } finally {
    URL.revokeObjectURL(url);
  }
}
