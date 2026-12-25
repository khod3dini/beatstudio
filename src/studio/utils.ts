export interface Palette {
  bg: string;
  a: string;
  b: string;
  d: string;
  ink: string;
  card: string;
  op: number;
}

export const TCF = 30;

export const PAL: Record<string, Palette> = {
  pink: { bg: '#fdf0fa', a: '#ee5fa7', b: '#b9a4f0', d: '#6b4f9e', ink: '#3d3470', card: '255,255,255', op: 0.8 },
  mint: { bg: '#eefbf5', a: '#3fc79a', b: '#9fd8f0', d: '#2f7a78', ink: '#1f4a4d', card: '255,255,255', op: 0.8 },
  peach: { bg: '#fff3ec', a: '#ff8f70', b: '#ffcfa3', d: '#b4573f', ink: '#5a3328', card: '255,255,255', op: 0.8 },
  sky: { bg: '#eef6ff', a: '#5aa7ff', b: '#b9c6ff', d: '#3a5aa8', ink: '#243a6b', card: '255,255,255', op: 0.8 },
  lilac: { bg: '#f5f0ff', a: '#a47bff', b: '#f2a8e0', d: '#5d3fa0', ink: '#3a2a6e', card: '255,255,255', op: 0.8 },
  butter: { bg: '#fffbe9', a: '#f2b632', b: '#f7a6a6', d: '#9a6a1d', ink: '#5a4318', card: '255,255,255', op: 0.8 },
  aero: { bg: '#bfe9ff', a: '#1e90ff', b: '#58d68d', d: '#0a4d8c', ink: '#073b6b', card: '255,255,255', op: 0.55 },
  metro: { bg: '#f3f3f3', a: '#0078d7', b: '#e3008c', d: '#1f1f1f', ink: '#1f1f1f', card: '255,255,255', op: 0.95 },
  chrome: { bg: '#dfe5f1', a: '#6f8cff', b: '#ff9ee3', d: '#2d3350', ink: '#1b1f33', card: '255,255,255', op: 0.5 },
  y2kpop: { bg: '#ffd6f3', a: '#ff2fb3', b: '#6cd9ff', d: '#6a1fa8', ink: '#3a0d63', card: '255,255,255', op: 0.65 },
  metropop: { bg: '#ff2fb3', a: '#ff4fc4', b: '#ffe0f6', d: '#ffffff', ink: '#ffffff', card: '20,0,16', op: 0.7 },
};

const pad2 = (n: number): string => String(n).padStart(2, '0');

export function fmt(s: number): string {
  const safe = Math.max(0, Number.isFinite(s) ? s : 0);
  return `${Math.floor(safe / 60)}:${pad2(Math.floor(safe % 60))}`;
}

export function tcs(v: number, fps: number = TCF): string {
  const safe = Math.max(0, Number.isFinite(v) ? v : 0);
  return `${Math.floor(safe / 60)}:${pad2(Math.floor(safe) % 60)}:${pad2(Math.floor(safe * fps + 1e-6) % fps)}`;
}

export function parseTime(s: string, fps: number = TCF): number | null {
  const trimmed = String(s || '').trim();
  if (!trimmed) return null;
  if (trimmed.includes(':')) {
    const parts = trimmed.split(':').map(Number);
    if (parts.some((p) => !Number.isFinite(p) || p < 0)) return null;
    if (parts.length === 2) return parts[0] * 60 + parts[1];
    if (parts.length === 3) return parts[0] * 60 + parts[1] + parts[2] / fps;
    if (parts.length === 4) return parts[0] * 3600 + parts[1] * 60 + parts[2] + parts[3] / fps;
    return null;
  }
  const n = Number(trimmed);
  return Number.isFinite(n) && n >= 0 ? n : null;
}

export function safeName(s: unknown, fb: string): string {
  return String(s || '').replace(/[^\p{L}\p{N}\-_ ]+/gu, '').trim() || fb;
}

export function isHex(s: unknown): s is string {
  return typeof s === 'string' && /^#[0-9a-f]{6}$/i.test(s);
}

export function validPal(p: unknown): boolean {
  if (typeof p === 'string') return Boolean(PAL[p]);
  if (!p || typeof p !== 'object') return false;
  const o = p as Record<string, unknown>;
  return isHex(o.bg) && isHex(o.a) && isHex(o.b) && isHex(o.d) && isHex(o.ink);
}

export function normPal(p: unknown): Palette {
  if (typeof p === 'string' && PAL[p]) return { ...PAL[p] };
  if (p && typeof p === 'object') {
    const o = p as Record<string, unknown>;
    if (isHex(o.bg) && isHex(o.a) && isHex(o.b) && isHex(o.d) && isHex(o.ink)) {
      const card =
        typeof o.card === 'string' && /^\d{1,3},\d{1,3},\d{1,3}$/.test(o.card)
          ? o.card
          : '255,255,255';
      const opNum = Number(o.op);
      const op = Number.isFinite(opNum) ? Math.max(0, Math.min(1, opNum)) : 0.8;
      return { bg: o.bg, a: o.a, b: o.b, d: o.d, ink: o.ink, card, op };
    }
  }
  return { ...PAL.pink };
}

export function nearAsp(a: number): string {
  if (a > 1.6) return '1.7778';
  if (a > 1.1) return '1.25';
  if (a > 0.9) return '1';
  return '0.5625';
}

export function aspL(a: number): string {
  if (a > 1.6) return '9:16';
  if (a > 1.1) return '4:5';
  if (a > 0.9) return '1:1';
  return '16:9';
}

export function lvlOf(w: number, h: number, fps: number): number {
  const mb = Math.ceil(w / 16) * Math.ceil(h / 16) * fps;
  if (mb <= 245760) return 40;
  if (mb <= 589824) return 50;
  if (mb <= 983040) return 51;
  if (mb <= 2073600) return 52;
  return 62;
}

export function vlq(n: number): number[] {
  let val = Math.max(0, Math.floor(n));
  const b = [val & 127];
  while ((val >>= 7)) b.unshift((val & 127) | 128);
  return b;
}
