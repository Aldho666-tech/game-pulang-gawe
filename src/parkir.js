// Mini game jaga parkir: kendaraan mundur, ketuk HOP saat pas di garis hijau.
import * as THREE from 'three';
import { Batch } from './batch.js';
import { bebek, matic, mobil } from './kendaraan.js';
import { clamp } from './util.js';
const SX = i => -13.4 + i * 2.3, Z0 = -145.6, ZT = -150.9, ZB = -152.6, $ = id => document.getElementById(id);
const DAFTAR = [['bebek', 0x1f4f9a, 1.15], ['matic', 0xb02a2a, 1.5], ['mpv', 0xc8ccd0, 1.35], ['thai', 0x9ad0c8, 2.05], ['pickup', 0x20242c, 1.7], ['matic', 0xe8e4d8, 2.5]];
export class Parkir {
  constructor(c, selesai) {
    this.c = c; this.selesai = selesai; this.i = -1; this.tip = 0; this.rusak = 0; this.g = new THREE.Group(); c.scene.add(this.g); this.k = [];
    const garis = (w, d, col, op) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: op, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -20 })); m.rotation.x = -Math.PI / 2; m.renderOrder = 5; this.g.add(m); return m; };
    this.hijau = garis(1.9, .62, 0x35d86a, .85); this.kuning = garis(1.9, 1.7, 0xffc83a, .38); for (let i = 0; i <= 6; i++) { const l = garis(.08, 4.6, 0xf4f1e6, .8); l.position.set(SX(i) - 1.15, .05, ZT + 1.2); }
    this.pot = new THREE.Group(); const pb = new Batch(0); pb.cyl('flat', 0, 0, 0, .2, .27, .42, 0xa85a34, 12); pb.ball('leafy', 0, .68, 0, .34, 0x5a8a34, 1.1, 10); this.pot.dynamicChildren = true; pb.build(c.M(), this.pot); this.g.add(this.pot); this.g.traverse(o => { o.matrixAutoUpdate = true; });
    $('pk').classList.add('on'); document.body.classList.add('ngobrol'); this.fn = e => { e.preventDefault(); this.hop(); }; $('pk').addEventListener('pointerdown', this.fn); this.berikut();
  }
  buat([t, col]) { const g = new THREE.Group(), b = new Batch(0); g.dynamicChildren = true; b.lite = this.c.touch.on; if (t === 'bebek') bebek(b, col); else if (t === 'matic') matic(b, col); else if (t === 'thai') matic(b, col, { thai: 1, velg: 0xe8eaec }); else mobil(b, t, col, { lights: 1, isi: 0 }); b.build(this.c.M(), g); g.traverse(o => { o.matrixAutoUpdate = true; }); g.rotation.order = 'YXZ'; this.g.add(g); return g; }
  berikut() { this.i++; if (this.i >= DAFTAR.length) { this.fase = 'usai'; this.t = 0; return; } const d = DAFTAR[this.i], x = SX(this.i); this.m = this.buat(d); this.v = d[2]; this.L = { mpv: 2.2, pickup: 2.1 }[d[0]] || .95; this.x = x; this.fase = 'datang'; this.t = 0; this.hijau.position.set(x, .055, ZT); this.kuning.position.set(x, .05, ZT); this.pot.position.set(x, 0, ZB - .28); this.pot.rotation.set(0, 0, 0); $('pkn').textContent = `Kendaraan ${this.i + 1} dari ${DAFTAR.length}`; this.teks(''); }
  teks(a, k = '') { const e = $('pkt'); e.textContent = a; e.className = k; }
  get buntut() { return this.z - this.L; }
  hop() { if (this.fase !== 'mundur') { return; } const e = Math.abs(this.buntut - ZT); this.c.snd.peluit(); let n = 0, a, k; if (e < .33) { n = 5000; a = 'Pas!'; k = 'ok'; } else if (e < .9) { n = 2000; a = 'Lumayan'; k = 'sd'; } else { a = this.buntut > ZT ? 'Masih jauh, Bang' : 'Kebablasan'; k = 'no'; } this.beri(n, a, k); }
  beri(n, a, k) { this.tip += n; this.fase = 'jeda'; this.t = 0; this.teks(n ? `${a}  +Rp${n / 1000}.000` : a, k); $('pkr').textContent = `Tip Rp${this.tip ? this.tip / 1000 + '.000' : 0}`; if (n) this.c.snd.pick(); }
  update(dt, hero, gerak) {
    this.t += dt; const m = this.m, s = v => v * v * (3 - 2 * v);
    if (this.fase === 'datang') { const q = clamp(this.t / 1.5, 0, 1), r = s(clamp((q - .55) / .45, 0, 1)); m.position.set(this.x + (1 - s(q)) * 13, 0, Z0 + 1.5 * (1 - r)); m.rotation.y = Math.PI - r * Math.PI * -.5; this.z = Z0; if (q >= 1) { this.fase = 'mundur'; this.t = 0; this.u = 0; } }
    if (this.fase === 'mundur') { this.z -= this.v * (.75 + .35 * Math.sin(this.t * 2.3 + this.i)) * dt; m.position.set(this.x, 0, this.z); m.rotation.y = -Math.PI / 2; const n = Math.floor(this.t / .55); if (n !== this.u) { this.u = n; this.teks(n % 2 ? 'Terus…' : 'Terus, terus…'); this.c.snd.tone(620, 640, .035, .07); } if (this.buntut < ZB) { this.rusak++; this.c.snd.kick(); this.pot.rotation.z = 1.2; this.beri(0, 'Bruk! Potnya kena', 'no'); } }
    if (this.fase === 'jeda' && this.t > 1.25) this.berikut();
    if (this.fase === 'usai' && this.t > .5) { this.tutup(); return; }
    const x = SX(Math.min(this.i, 5)); hero.position.set(x - 1.75, 0, ZT + 1.1); hero.rotation.set(0, Math.PI * 1.12, 0); hero.visible = true; gerak(hero, dt, 0, { wave: this.fase === 'mundur' || this.fase === 'datang' });
  }
  kamera(cam, dt, fv) { const x = SX(Math.min(this.i, 5)); this.cx = this.cx === undefined ? x : this.cx + (x - this.cx) * Math.min(1, dt * 4); const p = cam.aspect < 1; cam.position.set(this.cx + (p ? 3.4 : 6.2), p ? 5.6 : 3.5, p ? -144.4 : -145.2); cam.lookAt(this.cx - (p ? .1 : .9), p ? -.1 : .3, p ? -150.6 : -149.8); cam.fov = fv(p ? 52 : 44); cam.updateProjectionMatrix(); }
  tutup() { $('pk').removeEventListener('pointerdown', this.fn); $('pk').classList.remove('on'); document.body.classList.remove('ngobrol'); this.c.scene.remove(this.g); this.g.traverse(o => { if (o.isMesh && o.geometry) o.geometry.dispose(); }); this.selesai(this.tip, this.rusak); }
}
