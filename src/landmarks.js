import * as THREE from 'three';
import { rng, ccw, offsetPoly, safeInset, area, centroid, rectPoly } from './util.js';
import { signTexture } from './textures.js';
import { Batch } from './batch.js';

// Gedung bertingkat dari denah asli: jendela, kusen, balok lantai, pilaster, AC, atap genteng, teras.
export function facade(b, poly, o, R) {
  const lite = b.lite;
  const p = ccw(poly), fh = o.fh || 3.7, base = .55, H = base + o.f * fh, bl = o.burn || 0;
  b.poly('conc', offsetPoly(p, 1.4), .16, 0xb9b4a8);
  p.forEach((a, i) => {
    const c = p[(i + 1) % p.length], dx = c[0] - a[0], dz = c[1] - a[1], L = Math.hypot(dx, dz); if (L < .3) return; const ux = dx / L, uz = dz / L, nx = uz, nz = -ux, ry = Math.atan2(-uz, ux); const at = (s, out) => [a[0] + ux * s + nx * out, a[1] + uz * s + nz * out];
    b.quad('wall', [a[0], 0, a[1]], [c[0], 0, c[1]], [c[0], H, c[1]], [a[0], H, a[1]], [nx, 0, nz], o.c);
    const [mx, mz] = at(L / 2, .06); b.box('conc', mx, 0, mz, L + .3, base, .3, 0x6e6a64, ry);
    for (let f = 1; f <= o.f; f++) { const [x, z] = at(L / 2, .16); b.box('conc', x, base + f * fh - .38, z, L + .55, .34, .55, o.t, ry); if (f < o.f && L > 5 && R() < .75) b.box('wall', ...ins(at(L / 2, .12), base + f * fh), L * .96, .75, .22, o.a, ry); }
    if (L < 2.6) return; const n = Math.max(1, Math.floor(L / 3.5)), w = L / n;
    for (let k = 0; k <= n; k++) { const [x, z] = at(Math.min(Math.max(k * w, .2), L - .2), .14); b.box('wall', x, base, z, .42, H - base - .3, .42, o.t, ry); }
    for (let f = 0; f < o.f; f++) for (let k = 0; k < n; k++) {
      if (o.door && f === 0) { const [q, r] = at((k + .5) * w, 0); if (Math.hypot(q - o.door[0], r - o.door[1]) < 5) { const [x, z] = at((k + .5) * w, .1); b.box('glass', x, base, z, w - .8, 2.9, .12, 0x20303a, ry); for (const t of [-.5, 0, .5]) { const [e, g] = at((k + .5) * w + t * (w - .8), .2); b.box('flat', e, base, g, .09, 2.9, .08, 0xb8bcc0, ry); } continue; } }
      const y = base + f * fh + .95 + (f ? .1 : 0), wh = fh - 1.95, ww = w - 1.15, [x, z] = at((k + .5) * w, .05), br = R();
      const lit = br < .1 + bl * .4; b.box(lit ? 'lit' : 'glass', x, y, z, ww, wh, .1, lit ? (R() < .5 ? 0xff7a28 : 0xffc070) : br > .84 ? 0x050505 : [0x1d2b33, 0x24353c, 0x18242c][R() * 3 | 0], ry);
      const [x2, z2] = at((k + .5) * w, .13); b.box('flat', x2, y - .12, z2, ww + .24, .12, .36, o.t, ry); if (lite) continue; b.box('flat', x2, y + wh, z2, ww + .2, .1, .24, o.t, ry); b.box('flat', x2, y, z2, .07, wh, .1, 0xd8dadc, ry); b.box('flat', x2, y + wh * .68, z2, ww, .06, .1, 0xd8dadc, ry);
      if (br > .6 && br < .7) { const [q, r] = at((k + .5) * w + ww * .2, .5); b.box('flat', q, y - .78, r, .85, .56, .34, 0xe2e2dc, ry); b.box('flat', ...ins(at((k + .5) * w + ww * .2 - .12, .69), y - .72), .44, .44, .03, 0x3a3d40, ry); }
      if (!o.clean && (lit || br > .93)) b.box('wall', ...ins(at((k + .5) * w, .1), y + wh), ww * .9, fh * .32, .06, 0x1b1714, ry); // jelaga
    }
  });
  roof(b, p, H, o, R);
  if (o.door) porch(b, p, o, H);
  return H;
}
const ins = ([x, z], y) => [x, y, z];
function roof(b, p, H, o, R) {
  if (o.roof === 'flat') {
    b.poly('conc', p, H - .05, 0x8e8a82); const q = offsetPoly(p, .3); q.forEach((a, i) => { const c = q[(i + 1) % q.length], L = Math.hypot(c[0] - a[0], c[1] - a[1]); b.box('wall', (a[0] + c[0]) / 2, H - .1, (a[1] + c[1]) / 2, L + .3, 1.2, .3, o.a, Math.atan2(-(c[1] - a[1]), c[0] - a[0])); });
    const [cx, cz] = centroid(p); for (let i = 0; i < 4; i++) { const x = cx + (R() - .5) * 14, z = cz + (R() - .5) * 8; b.box('flat', x, H, z, 1.6, 1.2, 1.2, 0xb8bab8); b.cyl('flat', x + 3, H, z, .8, .8, 1.7, 0xe07a2a, 12); }
    return;
  }
  const eave = offsetPoly(p, 1.5), lvl = o.roof === 'tajug' ? [[4.2, 3.2], [4.5, 4], [3, 4.6]] : [[7, 4.2]]; let ring = eave, y = H - .15;
  b.poly('wall', eave, y - .02, 0xd8d0c0, -1); eave.forEach((a, i) => { const c = eave[(i + 1) % eave.length], L = Math.hypot(c[0] - a[0], c[1] - a[1]); if (L > .3) b.box('flat', (a[0] + c[0]) / 2, y - .18, (a[1] + c[1]) / 2, L + .1, .34, .12, 0xf0ece0, Math.atan2(-(c[1] - a[1]), c[0] - a[0])); });
  for (const [wd, up] of lvl) { const [q, d] = safeInset(ring, wd), h = up * d / wd; if (d < .8) break; ring.forEach((a, i) => { const j = (i + 1) % ring.length, c = ring[j], A = q[i], C = q[j]; const L = Math.hypot(c[0] - a[0], c[1] - a[1]); if (L < .05) return; const nx = (c[1] - a[1]) / L, nz = -(c[0] - a[0]) / L, s = Math.hypot(h, d), pr = P => (P[0] - a[0]) * (c[0] - a[0]) / L + (P[1] - a[1]) * (c[1] - a[1]) / L; b.quad('roof', [a[0], y, a[1]], [c[0], y, c[1]], [C[0], y + h, C[1]], [A[0], y + h, A[1]], [nx, 1, nz], o.r, [[0, 0], [L, 0], [pr(C), s], [pr(A), s]]);
      const hx = A[0] - a[0], hz = A[1] - a[1], hl = Math.hypot(hx, hz, h); b.box('roof', (a[0] + A[0]) / 2, y + h / 2 - .02, (a[1] + A[1]) / 2, hl, .22, .34, o.r, Math.atan2(-hz, hx), 0, Math.asin(h / hl)); });
    y += h; ring = q; if (o.roof === 'tajug') { b.poly('roof', offsetPoly(q, .1), y, o.r); } }
  b.poly('roof', ring, y, o.r);
  if (o.roof === 'tajug') { const [cx, cz] = centroid(ring); b.cyl('flat', cx, y, cz, .5, .1, 3, 0xd8b050, 8); }
}
function porch(b, p, o, H) {
  let best = null; p.forEach((a, i) => { const c = p[(i + 1) % p.length], L = Math.hypot(c[0] - a[0], c[1] - a[1]); if (L < 5) return; const ux = (c[0] - a[0]) / L, uz = (c[1] - a[1]) / L; let s = (o.door[0] - a[0]) * ux + (o.door[1] - a[1]) * uz; s = Math.min(Math.max(s, 4), L - 4); const x = a[0] + ux * s, z = a[1] + uz * s, d = Math.hypot(x - o.door[0], z - o.door[1]); if (!best || d < best.d) best = { d, x, z, ux, uz, L }; }); if (!best) return;
  const { x, z, ux, uz } = best, nx = uz, nz = -ux, ry = Math.atan2(-uz, ux), W = Math.min(13, best.L - .6), D = 5, q = (s, t) => [x + ux * s + nx * t, z + uz * s + nz * t];
  const put = (m, s, y, t, w, h, d, c) => { const [X, Z] = q(s, t); b.box(m, X, y, Z, w, h, d, c, ry); };
  put('conc', 0, 0, D / 2, W, .5, D, 0xb8b2a6); put('conc', 0, 0, D + .3, W, .33, .6, 0xa8a298); put('conc', 0, 0, D + .8, W, .16, .6, 0x989288);
  for (const s of [-W / 2 + .6, -W / 6, W / 6, W / 2 - .6]) { put('wall', s, .5, D - .6, .6, 3.6, .6, o.t); put('conc', s, .5, D - .6, .85, .4, .85, 0x55504a); }
  put('wall', 0, 4.1, D / 2 + .1, W + 1, .9, D + 1, o.a); put('conc', 0, 5, D / 2 + .1, W + 1.4, .18, D + 1.4, o.t);
  o.signAt = [...q(0, D + .63), ry, W + .6]; o.porch = [q(-W / 2, 0), q(W / 2, 0), q(W / 2, D), q(-W / 2, D)];
}
export function sign(parent, x, y, z, ry, w, h, text, bg = '#1d3b2a', fg = '#ffe9a8', sub) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: signTexture(text, bg, fg, 1024, Math.max(64, Math.round(1024 * h / w)), sub), roughness: .6, emissive: 0xffffff, emissiveIntensity: .12 })); m.material.emissiveMap = m.material.map; m.position.set(x, y, z); m.rotation.y = ry; parent.add(m); return m; }

// ---------- MASJID AGUNG AL AMJAD ----------
export function buildMosque(scene, mats, T, world) {
  const b = new Batch(0), cx = 139.5, cz = 906.5, ry = -Math.atan2(26, 52); b.setAt(cx, 0, cz, ry);
  const cream = 0xf3eee2, trim = 0xfffdf5, tile = 0x7fc0a4, stone = 0xcfc6b4, brown = 0xb98f68; const W = 58, D = 46;
  // pelataran bertingkat
  b.box('conc', 0, 0, 0, W + 9, .35, D + 9, stone); b.box('conc', 0, .35, 0, W + 7.6, .35, D + 7.6, 0xd8d0c0); b.box('conc', 0, .7, 0, W + 6.2, .35, D + 6.2, stone); b.box('conc', 0, 1.05, 0, W + 4.8, .4, D + 4.8, 0xe2dacb); b.box('wall', 0, .3, 0, W + 6, .5, D + 6, tile);
  const Y = 1.45, h = 9.2;
  b.box('wall', 0, Y, 0, W - 11, h, D - 11, cream);
  const side = (len, off, r) => { const c = Math.cos(r), s = Math.sin(r), pt = (a, t) => [a * c + t * s, -a * s + t * c]; const n = Math.round(len / 5.2), w = len / n;
    for (let i = 0; i <= n; i++) { const a = -len / 2 + i * w, [x, z] = pt(a, off); b.box('wall', x, Y, z, 1, h, 1, trim, r); b.box('conc', x, Y, z, 1.45, .7, 1.45, stone, r); b.box('wall', x, Y + h - 1, z, 1.5, .35, 1.5, cream, r); const [x3, z3] = pt(a, off - 5.1); b.box('wall', x3, Y, z3, .8, h, .5, trim, r); }
    for (let i = 0; i < n; i++) { const a = -len / 2 + (i + .5) * w, mid = Math.abs(i - (n - 1) / 2) < 1.6, [x, z] = pt(a, off); b.box('wall', x, Y + h - .9, z, w - .9, .9, .5, cream, r);
      const q = (y0, y1, a0, a1) => { const A = pt(a0, off + .05), B = pt(a1, off + .05); b.quad('lattice', [A[0], y0, A[1]], [B[0], y0, B[1]], [B[0], y1, B[1]], [A[0], y1, A[1]], [s, 0, c], 0xffffff); };
      q(Y + (mid ? 5.4 : 3.4), Y + h - .9, a - w / 2 + .5, a + w / 2 - .5); if (!mid) { q(Y + 1.1, Y + 3.4, a - w / 2 + .5, a - w / 2 + 1.4); q(Y + 1.1, Y + 3.4, a + w / 2 - 1.4, a + w / 2 - .5); const [e, f] = pt(a, off); b.box('wall', e, Y + 1, f, w - 1, .14, .3, trim, r); for (let k = -2; k <= 2; k++) { const [g, l] = pt(a + k * .62, off); b.box('wall', g, Y, l, .13, 1, .13, trim, r); } }
      const [x2, z2] = pt(a, off - 5.45); b.box('glass', x2, Y + .1, z2, w - 1.7, 4.2, .2, 0x20323a, r); b.box('lit', ...(() => { const [e, f] = pt(a, off - 5.4); return [e, Y + 5, f]; })(), w - 2.2, 2.4, .12, 0xffb45a, r); b.quad('lattice', ...(() => { const A = pt(a - w / 2 + 1.1, off - 5.25), B = pt(a + w / 2 - 1.1, off - 5.25); return [[A[0], Y + 5, A[1]], [B[0], Y + 5, B[1]], [B[0], Y + 7.4, B[1]], [A[0], Y + 7.4, A[1]]]; })(), [s, 0, c], 0xffffff);
    } };
  side(W - 1, D / 2 - .5, 0); side(W - 1, D / 2 - .5, Math.PI); side(D - 1, W / 2 - .5, Math.PI / 2); side(D - 1, W / 2 - .5, -Math.PI / 2);
  // atap melebar khas + bibir
  const y2 = Y + h, r0 = [[-W / 2, -D / 2], [W / 2, -D / 2], [W / 2, D / 2], [-W / 2, D / 2]], r1 = r0.map(([x, z]) => [x + Math.sign(x) * 4.2, z + Math.sign(z) * 4.2]);
  r0.forEach((a, i) => { const c = r0[(i + 1) % 4], A = r1[i], C = r1[(i + 1) % 4]; const nx = Math.sign(a[0] + c[0]) * (a[0] === c[0] ? 1 : 0), nz = Math.sign(a[1] + c[1]) * (a[1] === c[1] ? 1 : 0); b.quad('conc', [a[0], y2, a[1]], [c[0], y2, c[1]], [C[0], y2 + 2.6, C[1]], [A[0], y2 + 2.6, A[1]], [nx, -.8, nz], brown); b.box('wall', (A[0] + C[0]) / 2, y2 + 2.5, (A[1] + C[1]) / 2, nx ? .5 : W + 8.9, .7, nx ? D + 8.9 : .5, trim); });
  b.box('conc', 0, y2 + 2.3, 0, W + 8.2, .3, D + 8.2, 0xb9b3a6);
  for (let i = 0; i < 30; i++) for (const s of [-1, 1]) b.box('wall', -W / 2 - 3.5 + i * (W + 7) / 29, y2 + 3.2, s * (D / 2 + 4.2), 1, .7, .3, trim); for (let i = 0; i < 24; i++) for (const s of [-1, 1]) b.box('wall', s * (W / 2 + 4.2), y2 + 3.2, -D / 2 - 3.5 + i * (D + 7) / 23, .3, .7, 1, trim);
  const y3 = y2 + 2.6; b.box('wall', 0, y3, 0, 36, 4.6, 32, cream); b.box('wall', 0, y3 + 4.6, 0, 37.4, .5, 33.4, trim);
  for (let i = 0; i < 11; i++) for (const s of [-1, 1]) { b.box('lit', -15 + i * 3, y3 + 1, s * 16.02, 1.7, 2.6, .1, 0xffb45a); b.box('wall', -16.5 + i * 3, y3, s * 16.1, .4, 4.6, .4, trim); } for (let i = 0; i < 9; i++) for (const s of [-1, 1]) { b.box('lit', s * 18.02, y3 + 1, -12 + i * 3, .1, 2.6, 1.7, 0xffb45a); }
  b.cyl('wall', 0, y3 + 5, 0, 14.6, 14.2, 1.9, trim, 48); for (let i = 0; i < 32; i++) { const a = i / 32 * 6.283; b.box('glass', Math.cos(a) * 14.35, y3 + 5.35, Math.sin(a) * 14.35, .2, 1.1, 1.3, 0x1d4a66, -a); }
  const dome = new THREE.Mesh(new THREE.SphereGeometry(14, 64, 32, 0, 6.2832, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ map: T.dome, roughness: .28, metalness: .25, envMapIntensity: 1.3 })); T.dome.repeat.set(2, 1); dome.scale.y = .74; dome.position.set(cx, y3 + 6.9, cz); dome.castShadow = true; scene.add(dome);
  const yt = y3 + 6.9 + 10.3; b.cyl('flat', 0, yt - .3, 0, .9, .5, 1, 0xe8d9a0, 16); b.ball('gold', 0, yt + 1.5, 0, .75, 0xf0c860); b.cyl('gold', 0, yt + 2, 0, .16, .05, 6, 0xf0c860, 8); b.ball('gold', 0, yt + 3.6, 0, .42, 0xf0c860); b.geom('gold', new THREE.TorusGeometry(.55, .1, 6, 20, 4.7), 0xf0c860, 0, yt + 8.3, 0, 0, 0, -.8);
  b.build(mats, scene);
  // menara
  const mx = 167, mz = 936, m = new Batch(0); m.setAt(mx, 0, mz, ry); let y = 0; m.box('conc', 0, 0, 0, 8, 1.4, 8, stone); y = 1.4;
  const seg = (r1, r2, hh, col, mat = 'wall') => { m.cyl(mat, 0, y, 0, r1, r2, hh, col, 8); y += hh; }; const balcony = r => { m.cyl('wall', 0, y, 0, r * .62, r, 1.1, trim, 8); y += 1.1; m.cyl('conc', 0, y, 0, r + .15, r + .15, .22, stone, 8); for (let i = 0; i < 24; i++) { const a = i / 24 * 6.283; m.box('wall', Math.cos(a) * r * .95, y + .2, Math.sin(a) * r * .95, .12, 1, .12, trim); } m.cyl('wall', 0, y + 1.15, 0, r, r, .14, trim, 8); };
  seg(3.6, 3.1, 12, cream); balcony(4.3); seg(2.9, 2.6, 14, cream); balcony(3.8); seg(2.4, 2.1, 11, cream); balcony(3.3); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283 + .39; m.box('wall', Math.cos(a) * 1.8, y, Math.sin(a) * 1.8, .45, 5, .45, trim, -a); } m.cyl('lit', 0, y, 0, 1.1, 1.1, 5, 0xffc070, 8); y += 5; m.cyl('wall', 0, y, 0, 2.4, 2.9, .9, trim, 8); y += .9; m.geom('blue', new THREE.SphereGeometry(2.3, 20, 10, 0, 6.3, 0, 1.571), 0x2a78b0, 0, y, 0, 0, 0, 0, 1, 1.35, 1); y += 3; m.cyl('gold', 0, y, 0, .14, .04, 5, 0xf0c860, 6); m.ball('gold', 0, y + 1, 0, .4, 0xf0c860);
  for (let yy = 5; yy < 40; yy += 4) for (let i = 0; i < 4; i++) { const a = i * 1.571 + .39; m.box('glass', Math.cos(a) * (3.35 - yy * .025), yy, Math.sin(a) * (3.35 - yy * .025), .5, 1.6, .5, 0x18242c, -a); }
  m.build(mats, scene); world.addPoly(rectPoly(mx, mz, 8, 8, ry), 40); world.addPoly(rectPoly(cx, cz, W + 9, D + 9, ry), .35, 'step'); world.addPoly(rectPoly(cx, cz, W + 7.6, D + 7.6, ry), .7, 'step'); world.addPoly(rectPoly(cx, cz, W + 6.2, D + 6.2, ry), 1.05, 'step'); world.addPoly(rectPoly(cx, cz, W + 4.8, D + 4.8, ry), 1.45, 'step');
  world.addPoly(rectPoly(cx, cz, W - 11, D - 11, ry), 11); { const c = Math.cos(ry), s = Math.sin(ry); const col = (a, t) => world.addPoly(rectPoly(cx + a * c + t * s, cz - a * s + t * c, 1.1, 1.1, ry), 10); for (let i = 0; i <= 11; i++) for (const t of [-22.5, 22.5]) col(-28.5 + i * 57 / 11, t); for (let i = 1; i < 9; i++) for (const a of [-28.5, 28.5]) col(a, -22.5 + i * 5); }
  // payung raksasa pelataran
  const u = new Batch(0); for (const [x, z] of [[98, 850], [116, 851], [134, 851], [152, 850]]) { u.setAt(x, 0, z, .2); u.box('conc', 0, 0, 0, 1.5, .9, 1.5, tile); u.cyl('flat', 0, .9, 0, .28, .16, 6.2, 0xe8e0d0, 10); const N = 8; for (let i = 0; i < N; i++) { const a = i / N * 6.283 + .39, c = (i + 1) / N * 6.283 + .39, r = 7; const A = [Math.cos(a) * r, 8.1, Math.sin(a) * r], C = [Math.cos(c) * r, 8.1, Math.sin(c) * r], M = [Math.cos((a + c) / 2) * r * .86, 7.7, Math.sin((a + c) / 2) * r * .86]; u.tri('cloth', [0, 6.1, 0], A, M, [0, -1, 0], 0xe8cfa0); u.tri('cloth', [0, 6.1, 0], M, C, [0, -1, 0], 0xdcc090); u.tri('cloth', [0, 6.12, 0], A, M, [0, 1, 0], 0xe8cfa0); u.tri('cloth', [0, 6.12, 0], M, C, [0, 1, 0], 0xdcc090); u.box('flat', A[0] / 2, 6.95, A[2] / 2, r, .07, .07, 0x8a5a3a, -a, 0, .28); } world.addPoly(rectPoly(x, z, 1.4, 1.4, .2), 7); } u.build(mats, scene);
}
export function buildLandmarks(scene, mats, T, world, list) {
  const groups = [];
  for (const o of list) {
    const R = rng(o.id.length * 97 + o.id.charCodeAt(0) * 13 + o.id.charCodeAt(1)), g = new THREE.Group(), [cx, cz] = centroid(o.p); const b = new Batch(0); b.lite = world.q.lite; g.dynamicChildren = false;
    const H = facade(b, o.p, o, R); const inner = new THREE.Group(); inner.position.set(-cx, 0, -cz); inner.dynamicChildren = false; g.position.set(cx, 0, cz); g.add(inner);
    if (o.mini) { b.setAt(cx, 0, cz); b.geom('blue', new THREE.SphereGeometry(4, 28, 12, 0, 6.3, 0, 1.571), 0x3f9a7a, 0, H + 3.2, 0, 0, 0, 0, 1, 1.1, 1); b.cyl('gold', 0, H + 7.4, 0, .15, .05, 2.4, 0xf0c860, 6); b.cyl('wall', 9, 0, 8, 1.1, .9, 16, 0xf2f2ea, 10); b.geom('blue', new THREE.SphereGeometry(1.4, 16, 8, 0, 6.3, 0, 1.571), 0x3f9a7a, 9, 16, 8); }
    if (o.col) { b.setAt(0, 0, 0); for (let i = 0; i < 7; i++) { const x = 24.6, z = 703 + i * 4.1; b.cyl('wall', x, .4, z, .5, .42, 8.6, 0xffffff, 14); } }
    b.build(mats, inner); if (o.n && o.signAt) { const [x, z, ry, w] = o.signAt; sign(inner, x, 4.55, z, ry + Math.PI, w, .85, o.n, '#' + new THREE.Color(o.a).multiplyScalar(.45).getHexString(), '#fff4d0'); }
    scene.add(g); const col = world.addPoly(o.p, H, 'building'); if (o.porch) world.addPoly(o.porch, .5, 'step'); groups.push({ o, g, H, cx, cz, p: ccw(o.p), col, area: Math.abs(area(o.p)), down: 0 });
  }
  return groups;
}
