/**
 * A QR code for a partner link — no library (the site has no dependency for it, and one more npm package is one more
 * supply-chain risk for a page that only ever draws `https://loxymity.com/p/<CODE>`).
 *
 * ISO/IEC 18004: byte mode, error correction level M (15 % of the symbol can be lost — a printed flyer survives a
 * fold or a smudge), versions 1–10 (up to 213 bytes; a partner link is ~35). Checked module for module against the
 * `qrcode` npm package, every mask, by the app repo's test `websitePartnerQr`.
 *
 * Returns a square matrix of booleans (true = dark), WITHOUT the quiet zone; the caller draws 4 modules of margin.
 */

// ── GF(256), primitive polynomial x^8 + x^4 + x^3 + x^2 + 1 (0x11D) ───────────────────────────────────────────────
const EXP = new Uint8Array(512);
const LOG = new Uint8Array(256);
(() => {
  let x = 1;
  for (let i = 0; i < 255; i++) {
    EXP[i] = x;
    LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];
})();
const gfMul = (a: number, b: number) => (a === 0 || b === 0 ? 0 : EXP[LOG[a] + LOG[b]]);

/** The Reed–Solomon generator polynomial of `degree`, highest power first (leading 1). */
function generator(degree: number): number[] {
  let poly = [1];
  for (let i = 0; i < degree; i++) {
    const next = new Array<number>(poly.length + 1).fill(0);
    for (let j = 0; j < poly.length; j++) {
      next[j] ^= poly[j];
      next[j + 1] ^= gfMul(poly[j], EXP[i]);
    }
    poly = next;
  }
  return poly;
}

/** The `degree` error-correction codewords for `data`. */
function rsEncode(data: number[], degree: number): number[] {
  const gen = generator(degree);
  const rem = new Array<number>(degree).fill(0);
  for (const byte of data) {
    const factor = byte ^ rem[0];
    rem.shift();
    rem.push(0);
    if (factor !== 0) for (let i = 0; i < degree; i++) rem[i] ^= gfMul(gen[i + 1], factor);
  }
  return rem;
}

// ── Level M, versions 1–10: total codewords, error-correction codewords in all, blocks ───────────────────────────
const TOTAL = [0, 26, 44, 70, 100, 134, 172, 196, 242, 292, 346];
const EC_TOTAL = [0, 10, 16, 26, 36, 48, 64, 72, 88, 110, 130];
const BLOCKS = [0, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5];
const ALIGN = [[], [], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34], [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50]];
export const QR_MAX_VERSION = 10;

const dataCodewords = (v: number) => TOTAL[v] - EC_TOTAL[v];
/** Bytes that fit a version in byte mode: 4 bits of mode, 8 (v1–9) or 16 (v10) bits of length. */
const capacity = (v: number) => Math.floor((dataCodewords(v) * 8 - 4 - (v < 10 ? 8 : 16)) / 8);

function utf8(text: string): number[] {
  return Array.from(new TextEncoder().encode(text));
}

/** The data and error-correction codewords, interleaved (ISO 18004 §7.6). */
function codewords(bytes: number[], v: number): number[] {
  const bits: number[] = [];
  const put = (value: number, length: number) => { for (let i = length - 1; i >= 0; i--) bits.push((value >>> i) & 1); };
  put(0b0100, 4);
  put(bytes.length, v < 10 ? 8 : 16);
  for (const b of bytes) put(b, 8);
  const capacityBits = dataCodewords(v) * 8;
  if (bits.length + 4 <= capacityBits) put(0, 4);
  while (bits.length % 8 !== 0) bits.push(0);
  const data: number[] = [];
  for (let i = 0; i < bits.length; i += 8) data.push(bits.slice(i, i + 8).reduce((a, b) => (a << 1) | b, 0));
  for (let i = 0; data.length < dataCodewords(v); i++) data.push(i % 2 ? 0x11 : 0xec);

  const blocks = BLOCKS[v];
  const inGroup2 = TOTAL[v] % blocks;
  const inGroup1 = blocks - inGroup2;
  const dataPerBlock1 = Math.floor(dataCodewords(v) / blocks);
  const ecPerBlock = Math.floor(TOTAL[v] / blocks) - dataPerBlock1;
  const dc: number[][] = [];
  const ec: number[][] = [];
  let offset = 0;
  for (let b = 0; b < blocks; b++) {
    const size = b < inGroup1 ? dataPerBlock1 : dataPerBlock1 + 1;
    const block = data.slice(offset, offset + size);
    offset += size;
    dc.push(block);
    ec.push(rsEncode(block, ecPerBlock));
  }
  const out: number[] = [];
  for (let i = 0; i <= dataPerBlock1; i++) for (const block of dc) if (i < block.length) out.push(block[i]);
  for (let i = 0; i < ecPerBlock; i++) for (const block of ec) out.push(block[i]);
  return out;
}

// ── BCH words ────────────────────────────────────────────────────────────────────────────────────────────────────
const bitLength = (n: number) => { let d = 0; while (n !== 0) { d++; n >>>= 1; } return d; };
function bch(data: number, shift: number, poly: number): number {
  let d = data << shift;
  const polyLen = bitLength(poly);
  while (bitLength(d) - polyLen >= 0) d ^= poly << (bitLength(d) - polyLen);
  return (data << shift) | d;
}
/** Level M is 00 on the wire. */
const formatBits = (mask: number) => bch((0b00 << 3) | mask, 10, 0x537) ^ 0x5412;
const versionBits = (v: number) => bch(v, 12, 0x1f25);

const MASKS: Array<(r: number, c: number) => boolean> = [
  (r, c) => (r + c) % 2 === 0,
  (r) => r % 2 === 0,
  (_r, c) => c % 3 === 0,
  (r, c) => (r + c) % 3 === 0,
  (r, c) => (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0,
  (r, c) => ((r * c) % 2) + ((r * c) % 3) === 0,
  (r, c) => (((r * c) % 2) + ((r * c) % 3)) % 2 === 0,
  (r, c) => (((r * c) % 3) + ((r + c) % 2)) % 2 === 0,
];

type Grid = { size: number; dark: boolean[][]; reserved: boolean[][] };

function setFn(g: Grid, r: number, c: number, dark: boolean) {
  g.dark[r][c] = dark;
  g.reserved[r][c] = true;
}

function drawFormat(g: Grid, mask: number) {
  const bits = formatBits(mask);
  const s = g.size;
  for (let i = 0; i < 15; i++) {
    const on = ((bits >> i) & 1) === 1;
    if (i < 6) setFn(g, i, 8, on);
    else if (i < 8) setFn(g, i + 1, 8, on);
    else setFn(g, s - 15 + i, 8, on);
    if (i < 8) setFn(g, 8, s - i - 1, on);
    else if (i < 9) setFn(g, 8, 15 - i, on);
    else setFn(g, 8, 14 - i, on);
  }
  setFn(g, s - 8, 8, true); // the dark module
}

function baseGrid(v: number, data: number[]): Grid {
  const size = v * 4 + 17;
  const g: Grid = {
    size,
    dark: Array.from({ length: size }, () => new Array<boolean>(size).fill(false)),
    reserved: Array.from({ length: size }, () => new Array<boolean>(size).fill(false)),
  };
  // Finder patterns with their separators.
  for (const [row, col] of [[0, 0], [size - 7, 0], [0, size - 7]]) {
    for (let r = -1; r <= 7; r++) {
      if (row + r < 0 || row + r >= size) continue;
      for (let c = -1; c <= 7; c++) {
        if (col + c < 0 || col + c >= size) continue;
        const on = (r >= 0 && r <= 6 && (c === 0 || c === 6)) || (c >= 0 && c <= 6 && (r === 0 || r === 6))
          || (r >= 2 && r <= 4 && c >= 2 && c <= 4);
        setFn(g, row + r, col + c, on);
      }
    }
  }
  // Timing patterns.
  for (let i = 8; i < size - 8; i++) {
    setFn(g, i, 6, i % 2 === 0);
    setFn(g, 6, i, i % 2 === 0);
  }
  // Alignment patterns (never on a finder).
  const centres = ALIGN[v];
  const last = centres.length - 1;
  centres.forEach((row, i) => centres.forEach((col, j) => {
    if ((i === 0 && j === 0) || (i === 0 && j === last) || (i === last && j === 0)) return;
    for (let r = -2; r <= 2; r++) for (let c = -2; c <= 2; c++) {
      setFn(g, row + r, col + c, r === -2 || r === 2 || c === -2 || c === 2 || (r === 0 && c === 0));
    }
  }));
  // Format (placeholder, reserved now) and version information.
  drawFormat(g, 0);
  if (v >= 7) {
    const bits = versionBits(v);
    for (let i = 0; i < 18; i++) {
      const on = ((bits >> i) & 1) === 1;
      const r = Math.floor(i / 3);
      const c = (i % 3) + size - 11;
      setFn(g, r, c, on);
      setFn(g, c, r, on);
    }
  }
  // Data, in the zigzag from the bottom right.
  let up = true;
  let bit = 0;
  for (let col = size - 1; col > 0; col -= 2) {
    if (col === 6) col--;
    for (let k = 0; k < size; k++) {
      const row = up ? size - 1 - k : k;
      for (let c = 0; c < 2; c++) {
        if (g.reserved[row][col - c]) continue;
        const byte = data[bit >> 3];
        g.dark[row][col - c] = byte !== undefined && ((byte >>> (7 - (bit & 7))) & 1) === 1;
        bit++;
      }
    }
    up = !up;
  }
  return g;
}

function withMask(base: Grid, mask: number): boolean[][] {
  const g: Grid = { size: base.size, dark: base.dark.map((r) => r.slice()), reserved: base.reserved.map((r) => r.slice()) };
  const fn = MASKS[mask];
  for (let r = 0; r < g.size; r++) for (let c = 0; c < g.size; c++) {
    if (!g.reserved[r][c] && fn(r, c)) g.dark[r][c] = !g.dark[r][c];
  }
  drawFormat(g, mask);
  return g.dark;
}

/** ISO 18004 §7.8.3 penalty: runs, 2 × 2 blocks, finder-like patterns, dark balance. Lower is better. */
function penalty(m: boolean[][]): number {
  const n = m.length;
  let score = 0;
  for (let pass = 0; pass < 2; pass++) {
    for (let i = 0; i < n; i++) {
      let run = 1;
      let bits = 0;
      for (let j = 0; j < n; j++) {
        const cur = pass === 0 ? m[i][j] : m[j][i];
        if (j > 0) {
          const prev = pass === 0 ? m[i][j - 1] : m[j - 1][i];
          if (cur === prev) run++;
          else { if (run >= 5) score += 3 + run - 5; run = 1; }
        }
        bits = ((bits << 1) & 0x7ff) | (cur ? 1 : 0);
        if (j >= 10 && (bits === 0x5d0 || bits === 0x05d)) score += 40;
      }
      if (run >= 5) score += 3 + run - 5;
    }
  }
  for (let i = 0; i < n - 1; i++) for (let j = 0; j < n - 1; j++) {
    const v = m[i][j];
    if (v === m[i][j + 1] && v === m[i + 1][j] && v === m[i + 1][j + 1]) score += 3;
  }
  let darkCount = 0;
  for (const row of m) for (const d of row) if (d) darkCount++;
  score += Math.abs(Math.ceil((darkCount * 100) / (n * n) / 5) - 10) * 10;
  return score;
}

/**
 * The symbol for `text` (UTF-8, byte mode, level M), smallest version that fits, best mask unless one is given.
 * Throws when the text is longer than version 10 holds (213 bytes).
 */
export function qrMatrix(text: string, opts: { mask?: number } = {}): boolean[][] {
  const bytes = utf8(text);
  let v = 1;
  while (v <= QR_MAX_VERSION && bytes.length > capacity(v)) v++;
  if (v > QR_MAX_VERSION) throw new Error('qr: text too long');
  const base = baseGrid(v, codewords(bytes, v));
  if (opts.mask !== undefined) return withMask(base, opts.mask);
  let best: boolean[][] = withMask(base, 0);
  let bestScore = penalty(best);
  for (let mask = 1; mask < 8; mask++) {
    const m = withMask(base, mask);
    const s = penalty(m);
    if (s < bestScore) { best = m; bestScore = s; }
  }
  return best;
}

/** An SVG for the matrix with a 4-module quiet zone: one path, dark on white (print-safe in either colour scheme). */
export function qrSvg(matrix: boolean[][], px = 256): string {
  const n = matrix.length + 8;
  let d = '';
  matrix.forEach((row, r) => row.forEach((on, c) => { if (on) d += `M${c + 4} ${r + 4}h1v1h-1z`; }));
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n} ${n}" width="${px}" height="${px}" shape-rendering="crispEdges">`
    + `<rect width="${n}" height="${n}" fill="#fff"/><path d="${d}" fill="#000"/></svg>`;
}
