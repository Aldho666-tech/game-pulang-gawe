import * as THREE from 'three';
// Penggabung geometri: ribuan detail kecil jadi segelintir draw call, dibagi per petak supaya bisa di-cull.
const _v = new THREE.Vector3(), _c = new THREE.Color(), _n = new THREE.Vector3(), nm = new THREE.Matrix3();
export class Batch {
  constructor(tile = 150) { this.tile = tile; this.maps = new Map(); this.m = new THREE.Matrix4(); this.setAt(0, 0, 0, 0); this.lite = false; }
  setAt(x, y, z, ry = 0, s = 1) { this.m.makeRotationY(ry); if (s !== 1) this.m.scale(_v.set(s, s, s)); this.m.setPosition(x, y, z); return this.dirty(); }
  setMatrix(m) { this.m.copy(m); return this.dirty(); }
  dirty() { nm.getNormalMatrix(this.m); this.nm = nm.clone(); this.key = this.tile ? `${Math.floor(this.m.elements[12] / this.tile)},${Math.floor(this.m.elements[14] / this.tile)}` : '0'; return this; }
  buf(mat) { const k = mat + '|' + this.key; let b = this.maps.get(k); if (!b) this.maps.set(k, b = { mat, p: [], n: [], u: [], c: [], i: [], v: 0 }); return b; }
  vert(b, x, y, z, nx, ny, nz, u, v) { const e = this.m.elements, q = this.nm.elements; b.p.push(e[0] * x + e[4] * y + e[8] * z + e[12], e[1] * x + e[5] * y + e[9] * z + e[13], e[2] * x + e[6] * y + e[10] * z + e[14]); const a = q[0] * nx + q[3] * ny + q[6] * nz, c = q[1] * nx + q[4] * ny + q[7] * nz, d = q[2] * nx + q[5] * ny + q[8] * nz, l = Math.hypot(a, c, d) || 1; b.n.push(a / l, c / l, d / l); b.u.push(u, v); b.c.push(_c.r, _c.g, _c.b); return b.v++; }
  // kotak: pusat alas (x,y,z), ukuran w,h,d
  box(mat, x, y, z, w, h, d, col, ry = 0, rx = 0, rz = 0) {
    if (this.lite && (w < .09) + (h < .09) + (d < .09) > 1) return; // mode HP: lewati batang tipis
    _c.set(col); const b = this.buf(mat); const c = Math.cos(ry), s = Math.sin(ry), X = w / 2, Y = h / 2, Z = d / 2; const cx = Math.cos(rx), sx = Math.sin(rx), cz = Math.cos(rz), sz = Math.sin(rz);
    const T = (px, py, pz) => { let a = px * cz - py * sz, q = px * sz + py * cz; let r = q * cx - pz * sx, t = q * sx + pz * cx; return [a * c + t * s, r, -a * s + t * c]; };
    const F = [[0, 0, 1, w, h], [0, 0, -1, w, h], [1, 0, 0, d, h], [-1, 0, 0, d, h], [0, 1, 0, w, d], [0, -1, 0, w, d]];
    for (const [nx, ny, nz, uw, vh] of F) {
      const ux = nz ? nz : ny ? 1 : 0, uz = nx ? -nx : 0; const vx = 0, vy = ny ? 0 : 1, vz = ny ? -ny : 0; const N = T(nx, ny, nz); const i0 = b.v;
      for (const [a, q] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const p = T(nx * X + ux * a * X + vx * q * X, ny * Y + vy * q * Y, nz * Z + uz * a * Z + vz * q * Z); this.vert(b, x + p[0], y + Y + p[1], z + p[2], N[0], N[1], N[2], (a + 1) / 2 * uw, (q + 1) / 2 * vh); }
      b.i.push(i0, i0 + 1, i0 + 2, i0, i0 + 2, i0 + 3);
    }
  }
  // segi-empat bebas, arah muka mengikuti (hx,hy,hz)
  quad(mat, A, B, C, D, hint, col, uv) {
    _c.set(col); const b = this.buf(mat); const e1 = [B[0] - A[0], B[1] - A[1], B[2] - A[2]], e2 = [D[0] - A[0], D[1] - A[1], D[2] - A[2]]; let n = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]]; const l = Math.hypot(...n) || 1; n = n.map(v => v / l); const f = n[0] * hint[0] + n[1] * hint[1] + n[2] * hint[2] < 0; if (f) n = n.map(v => -v);
    const L = Math.hypot(...e1), H = Math.hypot(...e2); uv = uv || [[0, 0], [L, 0], [L, H], [0, H]]; const i = b.v; [A, B, C, D].forEach((p, k) => this.vert(b, p[0], p[1], p[2], n[0], n[1], n[2], uv[k][0], uv[k][1])); f ? b.i.push(i, i + 2, i + 1, i, i + 3, i + 2) : b.i.push(i, i + 1, i + 2, i, i + 2, i + 3);
  }
  tri(mat, A, B, C, hint, col) { this.quad(mat, A, B, C, C, hint, col); }
  poly(mat, pts, y, col, up = 1) { _c.set(col); const b = this.buf(mat); const f = THREE.ShapeUtils.triangulateShape(pts.map(p => new THREE.Vector2(p[0], p[1])), []); const i = b.v; pts.forEach(p => this.vert(b, p[0], y, p[1], 0, up, 0, p[0], p[1])); for (const [p, q, r] of f) { const A = pts[p], B = pts[q], C = pts[r]; const s = (B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0]); (s < 0) === (up > 0) ? b.i.push(i + p, i + q, i + r) : b.i.push(i + p, i + r, i + q); } }
  geom(mat, g, col, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) {
    const o = this.m.clone(), on = this.nm; const l = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(sx, sy, sz)); this.m.multiply(l); this.nm = new THREE.Matrix3().getNormalMatrix(this.m);
    _c.set(col); const b = this.buf(mat), p = g.attributes.position, n = g.attributes.normal, u = g.attributes.uv, i0 = b.v; for (let i = 0; i < p.count; i++) this.vert(b, p.getX(i), p.getY(i), p.getZ(i), n.getX(i), n.getY(i), n.getZ(i), u ? u.getX(i) : 0, u ? u.getY(i) : 0);
    if (g.index) for (let i = 0; i < g.index.count; i++) b.i.push(i0 + g.index.getX(i)); else for (let i = 0; i < p.count; i++) b.i.push(i0 + i); this.m.copy(o); this.nm = on;
  }
  cyl(mat, x, y, z, r1, r2, h, col, seg = 10, rx = 0, rz = 0) { if (this.lite) { if (r1 < .028) return; seg = Math.min(seg, r1 > 3 ? 20 : 6); } this.geom(mat, cylGeo(r1, r2, h, seg), col, x, y + h / 2, z, rx, 0, rz); }
  ball(mat, x, y, z, r, col, sy = 1, seg = 12) { this.geom(mat, sphGeo(seg), col, x, y, z, 0, 0, 0, r, r * sy, r); }
  build(mats, parent, { cast = true, receive = true } = {}) {
    const out = []; for (const b of this.maps.values()) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(b.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(b.n, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(b.u, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(b.c, 3)); g.setIndex(b.i); const m = new THREE.Mesh(g, mats[b.mat]); m.castShadow = cast; m.receiveShadow = receive; m.matrixAutoUpdate = !!parent.dynamicChildren; parent.add(m); out.push(m); } this.maps.clear(); return out;
  }
}
const CC = {}; const cylGeo = (a, b, h, s) => CC[[a, b, h, s]] ||= new THREE.CylinderGeometry(b, a, h, s); const SC = {}; const sphGeo = s => SC[s] ||= new THREE.SphereGeometry(1, s, Math.max(6, s * .7 | 0));
