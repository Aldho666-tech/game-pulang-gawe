import * as THREE from 'three';
import { rng, clamp } from './util.js';

// Semua tekstur dibuat prosedural lewat kode, jadi game tetap ringan & offline.
function fbm(size, base, oct, seed, gain = .5) {
  const out = new Float32Array(size * size); let amp = 1, tot = 0, c = base; const r = rng(seed);
  for (let o = 0; o < oct && c <= size; o++, c *= 2, amp *= gain) {
    const g = new Float32Array(c * c); for (let i = 0; i < g.length; i++) g[i] = r(); tot += amp;
    for (let y = 0; y < size; y++) { const fy = y / size * c, y0 = fy | 0, y1 = (y0 + 1) % c; let ty = fy - y0; ty = ty * ty * (3 - 2 * ty);
      for (let x = 0; x < size; x++) { const fx = x / size * c, x0 = fx | 0, x1 = (x0 + 1) % c; let tx = fx - x0; tx = tx * tx * (3 - 2 * tx);
        const a = g[y0 * c + x0], b = g[y0 * c + x1], d = g[y1 * c + x0], e = g[y1 * c + x1]; out[y * size + x] += amp * (a + (b - a) * tx + (d - a) * ty + (a - b - d + e) * tx * ty); } }
  }
  for (let i = 0; i < out.length; i++) out[i] /= tot; return out;
}
function make(size, fn, { srgb = true, rep = 1 } = {}) {
  const cv = document.createElement('canvas'); cv.width = cv.height = size; const g = cv.getContext('2d'); const im = g.createImageData(size, size); const px = [0, 0, 0, 255];
  for (let y = 0, i = 0; y < size; y++) for (let x = 0; x < size; x++, i += 4) { px[3] = 255; fn(x, y, px); im.data[i] = px[0]; im.data[i + 1] = px[1]; im.data[i + 2] = px[2]; im.data[i + 3] = px[3]; }
  g.putImageData(im, 0, 0); return tex(cv, srgb, rep);
}
function tex(cv, srgb = true, rep = 1) { const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1 / rep, 1 / rep); t.anisotropy = 8; if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t; }
function normal(size, h, k, rep) { const at = (x, y) => h[((y + size) % size) * size + (x + size) % size]; return make(size, (x, y, p) => { const dx = (at(x - 1, y) - at(x + 1, y)) * k, dy = (at(x, y - 1) - at(x, y + 1)) * k; const l = 1 / Math.hypot(dx, dy, 1); p[0] = (dx * l * .5 + .5) * 255; p[1] = (-dy * l * .5 + .5) * 255; p[2] = (l * .5 + .5) * 255; }, { srgb: false, rep }); }
const mix = (a, b, t) => a + (b - a) * t;

export function buildTextures(S = 512) {
  const T = {};
  { // aspal retak
    const n = fbm(S, 4, 7, 11, .62), m = fbm(S, 3, 4, 12), c = fbm(S, 5, 5, 13), h = new Float32Array(S * S), cr = new Float32Array(S * S); const r = rng(5);
    for (let i = 0; i < h.length; i++) { const crack = Math.abs(c[i] - .5); cr[i] = crack < .006 ? 1 : crack < .012 ? .4 : 0; h[i] = n[i] * .5 + r() * .5 - cr[i] * 1.6; }
    T.asphalt = make(S, (x, y, p) => { const i = y * S + x; let v = 62 + (n[i] - .5) * 60 + (h[i] - .5) * 26 + (m[i] > .56 ? -13 : 0); v *= 1 - cr[i] * .6; p[0] = v * 1.02; p[1] = v; p[2] = v * .99; }, { rep: 7 });
    T.asphaltN = normal(S, h, 1.5, 7);
    T.asphaltR = make(S, (x, y, p) => { const v = m[y * S + x]; p[0] = p[2] = 0; p[1] = clamp(255 * (v > .6 ? .28 : .92 - Math.max(0, v - .52) * 5), 60, 240); }, { srgb: false, rep: 7 });
  }
  { // paving conblock
    const n = fbm(S, 4, 6, 21), h = new Float32Array(S * S), id = new Float32Array(S * S), U = S / 16; const rr = rng(8), rv = Array.from({ length: 512 }, rr);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const cx = x / U | 0, cy = y / U | 0; const k = (cx + cy) % 4; const horiz = k === 0 || k === 1; const bx = horiz ? (cx - k + 16) % 16 : cx, by = horiz ? cy : (cy - (k - 2) + 16) % 16; const lx = horiz ? (x - (cx - k) * U) : x % U, ly = horiz ? y % U : y - (cy - (k - 2)) * U; const w = horiz ? U * 2 : U, hh = horiz ? U : U * 2; const e = Math.min(lx, ly, w - lx, hh - ly); const i = y * S + x; id[i] = rv[(by * 16 + bx) % 512]; h[i] = clamp(e / 3.5, 0, 1) + n[i] * .25; }
    T.paving = make(S, (x, y, p) => { const i = y * S + x, e = clamp(h[i], 0, 1); const v = (105 + id[i] * 48 + (n[i] - .5) * 70) * mix(.4, 1, e); p[0] = v * 1.03; p[1] = v * .97; p[2] = v * .9; }, { rep: 2.4 });
    T.pavingN = normal(S, h, 2, 2.4);
  }
  { // rumput + tanah
    const n = fbm(S, 4, 7, 31, .65), m = fbm(S, 3, 5, 32); const r = rng(3);
    T.grass = make(S, (x, y, p) => { const i = y * S + x, d = clamp((m[i] - .52) * 7, 0, 1), v = .55 + n[i] * .8 + (r() - .5) * .32; p[0] = mix(58, 112, d) * v; p[1] = mix(80, 88, d) * v; p[2] = mix(34, 60, d) * v; }, { rep: 9 });
    T.grassN = normal(S, n, 5, 9);
  }
  { // plester dinding + noda lembap
    const n = fbm(S, 4, 7, 41, .6), s = fbm(S, 8, 4, 42); const st = new Float32Array(S); for (let x = 0; x < S; x++) st[x] = s[x] * 1.2;
    T.wall = make(S, (x, y, p) => { const i = y * S + x, yy = y / S; const drip = clamp((st[x] - .62) * 3, 0, 1) * clamp(1 - yy * 1.2, 0, 1); const v = 232 + (n[i] - .5) * 52 - drip * 60 - clamp((yy - .86) * 5, 0, 1) * 60 * n[i] * 1.6; p[0] = v; p[1] = v * .985; p[2] = v * .955; }, { rep: 5 });
    T.wallN = normal(S, n, 1.6, 5);
  }
  { // genteng tanah liat
    const n = fbm(S, 4, 6, 51), h = new Float32Array(S * S), id = new Float32Array(S * S), rr = rng(9), rv = Array.from({ length: 600 }, rr), C = 12, Q = 10;
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const i = y * S + x, fx = x / S * C, fy = y / S * Q, u = fx % 1, v = fy % 1; h[i] = Math.sin(u * Math.PI) * .7 + v * .7; id[i] = rv[((fy | 0) * C + (fx | 0)) % 600]; }
    T.roof = make(S, (x, y, p) => { const i = y * S + x, v = y / S * Q % 1, u = x / S * C % 1; const sh = (v < .12 ? .45 : 1) * (u < .08 || u > .92 ? .6 : 1); const k = (150 + id[i] * 75 + (n[i] - .5) * 90) * sh; p[0] = k; p[1] = k * .97; p[2] = k * .95; }, { rep: 3 });
    T.roofN = normal(S, h, 4, 3);
  }
  { // beton
    const n = fbm(S, 4, 7, 61, .6); T.conc = make(S, (x, y, p) => { const v = 205 + (n[y * S + x] - .5) * 110; p[0] = v; p[1] = v * .985; p[2] = v * .96; }, { rep: 4 }); T.concN = normal(S, n, 2.4, 4);
  }
  { // kisi krawangan masjid (alpha)
    const cv = document.createElement('canvas'); cv.width = cv.height = 256; const g = cv.getContext('2d'); g.strokeStyle = '#f6f3ea'; g.lineWidth = 13;
    for (let i = -2; i < 6; i++) { g.beginPath(); g.moveTo(i * 64 - 64, -64); g.lineTo(i * 64 + 320, 320); g.moveTo(i * 64 + 64 * 5 - 256, -64); g.lineTo(i * 64 - 320, 320); g.stroke(); }
    g.lineWidth = 8; for (let y = 0; y <= 4; y++) for (let x = 0; x <= 4; x++) { g.beginPath(); g.arc(x * 64, y * 64, 15, 0, 7); g.stroke(); }
    T.lattice = tex(cv, true, 2.2);
  }
  { // kubah biru berkisi
    const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 512; const g = cv.getContext('2d'); const gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, '#2f7fb4'); gr.addColorStop(1, '#174a86'); g.fillStyle = gr; g.fillRect(0, 0, 1024, 512);
    for (let y = 0; y < 8; y++) for (let x = 0; x < 32; x++) { const cx = x * 32 + (y % 2) * 16, cy = y * 64 + 32; g.fillStyle = (x + y) % 3 ? '#2a90b8' : '#1c3f8e'; g.beginPath(); g.moveTo(cx, cy - 26); g.lineTo(cx + 12, cy); g.lineTo(cx, cy + 26); g.lineTo(cx - 12, cy); g.fill(); }
    g.strokeStyle = '#e9f0f2'; g.lineWidth = 3.4; for (let i = -16; i < 48; i++) { g.beginPath(); g.moveTo(i * 32, 0); g.lineTo(i * 32 + 256, 512); g.moveTo(i * 32, 0); g.lineTo(i * 32 - 256, 512); g.stroke(); }
    T.dome = tex(cv, true, 1);
  }
  const leafCard = (draw, w = 256) => { const cv = document.createElement('canvas'); cv.width = cv.height = w; draw(cv.getContext('2d'), w); const t = tex(cv, true, 1); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t; };
  T.leaf = leafCard((g, w) => { const r = rng(71); for (let i = 0; i < 170; i++) { const a = r() * 6.28, d = Math.sqrt(r()) * w * .4, x = w / 2 + Math.cos(a) * d, y = w / 2 + Math.sin(a) * d, l = w * (.045 + r() * .05), v = .55 + r() * .6; g.save(); g.translate(x, y); g.rotate(r() * 6.28); g.fillStyle = `rgb(${88 * v | 0},${122 * v | 0},${46 * v | 0})`; g.beginPath(); g.ellipse(0, 0, l, l * .42, 0, 0, 7); g.fill(); g.strokeStyle = `rgba(200,220,140,.25)`; g.beginPath(); g.moveTo(-l, 0); g.lineTo(l, 0); g.stroke(); g.restore(); } });
  T.frond = leafCard((g, w) => { const r = rng(72); g.lineCap = 'round'; for (let i = 0; i < 34; i++) { const x = i / 34 * w, L = w * .47 * Math.sin(Math.PI * Math.min(1, .16 + i / 34 * .86)), v = .6 + r() * .5; g.strokeStyle = `rgb(${96 * v | 0},${128 * v | 0},${50 * v | 0})`; g.lineWidth = w * .014; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(x, w / 2); g.quadraticCurveTo(x + w * .06, w / 2 + s * L * .6, x + w * .11, w / 2 + s * L); g.stroke(); } } g.strokeStyle = '#8b8a4e'; g.lineWidth = w * .022; g.beginPath(); g.moveTo(0, w / 2); g.lineTo(w, w / 2); g.stroke(); });
  { // asap & percikan
    const n = fbm(128, 4, 5, 81, .6); T.smoke = make(128, (x, y, p) => { const d = Math.hypot(x - 64, y - 64) / 64, a = clamp((1 - d) * 1.6 - (1 - n[y * 128 + x]) * .95, 0, 1); const v = 150 + n[y * 128 + x] * 105; p[0] = p[1] = p[2] = v; p[3] = a * 255; }, {});
    T.spark = make(64, (x, y, p) => { const d = Math.hypot(x - 32, y - 32) / 32, a = clamp(1 - d, 0, 1); p[0] = p[1] = p[2] = 255; p[3] = a * a * 255; }, {});
    T.fire = make(128, (x, y, p) => { const d = Math.hypot(x - 64, (y - 64)) / 64, a = clamp((1 - d) * 1.9 - (1 - n[y * 128 + x]) * 1.1, 0, 1); p[0] = 255; p[1] = 255; p[2] = 255; p[3] = a * 255; }, {});
  }
  T.noise = make(256, (() => { const n = fbm(256, 4, 6, 91), m = fbm(256, 8, 5, 92); return (x, y, p) => { p[0] = n[y * 256 + x] * 255; p[1] = m[y * 256 + x] * 255; p[2] = 0; }; })(), { srgb: false });
  return T;
}
export function signTexture(text, bg, fg, w = 1024, h = 128, sub) {
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const g = cv.getContext('2d'); g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = fg; g.globalAlpha = .5; g.lineWidth = 4; g.strokeRect(8, 8, w - 16, h - 16); g.globalAlpha = 1; g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
  let s = sub ? h * .42 : h * .56; do { g.font = `800 ${s}px "Avenir Next Condensed","Arial Narrow",Arial,sans-serif`; s *= .95; } while (g.measureText(text).width > w * .92); g.fillText(text, w / 2, sub ? h * .38 : h * .53); if (sub) { g.font = `600 ${h * .2}px Arial,sans-serif`; g.fillText(sub, w / 2, h * .75); }
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

// ---- tekstur foto (CC0) menimpa versi prosedural bila berkasnya ada ----
export const skrip = src => new Promise(ok => { const s = document.createElement('script'); s.src = src; s.onload = () => ok(1); s.onerror = () => ok(0); document.head.appendChild(s); });
export async function tekturFoto(T, lite) {
  T.usang = 1; const F = window.TEKSTUR; if (!F) return T; const ld = (k, srgb, rep) => new Promise(ok => { const i = new Image(); i.onload = () => { let c = i; if (lite) { c = document.createElement('canvas'); c.width = c.height = Math.min(512, i.width / 2); c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); } const t = new THREE.Texture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1 / rep, 1 / rep); t.anisotropy = lite ? 4 : 12; if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; ok(t); }; i.onerror = () => ok(null); i.src = 'data:image/webp;base64,' + F[k]; });
  await Promise.all([['grass', 'rumput', 6], ['tanah', 'tanah', 3.2], ['kayu', 'kayu', 1.8], ['bark', 'kulitkayu', 1.4], ['asphalt', 'aspal', 4], ['wall', 'plester', 3], ['roof', 'genteng', 2.4], ['paving', 'paving', 2], ['conc', 'beton', 3], ['bata', 'bata', 2]].map(async ([k, f, rep]) => { if (!F[f]) return; const [a, n] = await Promise.all([ld(f, 1, rep), ld(f + 'N', 0, rep)]); if (a) T[k] = a; if (n) T[k + 'N'] = n; })); return T;
}
