import * as THREE from 'three';
import { Batch } from './batch.js';
import { mobil, ukuran, motor } from './kendaraan.js';
const G = {};
const ext = (key, pts, depth, bevel = .07) => G[key] ||= (() => { const s = new THREE.Shape(pts.map(p => new THREE.Vector2(...p))); const g = new THREE.ExtrudeGeometry(s, { depth: depth - bevel * 2, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 3, curveSegments: 6 }); g.translate(0, 0, -(depth - bevel * 2) / 2); return g; })();
const wheelG = (r, w) => G['w' + r + w] ||= (() => { const p = [[.3, -.5], [.86, -.5], [.97, -.38], [1, -.2], [1, .2], [.97, .38], [.86, .5], [.3, .5]].map(([a, h]) => new THREE.Vector2(a * r, h * w)); const g = new THREE.LatheGeometry(p, 20); g.rotateX(Math.PI / 2); return g; })();
function wheel(b, x, y, z, r, w) { b.geom('flat', wheelG(r, w), 0x141414, x, y, z); b.geom('flat', G['h' + r] ||= new THREE.CylinderGeometry(r * .62, r * .62, w * .8, 18), 0x9aa0a4, x, y, z, Math.PI / 2); for (let i = 0; i < 5; i++) b.box('flat', x + Math.cos(i * 1.257) * r * .3, y + Math.sin(i * 1.257) * r * .3 - .03, z, r * .5, .07, w * 1.02, 0x4a4e52, 0, 0, i * 1.257); }

const TYPES = {
  mpv: { L: 4.2, W: 1.72, body: [[-2.05, .32], [2.0, .3], [2.1, .55], [2.05, .82], [1.35, .98], [-2.02, 1.02], [-2.1, .7]], cab: [[1.35, .95], [.62, 1.62], [-1.75, 1.68], [-2.0, 1.0]], wb: 1.3, r: .32, win: [[-1.85, -1.05], [-.98, -.12], [-.05, .72]], top: 1.7 },
  sedan: { L: 4.5, W: 1.76, body: [[-2.2, .32], [2.15, .3], [2.25, .55], [2.15, .76], [1.1, .92], [-1.6, .95], [-2.2, .92]], cab: [[1.15, .9], [.42, 1.4], [-.95, 1.42], [-1.7, .93]], wb: 1.38, r: .32, win: [[-1.2, -.5], [-.42, .55]], top: 1.43 },
  angkot: { L: 3.9, W: 1.62, body: [[-1.9, .32], [1.88, .3], [1.95, .6], [1.86, .98], [-1.92, 1.02], [-1.95, .6]], cab: [[1.86, .96], [1.35, 1.8], [-1.88, 1.86], [-1.93, 1.0]], wb: 1.2, r: .29, win: [[-1.75, -.75], [-.68, .3], [.36, 1.2]], top: 1.88 },
  pickup: { L: 4.6, W: 1.75, body: [[-2.25, .4], [2.2, .36], [2.3, .65], [2.2, .95], [1.4, 1.05], [-2.25, 1.05]], cab: [[1.4, 1.0], [.85, 1.66], [-.2, 1.7], [-.35, 1.0]], wb: 1.45, r: .36, win: [[-.15, .85]], top: 1.72, bed: 1 },
  truck: { L: 6.6, W: 2.2, body: [[-3.2, .55], [3.2, .5], [3.3, .8], [3.25, 1.2], [1.5, 1.2], [1.5, .8], [-3.2, .8]], cab: [[3.25, 1.15], [3.0, 2.35], [1.7, 2.4], [1.6, 1.15]], wb: 2.1, r: .46, win: [[1.9, 2.95]], top: 2.42, box: 1 },
};
export function car(b, type, col, o = {}) {
  if (ukuran(type)) return mobil(b, type, col, o);
  const t = TYPES[type], burnt = o.burnt, C = burnt ? 0x1c1714 : col, m = burnt ? 'conc' : 'paint', W = t.W;
  b.geom(m, ext(type + 'b', t.body, W), C); b.geom(m, ext(type + 'c', t.cab, W - .24, .1), C);
  const gl = burnt ? 0x050505 : 0x10181d, yb = t.cab[0][1] + .08, yt = t.top - .16;
  for (const [a, c] of t.win) for (const s of [-1, 1]) { const z = s * (W / 2 - .1), front = c === t.win[t.win.length - 1][1]; b.quad(burnt ? 'flat' : 'glass', [a, yb, z], [c + (front ? .22 : 0), yb, z], [c - (front ? .12 : 0), yt, z], [a, yt, z], [0, 0, s], gl); }
  const [f0, f1] = t.cab, r1 = t.cab[2], r0 = t.cab[3]; const zz = W / 2 - .24, wq = (A, B, h) => { const L = (k, e) => [A[0] + (B[0] - A[0]) * k + h * .115 * e, A[1] + (B[1] - A[1]) * k + .05]; const p = L(.12, 1), q = L(.9, 1); b.quad(burnt ? 'flat' : 'glass', [p[0], p[1], -zz], [p[0], p[1], zz], [q[0], q[1], zz * .93], [q[0], q[1], -zz * .93], [h, .6, 0], gl); }; wq(f0, f1, 1); if (!t.box) wq(r0, r1, -1);
  for (const x of [-t.wb, t.wb]) for (const s of [-1, 1]) { b.geom('flat', G['a' + t.r] ||= new THREE.CylinderGeometry(t.r * 1.22, t.r * 1.22, .08, 20), 0x090909, x, t.r + .04, s * (W / 2 - .015), Math.PI / 2); if (!(burnt && s > 0)) wheel(b, x, t.r, s * (W / 2 - .1), t.r, .22); }
  const fx = t.body[2][0] + .02, bx = t.body[t.body.length - 1][0] - .05, ly = t.body[2][1] + .08;
  b.box('flat', fx, .3, 0, .16, .24, W - .05, burnt ? C : 0x24272a); b.box('flat', bx, .32, 0, .16, .24, W - .05, burnt ? C : 0x24272a); b.box('flat', fx + .02, ly - .02, 0, .08, .16, W * .45, 0x101214); b.box('flat', fx + .1, .4, 0, .02, .11, .42, 0xf2f2f2); b.box('flat', bx - .09, .55, 0, .02, .11, .42, 0xf2f2f2);
  for (const s of [-1, 1]) { b.box(o.lights && !burnt ? 'lit' : 'flat', fx - .02, ly, s * (W / 2 - .26), .12, .16, .34, burnt ? 0x222222 : 0xfff0d0); b.box(o.lights && !burnt ? 'red' : 'flat', bx + .02, ly + .1, s * (W / 2 - .17), .1, .28, .2, burnt ? 0x222222 : 0xb01818); b.box('flat', t.cab[0][0] - .45, yb + .04, s * (W / 2 + .1), .12, .15, .2, C); for (const [a] of t.win) b.box('flat', a + .2, yb - .16, s * (W / 2 + .01), .16, .035, .03, 0x222222); for (const [a, c] of t.win) b.box('flat', c + .03, t.body[1][1] + .08, s * (W / 2), .015, yb - .45, .012, 0x111111); }
  if (type === 'angkot') { b.box('flat', -.2, t.top - .02, 0, 1.1, .2, .5, 0xffffff); b.box('flat', 0, .74, W / 2 + .004, 3.4, .12, .01, 0xffe04a); b.box('flat', 0, .74, -W / 2 - .004, 3.4, .12, .01, 0xffe04a); }
  if (t.bed) { for (const s of [-1, 1]) b.box(m, -1.3, 1.02, s * (W / 2 - .05), 1.9, .35, .07, C); b.box(m, -2.23, 1.02, 0, .07, .35, W, C); b.box('flat', -1.3, 1.02, 0, 1.8, .03, W - .1, 0x222222); if (!burnt) for (let i = 0; i < 5; i++) b.box('wall', -1.9 + i * .33, 1.05, (i % 2 - .5) * .7, .5, .42, .6, 0xb08a5a, i); }
  if (t.box) { b.box('wall', -.9, .82, 0, 4.7, .12, 2.3, 0x4a3a2a); for (const s of [-1, 1]) for (let i = 0; i < 3; i++) b.box('wall', -.9, 1.0 + i * .42, s * 1.12, 4.7, .34, .06, burnt ? 0x1c1714 : 0x3f7a4a); b.box('wall', 1.4, .94, 0, .06, 1.3, 2.3, 0x3f7a4a); }
}
export const carSize = t => ukuran(t) || [TYPES[t].L, TYPES[t].W, TYPES[t].top];

let nMotor = 0; export function scooter(b, col, i = nMotor++) { motor(b, col, i); }

// ---------- MANUSIA ----------
export function person(mats, o) {
  const root = new THREE.Group(), J = {}; const skin = o.skin || 0xa8714c, top = o.top, pants = o.pants || 0x2c3646, shoe = o.shoe || 0x1c1c20, hair = 0x120d0b;
  const node = (name, parent, x, y, z, fn) => { const g = new THREE.Group(); g.position.set(x, y, z); g.dynamicChildren = true; const b = new Batch(0); fn(b); b.build(mats, g); parent.add(g); return J[name] = g; };
  const caps = (r, l) => G[`c${r},${l}`] ||= new THREE.CapsuleGeometry(r, l, 5, 12); const S = (b, x, y, z, r, c, sx = 1, sy = 1, sz = 1, m = 'cloth2') => b.geom(m, G.sph ||= new THREE.SphereGeometry(1, 18, 14), c, x, y, z, 0, 0, 0, r * sx, r * sy, r * sz);
  node('hips', root, 0, .94, 0, b => { S(b, 0, 0, 0, .165, pants, 1, .82, .72); b.geom('cloth2', caps(.13, .06), 0x2a1d14, 0, .1, 0, 0, 0, 0, 1.12, .22, .84); });
  node('chest', J.hips, 0, .1, 0, b => {
    b.geom('cloth2', caps(.155, .3), top, 0, .2, 0, 0, 0, 0, 1.02, 1, .74); S(b, 0, .4, 0, .19, top, 1.02, .52, .66); if (o.jacket) { b.box('cloth2', 0, .02, -.117, .012, .42, .012, 0x2a2a2c); b.geom('cloth2', new THREE.TorusGeometry(.085, .035, 8, 16), top, 0, .5, .01, 1.35); b.box('cloth2', 0, .12, 0, .33, .022, .238, 0xe8e4d0); }
    if (o.pack) { b.geom('cloth2', caps(.12, .24), o.pack, 0, .22, .19, 0, 0, 0, 1.1, 1, .7); b.geom('cloth2', caps(.08, .1), 0x20242a, 0, .13, .29, 0, 0, 0, 1.2, .8, .5); for (const s of [-1, 1]) b.geom('cloth2', caps(.024, .34), 0x20242a, s * .1, .27, -.113, .08); b.box('flat', .1, .36, .27, .05, .1, .04, 0xffa020); }
    if (o.skirt) b.geom('cloth2', new THREE.ConeGeometry(.24, .75, 14, 1, true), top, 0, -.28, 0);
    b.geom('skin', caps(.05, .08), skin, 0, .5, 0);
  });
  node('head', J.chest, 0, .56, 0, b => {
    S(b, 0, .115, 0, .108, skin, .88, 1.14, 1, 'skin'); S(b, 0, .05, -.03, .075, skin, .85, .8, .9, 'skin'); S(b, 0, .1, -.112, .018, skin, .8, 1.3, 1, 'skin');
    for (const s of [-1, 1]) { S(b, s * .095, .1, .005, .024, skin, .5, 1.2, .9, 'skin'); S(b, s * .036, .13, -.094, .014, 0xf4f0ea, 1.1, .8, .5, 'skin'); S(b, s * .036, .13, -.101, .0075, 0x140c08, 1, 1, .5, 'skin'); b.box('cloth2', s * .037, .153, -.1, .038, .009, .012, hair); } b.box('skin', 0, .05, -.098, .042, .009, .01, 0x7a3a30);
    if (o.hijab) { S(b, 0, .125, .02, .125, o.hijab, .95, 1.12, .98); b.geom('cloth2', new THREE.TorusGeometry(.088, .032, 10, 20), o.hijab, 0, .1, -.05, 0, 0, 0, .92, 1.15, 1); b.geom('cloth2', new THREE.ConeGeometry(.2, .3, 14, 1, true), o.hijab, 0, -.08, 0, 0, 0, 0, 1, 1, .85); }
    else if (o.helm) { S(b, 0, .14, .01, .145, o.helm, .96, 1, 1.05, 'paint'); b.box('glass', 0, .1, -.12, .2, .1, .03, 0x18242c); }
    else { S(b, 0, .15, .018, .113, hair, .92, 1, 1.0); S(b, 0, .2, -.03, .085, hair, 1, .55, .95); if (o.peci) b.cyl('cloth2', 0, .165, .01, .108, .1, .1, 0x121214, 18); if (o.cap) { S(b, 0, .175, .005, .118, o.cap, .95, .8, 1); b.box('cloth2', 0, .17, -.15, .15, .015, .11, o.cap); } if (o.beret) S(b, .03, .22, 0, .125, o.beret, 1.05, .4, 1); }
  });
  for (const s of [-1, 1]) { const k = s < 0 ? 'L' : 'R';
    node('arm' + k, J.chest, s * .205, .41, 0, b => { S(b, 0, 0, 0, .066, top); b.geom('cloth2', caps(.05, .2), top, 0, -.13, 0); }); node('fore' + k, J['arm' + k], 0, -.28, 0, b => { b.geom(o.short ? 'skin' : 'cloth2', caps(.041, .18), o.short ? skin : top, 0, -.11, 0); S(b, 0, -.27, -.005, .043, skin, .7, 1.25, 1, 'skin'); for (let i = 0; i < 4; i++) b.geom('skin', caps(.009, .045), skin, 0, -.33, -.027 + i * .018); b.geom('skin', caps(.01, .035), skin, -s * .025, -.27, -.035, .5); if (o.watch && s < 0) b.cyl('flat', 0, -.22, 0, .044, .044, .03, 0x111111, 12); });
    node('leg' + k, J.hips, s * .09, -.03, 0, b => { b.geom('cloth2', caps(.079, .29), pants, 0, -.2, 0); if (o.pack) b.box('cloth2', s * .075, -.32, 0, .03, .15, .11, pants); }); node('shin' + k, J['leg' + k], 0, -.43, 0, b => { b.geom('cloth2', caps(.057, .3), pants, 0, -.19, 0, 0, 0, 0, 1, 1, 1.08); S(b, 0, 0, -.012, .062, pants); S(b, 0, -.425, -.045, .062, shoe, .82, .75, 1.95); b.box('cloth2', 0, -.485, -.045, .1, .03, .25, 0xe8e6e0); });
  }
  root.userData = { J, ph: Math.random() * 6, amp: 0 }; root.traverse(m => { if (m.isMesh) { m.castShadow = true; m.matrixAutoUpdate = true; } });
  return root;
}
export function animate(r, dt, speed, o = {}) {
  const u = r.userData, J = u.J; u.ph += dt * (speed > .3 ? 4.2 + speed * 1.15 : 1.6); const run = Math.min(1, speed / 7.5); u.amp += ((speed > .3 ? .42 + run * .55 : 0) - u.amp) * Math.min(1, dt * 10); const a = u.amp, p = u.ph, s = Math.sin(p), c = Math.cos(p), k = Math.min(1, dt * 14); const set = (j, x, y = 0, z = 0) => { j.rotation.x += (x - j.rotation.x) * k; j.rotation.y += (y - j.rotation.y) * k; j.rotation.z += (z - j.rotation.z) * k; };
  if (o.ride) { set(J.chest, -.12); set(J.head, .1); J.hips.position.y = .84; J.hips.position.x = 0; for (const q of ['L', 'R']) { const i = q === 'L' ? -1 : 1; set(J['leg' + q], 1.35, 0, i * .12); set(J['shin' + q], -1.3); set(J['arm' + q], .95, 0, i * .1); set(J['fore' + q], .35); } return; }
  if (o.sit) { J.hips.position.y += (.52 - J.hips.position.y) * k; J.hips.rotation.y = 0; set(J.chest, .02 + Math.sin(p) * .015); set(J.head, Math.sin(p * .31) * .08, Math.sin(p * .23) * .5); for (const q of ['L', 'R']) { const i = q === 'L' ? -1 : 1; set(J['leg' + q], 1.5, 0, i * .14); set(J['shin' + q], -1.45); set(J['arm' + q], .42 + (o.talk && i > 0 ? Math.sin(p * 2.3) * .35 : 0), 0, i * .12); set(J['fore' + q], .75 + (o.talk && i > 0 ? .5 : 0)); } return; }
  if (o.lie) { J.hips.position.y = .94; for (const n of ['chest', 'head', 'legL', 'legR', 'shinL', 'shinR']) set(J[n], 0); set(J.armL, .2, 0, -.35); set(J.armR, 2.3, 0, .5); set(J.foreL, .9); set(J.foreR, 1.2); return; }
  if (o.air) { set(J.chest, -.2); set(J.legL, .9); set(J.shinL, -1.1); set(J.legR, -.25); set(J.shinR, -.7); set(J.armL, -.5, 0, -.6); set(J.armR, .9, 0, .5); set(J.foreL, .6); set(J.foreR, .8); return; }
  const br = Math.sin(p) * .02 * (1 - Math.min(1, a * 3)); J.hips.position.y = .94 + Math.abs(c) * .055 * a - .05 * a * a - (o.crouch ? .3 : 0); J.hips.rotation.y = s * .12 * a;
  if (o.crouch) { set(J.chest, -.65); set(J.head, -.2); for (const q of ['L', 'R']) { set(J['leg' + q], 1.35); set(J['shin' + q], -1.9); set(J['arm' + q], 2.6); set(J['fore' + q], 1.5); } return; }
  set(J.chest, -.08 * a - .2 * run + br, -s * .22 * a); set(J.head, .06 * run - br, s * .12 * a);
  for (const [q, d] of [['L', 1], ['R', -1]]) { const w = s * d, v = c * d; set(J['leg' + q], w * .95 * a + .12 * a); set(J['shin' + q], -Math.max(0, -v * .4 + .45) * 1.7 * a * (v < 0 ? 1.15 : .55) - .04); set(J['arm' + q], o.wave && q === 'R' ? 2.7 + Math.sin(p * 4) * .3 : -w * .95 * a, 0, (q === 'L' ? -1 : 1) * (.09 + .05 * a)); set(J['fore' + q], o.wave && q === 'R' ? .4 : .18 + 1.25 * run); }
}

export function helicopter(mats) {
  const g = new THREE.Group(), b = new Batch(0); g.dynamicChildren = true; const O = 0xf06a1c, Wt = 0xf4f2ec, S = (x, y, z, r, c, sx, sy, sz, m = 'paint') => b.geom(m, new THREE.SphereGeometry(1, 28, 18), c, x, y, z, 0, 0, 0, r * sx, r * sy, r * sz);
  S(.6, 1.75, 0, 1.25, O, 2.1, 1, .92); S(1.6, 1.85, 0, 1.13, 0x121c22, 1.5, .86, .9, 'glass'); b.box('paint', -.9, .75, 0, 2.7, 2.05, 2.1, O); b.box('paint', -.9, 1.35, 0, 2.72, .38, 2.12, Wt); b.box('paint', .2, 2.72, 0, 2.6, .55, 1.05, O); b.geom('paint', new THREE.CylinderGeometry(.22, .62, 5.6, 16), O, -4.8, 2.15, 0, 0, 0, Math.PI / 2 + .05); b.geom('paint', new THREE.CylinderGeometry(.35, .5, .6, 16), Wt, -4.2, 2.13, 0, 0, 0, Math.PI / 2 + .05);
  b.box('paint', -7.5, 2.2, 0, .9, 1.7, .12, O, 0, 0, .35); b.box('paint', -7, 2.2, 0, .6, .08, 2.4, Wt); b.box('glass', -.9, 1.75, 0, 1.5, .8, 2.14, 0x121c22); b.box('flat', -.05, .8, 1.07, .06, 1.95, .04, 0x222222);
  for (const s of [-1, 1]) { b.geom('flat', new THREE.CapsuleGeometry(.07, 4.2, 4, 8), 0x2a2d30, .1, .1, s * 1.25, 0, 0, Math.PI / 2); for (const x of [-1, 1.1]) b.cyl('flat', x, .1, s * 1.08, .05, .05, .8, 0x2a2d30, 6, -s * .4); } b.cyl('flat', 0, 3.2, 0, .14, .12, .55, 0x333639, 10); b.box('red', .9, 3.25, 0, .14, .14, .14, 0xff2020); b.box('lit', 2.6, .8, 0, .2, .16, .3, 0xffffff);
  b.build(mats, g); const rot = new THREE.Group(); rot.dynamicChildren = true; const r = new Batch(0); for (let i = 0; i < 4; i++) { const a = i * 1.571; r.box('flat', Math.cos(a) * 2.9, 0, Math.sin(a) * 2.9, 5.4, .04, .3, 0x1c1e20, -a); } r.cyl('flat', 0, -.1, 0, .25, .2, .25, 0x444444, 10); r.build(mats, rot); rot.position.y = 3.8; g.add(rot);
  const disc = new THREE.Mesh(new THREE.CircleGeometry(5.6, 40), new THREE.MeshBasicMaterial({ color: 0x20160f, transparent: true, opacity: .16, side: 2, depthWrite: false })); disc.rotation.x = -Math.PI / 2; disc.position.y = 3.83; g.add(disc);
  const tr = new THREE.Group(); tr.dynamicChildren = true; const q = new Batch(0); q.box('flat', 0, -.75, 0, .14, 1.5, .04, 0x1c1e20); q.box('flat', 0, -.07, 0, 1.5, .14, .04, 0x1c1e20); q.build(mats, tr); tr.position.set(-7.55, 2.5, .2); g.add(tr);
  g.traverse(m => { if (m.isMesh) m.matrixAutoUpdate = true; }); g.userData = { rot, tr }; return g;
}
export function gerobak(b, col, roof) { b.box('wall', 0, .55, 0, 1.6, .75, .8, col); b.box('flat', 0, 1.3, 0, 1.7, .05, .9, 0xd8dadc); b.box('glass', -.3, 1.35, 0, .9, .55, .7, 0x5a7078); for (const x of [-.78, .78]) for (const z of [-.38, .38]) b.cyl('flat', x, 1.3, z, .025, .025, 1, 0x888888, 5); b.box('cloth', 0, 2.3, 0, 2.1, .08, 1.3, roof, 0, .08); b.box('cloth', 0, 2.05, .68, 2.1, .28, .03, 0xf2eee0); for (const s of [-1, 1]) b.geom('flat', new THREE.TorusGeometry(.33, .035, 6, 20), 0x1a1a1a, .3, .35, s * .45); b.box('wall', -1.1, .9, .3, .7, .05, .05, 0x6a4a2a); b.box('wall', -1.1, .9, -.3, .7, .05, .05, 0x6a4a2a); b.cyl('flat', .5, 1.35, 0, .2, .22, .35, 0xb8bcc0, 14); }
