// Mesin cerita: tahap misi, dialog bersuara, pilihan, angkut galon.
import * as THREE from 'three';
import { NASKAH as N1, ANTAR, TAHAP as T1, WARUNG, TUMPUK } from './bab1.js';
import { NASKAH2, TAHAP2, HASAN } from './bab2.js';
import { Parkir } from './parkir.js';
import { clamp, damp } from './util.js';
export const rp = n => 'Rp' + Math.round(n).toString().replace(/\B(?=(\d{3})+$)/g, '.');
const NASKAH = { ...N1, ...NASKAH2 };
export const BAB = [{ j: 'Lima Menit Lagi', T: T1 }, { j: 'Info dari Pos', T: TAHAP2 }];
const UPAH = 10000, UTANG = 12000, POTONG = 2000, v = new THREE.Vector3(), v2 = new THREE.Vector3();
function galonMesh() { const g = new THREE.Group(), m = new THREE.MeshStandardMaterial({ color: 0x6fb4e4, roughness: .18, metalness: .05, transparent: true, opacity: .82 }), t = new THREE.MeshStandardMaterial({ color: 0x2456a0, roughness: .5 }); const P = [[0, 0], [.13, 0], [.137, .02], [.137, .1], [.128, .115], [.137, .13], [.137, .2], [.128, .215], [.137, .23], [.137, .3], [.12, .345], [.05, .385], [.034, .4], [.034, .43]].map(p => new THREE.Vector2(...p)); const b = new THREE.Mesh(new THREE.LatheGeometry(P, 18), m), c = new THREE.Mesh(new THREE.CylinderGeometry(.038, .038, .04, 12), t); c.position.y = .445; g.add(b, c); g.traverse(o => { o.castShadow = o.isMesh; o.matrixAutoUpdate = true; }); return g; }
export class Cerita {
  constructor(c) { this.c = c; this.a = new Audio(); this.a.preload = 'auto'; this.goyang = 0; this.tumpuk = ANTAR.map((_, i) => { const g = galonMesh(); g.position.set(TUMPUK[0] + (i - 1) * .32, .02, TUMPUK[1]); c.scene.add(g); return g; }); this.bawa = galonMesh(); this.bawa.visible = false; c.scene.add(this.bawa); this.jatuhM = galonMesh(); this.jatuhM.visible = false; c.scene.add(this.jatuhM);
    const e = this.el = document.getElementById('dg'); e.addEventListener('pointerdown', x => { if (!x.target.closest('button')) { x.preventDefault(); this.lanjut(); } }); }
  get S() { return this.c.S(); } get G() { return this.c.G(); } get bab() { return BAB[this.S.bab]; } get on() { return !!this.bab; } get t() { return this.bab.T[this.S.m]; } is(k) { return this.on && this.t.k === k; }
  get antar() { return this.is('antar') || this.S.job === 'galon'; }
  bukaSuara() { this.a.muted = true; const p = this.a.play(); p && p.catch(() => { }); this.a.pause(); this.a.muted = false; }
  maju() { this.S.m++; this.c.save(); if (this.on) { this.c.toast(this.t.j); this.c.snd.pick(); } }
  uang(n) { this.S.rp = Math.max(0, this.S.rp + n); this.c.save(); const e = document.getElementById('rp'); e.classList.remove('nk'); void e.offsetWidth; e.classList.add('nk'); }
  // ---- dialog ----
  dialog(L, sel, selesai) { this.c.turun(); const G = this.G; G.dlg = { L: [...L], sel, i: -1 }; G.subs.length = 0; G.subT = 0; this.done = selesai; document.body.classList.add('ngobrol'); if (G.vel) G.vel.set(0, 0, 0); this.berikut(); }
  berikut() {
    const D = this.G.dlg, x = D.L.shift(), e = this.el; this.a.pause(); D.pilih = null; if (!x) { this.G.dlg = null; this.G.who = ''; e.classList.remove('on'); document.body.classList.remove('ngobrol'); const f = this.done; this.done = null; f && f(); return; }
    e.classList.add('on'); const [n, t, k] = e.children; k.innerHTML = '';
    if (Array.isArray(x)) { D.pilih = x; n.textContent = 'Jawab'; t.textContent = ''; D.who = 'Kamu'; D.bic = 0; D.T = Infinity; x.forEach((q, i) => { const b = document.createElement('button'); b.className = 'btn' + (i ? ' b' : ''); b.innerHTML = this.c.touch.on ? '' : `<kbd>${i + 1}</kbd>`; b.append(q[0]); b.onclick = () => this.pilih(i); k.append(b); }); return; }
    const [who, teks] = NASKAH[x]; D.who = who; n.textContent = who === 'Kamu' ? this.S.nama : who; t.textContent = teks; D.T = 1.5 + teks.length * .058; D.bic = D.T - .5; D.tua = 0; k.innerHTML = `<small>${this.c.touch.on ? 'Ketuk untuk lanjut' : 'E untuk lanjut'}</small>`;
    const vo = this.vo(x); if (vo) { const n = D.n = (D.n || 0) + 1, gagal = () => { if (this.G.dlg === D && D.n === n) { D.T = (D.tua || 0) + 1.5 + teks.length * .058; D.bic = D.T - .5; } }; D.T = D.bic = 14; this.a.onended = () => { if (this.G.dlg === D && D.n === n && D.tua > .2) { D.bic = D.tua; D.T = D.tua + .35; } }; this.a.onerror = gagal; this.a.src = vo; const p = this.a.play(); p && p.catch(gagal); } else D.n = (D.n || 0) + 1;
  }
  lanjut() { const D = this.G.dlg; if (D && !D.pilih && D.tua > .25) this.berikut(); }
  pilih(i) { const D = this.G.dlg; if (!D || !D.pilih || !D.pilih[i]) return; D.L.unshift(...D.pilih[i][1]); this.c.snd.pick(); this.berikut(); }
  tombol(c) { const D = this.G.dlg; if (!D) return false; if (D.pilih) { if (c === 'Digit1' || c === 'Digit2') this.pilih(+c[5] - 1); } else if (c === 'KeyE' || c === 'Space' || c === 'Enter') this.lanjut(); return true; }
  npc(n) { return this.c.NPC.find(x => x.n === n); }
  // kamera percakapan: dari samping lawan bicara, tembus dinding dihindari
  kamera(cam, dt, fv) {
    const D = this.G.dlg, G = this.G; if (!D || !D.sel || G.lie) return false; const L = this.npc(D.sel) || D.sel; let A; const dari = D.who === 'Kamu' ? null : this.npc(D.who) || L, duduk = !!G.sit, B = dari ? [G.pos.x, 0, G.pos.z] : L.p, m = dari ? dari.m : this.c.hero(), bn = m && m.userData.B && m.userData.B.Head; let tg = (dari ? dari.sit : duduk) ? .74 : dari ? 1.4 : 1.52; A = dari ? dari.p : [G.pos.x, duduk ? G.sit.p[1] : G.pos.y, G.pos.z]; if (bn) { bn.getWorldPosition(v2); v2.y += .06; const h = D.kpl && D.kini === D.who ? D.kpl.lerp(v2, Math.min(1, dt * 2.5)) : (D.kpl = v2.clone()); A = [h.x, A[1], h.z]; tg = h.y - A[1]; } const tgk = cam.aspect < 1;
    v.set(B[0] - A[0], 0, B[2] - A[2]).normalize(); let r = duduk ? 1.55 : 1.75; const sx = -v.z, sz = v.x, s = D.sisi ??= 1; for (; r > .8; r -= .15) if (!this.c.world().solid(A[0] + v.x * r + sx * (tgk ? .4 : .55) * s, A[1] + tg + .06, A[2] + v.z * r + sz * (tgk ? .4 : .55) * s)) break;
    v2.set(A[0] + v.x * r + sx * (tgk ? .4 : .55) * s, A[1] + tg + .06, A[2] + v.z * r + sz * (tgk ? .4 : .55) * s); if (D.kini !== D.who) { D.kini = D.who; D.dekat = 0; } D.dekat += dt; cam.position.copy(v2); cam.lookAt(A[0] - sx * (tgk ? 0 : .1) * s, A[1] + tg - (tgk ? .17 : .04), A[2] - sz * (tgk ? 0 : .1) * s); cam.fov = fv(40 - Math.min(D.dekat, 6) * .5); cam.updateProjectionMatrix(); return true;
  }
  // ---- per bingkai ----
  mulai() { const S = this.S; if (this.is('bangun')) { this.c.snd.alarm(); this.dialog(['b1_imas_01', 'b1_raka_01', 'b1_imas_02', 'b1_raka_02'], null); } else if (this.on) this.c.toast(this.t.j); if (this.antar) S.gl = 0; }
  update(dt) {
    const S = this.S, G = this.G, D = G.dlg; if (D) { D.tua = (D.tua || 0) + dt; if (!D.pilih) { G.who = D.who; G.subT = D.tua < D.bic ? .1 : 0; if (D.tua > D.T) this.berikut(); } if (D && D.sel && !G.sit) { const n = this.npc(D.sel) || D.sel; G.yaw = Math.atan2(-(n.p[0] - G.pos.x), -(n.p[2] - G.pos.z)); } }
    if (this.is('bangun') && !G.lie && !D) this.maju(), this.ucap('b1_raka_03'); if (this.is('berangkat') && !G.lie && !D && !S.sapa) { S.sapa = 1; this.ucap('b2_raka_01'); }
    this.tumpuk.forEach((g, i) => { g.visible = S.bab === 0 && S.m < 2 || this.antar && i >= S.an + (S.gl ? 1 : 0); }); for (const a of ANTAR) { const n = a.npc; if (n) n.misi = this.antar || (this.is('lapor') || S.gd === S.day) && a.id === 'nani'; }
    const bw = this.antar && S.gl === 1; G.bawa = bw; this.jatuhM.visible = this.antar && S.gl === 2; const bar = document.getElementById('gy');
    if (bw && !D) { const w = Math.abs(((G.yaw - (this.py ?? G.yaw) + 9.4248) % 6.2832) - 3.1416) / Math.max(dt, .001); this.lw = damp(this.lw || 0, Math.min(w, 6), 6, dt); const sp = G.spd; const tj = (sp > 3.6 ? 1.4 : sp > .8 ? .36 : 0) + Math.max(0, this.lw - 1) * .4 + Math.sin(performance.now() * .0011) * .1 + (G.ground ? 0 : 1); this.goyang = clamp(this.goyang + (tj - this.goyang) * dt * .6, 0, 1); if (this.goyang >= 1) { this.goyang = 0; S.gl = 2; S.jt++; this.c.snd.kick(); const f = .7; this.jatuhM.position.set(G.pos.x - Math.sin(G.yaw) * f, G.pos.y + .14, G.pos.z - Math.cos(G.yaw) * f); this.jatuhM.rotation.set(0, G.yaw, Math.PI / 2); this.c.say(...NASKAH.b1_raka_16.slice(0, 2)); this.suara('b1_raka_16'); this.c.save(); } }
    this.py = G.yaw; bar.classList.toggle('on', bw && !D); if (bw) { bar.lastElementChild.firstChild.style.transform = `scaleX(${this.goyang})`; bar.classList.toggle('awas', this.goyang > .62); }
  }
  taruh(hero) { // galon menempel di bahu
    const G = this.G, B = hero.userData.B; this.bawa.visible = !!G.bawa && hero.visible; if (!this.bawa.visible) return; hero.updateMatrixWorld(true); if (B) { B.Spine1.getWorldPosition(v); } else v.set(G.pos.x, G.pos.y + 1.3, G.pos.z); const s = Math.sin(G.yaw), c = Math.cos(G.yaw), g = Math.sin(performance.now() * .006) * this.goyang * .32; this.bawa.position.set(v.x + c * .2 + s * -.02, v.y + .235, v.z - s * .2 - c * .02); this.bawa.rotation.set(-.1, G.yaw, -.06 + g);
  }
  vo(id) { const L = window.SUARA || [], pr = ['w1', 'w2'].includes(this.S.tokoh) && id.includes('_raka_'), f = pr ? id.replace('_raka_', '_rakap_') : id; return !this.c.bisu() && L.includes(f) ? `audio/suara/${f}.mp3` : null; }
  suara(id) { const u = this.vo(id); if (u) { this.a.onended = null; this.a.src = u; const p = this.a.play(); p && p.catch(() => { }); } }
  ucap(id) { this.c.say(...NASKAH[id].slice(0, 2)); this.suara(id); }
  // aksi E untuk misi. tambah(x,z,r,label,fn,bobot)
  aksi(tambah) {
    const S = this.S, G = this.G, c = this.c, L = this.npc('Teh Lilis'), P = this.npc('Pak Hasan'), jam = S.h % 24;
    if (S.bab > 0 && !S.job && !this.antar && S.gd !== S.day && jam > 6 && jam < 17) tambah(L.p[0], L.p[2], 7, `Kerja: antar 3 galon (${rp(UPAH * 3)})`, () => { S.job = 'galon'; S.an = S.gl = S.jt = 0; c.save(); c.toast('Antar tiga galon'); }, .1);
    if (S.bab > 1 && !S.job && S.pd !== S.day && jam >= 18 && jam < 22) tambah(P.p[0], P.p[2], 4.4, 'Kerja: jaga parkir', () => this.parkir(), .1);
    if (this.is('lilis')) tambah(L.p[0], L.p[2], 7, 'Bicara dengan Teh Lilis', () => { L.met = 1; if (!S.met.includes('lilis')) S.met.push('lilis'); this.dialog(['b1_lilis_01', 'b1_raka_04', 'b1_lilis_02', [['Pakai tenaga aja', ['b1_raka_05']], ['Kalau pakai doa?', ['b1_raka_06', 'b1_lilis_03']]], 'b1_lilis_04', 'b1_lilis_05'], 'Teh Lilis', () => { S.an = 0; S.gl = 0; S.jt = 0; this.maju(); }); }, .05);
    if (this.antar) {
      if (!S.gl) tambah(...TUMPUK, 2.2, 'Angkat galon', () => { S.gl = 1; this.goyang = 0; G.vel.set(0, 0, 0); c.snd.pick(); if (!S.an) c.toast('Jalan pelan supaya galon tidak jatuh'); }, .05);
      else if (S.gl === 2) tambah(this.jatuhM.position.x, this.jatuhM.position.z, 2, 'Angkat lagi', () => { S.gl = 1; this.goyang = 0; }, .02);
      else { const a = ANTAR[S.an]; tambah(a.p[0], a.p[2], 2.6, `Serahkan ke ${a.n}`, () => { S.gl = 0; this.dialog(a.L, a.n, () => { S.an++; if (S.an >= ANTAR.length) { if (S.job) { const n = UPAH * 3 - Math.min(S.jt, 6) * POTONG; S.job = null; S.gd = S.day; this.uang(n); c.toast(`Galon beres, +${rp(n)}`); } else { S.gd = S.day; this.maju(); } } else { c.toast(`${S.an} dari 3 galon terkirim`); c.save(); } }); }, .03); }
    }
    if (!this.on) return;
    if (this.is('lapor')) tambah(L.p[0], L.p[2], 7, 'Ambil upah', () => { this.dialog([S.jt ? 'b1_lilis_07' : 'b1_lilis_06', 'b1_lilis_08', 'b1_raka_09', 'b1_lilis_09'], 'Teh Lilis', () => { const n = UPAH * 3 - UTANG - Math.min(S.jt, 6) * POTONG; this.uang(n); S.dpt = n; if (!S.jt) S.nb++; this.maju(); c.toast(`+${rp(n)}`); }); }, .05);
    if (this.is('pos')) tambah(0, -2.6, 4, 'Nongkrong di pos', c.dudukPos, .03);
    if (this.is('pulang')) tambah(-13.6, -25.3, 2.4, 'Baca kertas di pintu', () => { document.getElementById('srt').classList.add('on'); document.getElementById('sok').onclick = () => { document.getElementById('srt').classList.remove('on'); c.lanjutMain(); this.maju(); this.dialog(['b1_raka_14', 'b1_raka_15'], null); }; c.jeda(); }, .02);
  }
  aksi2(tambah) {
    const S = this.S, P = this.npc('Pak Hasan'), D = this.npc('Dodi'), c = this.c; if (!this.on) return;
    if (this.is('berangkat')) tambah(P.p[0], P.p[2], 4.4, 'Tanya lowongan', () => this.dialog(['b2_hasan_01', 'b2_raka_02', 'b2_hasan_02', 'b2_raka_03', 'b2_hasan_03', 'b2_raka_04'], 'Pak Hasan', () => this.maju()), .03);
    if (this.is('dodi')) tambah(D.p[0], D.p[2], 3.2, 'Sapa Dodi', () => this.dialog(['b2_dodi_01', [['Lagi cari-cari', ['b2_raka_05', 'b2_dodi_02']], ['Direktur, dong', ['b2_raka_06', 'b2_dodi_03']]], 'b2_dodi_04', 'b2_raka_07', 'b2_dodi_05'], 'Dodi', () => { if (!S.met.includes('dodi')) S.met.push('dodi'); this.maju(); }), .03);
    if (this.is('tunggu')) tambah(.7, -132, 3, 'Duduk menunggu', () => { c.turun(); c.dudukKopi(); this.ucap('b2_raka_08'); setTimeout(() => c.fade(() => { S.h = 18.8; this.maju(); }), 2600); }, .03);
    if (this.is('parkir')) tambah(P.p[0], P.p[2], 4.4, 'Mulai jaga parkir', () => { if (S.h % 24 < 18 && S.h % 24 > 2) return c.toast('Balik lagi jam tujuh malam'); this.dialog(['b2_hasan_04', 'b2_hasan_05', 'b2_raka_09'], 'Pak Hasan', () => this.parkir()); }, .03);
  }
  parkir() { const S = this.S, G = this.G, c = this.c; c.turun(); G.mini = new Parkir(c, (tip, rusak) => { G.mini = null; S.pd = S.day; const n = 25000 + tip - rusak * 5000; S.tip = n; S.rusak = rusak; G.pos.set(-16.9, 0, -151.6); if (this.is('parkir')) this.dialog([rusak ? 'b2_hasan_07' : 'b2_hasan_06', 'b2_hasan_08', 'b2_raka_10', 'b2_hasan_09', 'b2_raka_11'], 'Pak Hasan', () => { this.uang(n); c.toast(`+${rp(n)}`); this.maju(); }); else { this.uang(n); c.toast(`Parkir beres, +${rp(n)}`); } }); }
  duduk() { // dipanggil saat mulai duduk di pos
    if (!this.is('pos')) return false; const c = this.c, S = this.S, buka = () => this.dialog(['b1_jek_01', 'b1_ade_01', 'b1_raka_10', 'b1_jek_02', [['Serius, Bang', ['b1_raka_11', 'b1_jek_03']], ['Abang kerjanya apa?', ['b1_raka_12', 'b1_jek_04']]], 'b1_jek_05', 'b1_raka_13', 'b1_jek_06'], 'Bang Jek', () => { if (!S.met.includes('jek')) S.met.push('jek'); this.maju(); });
    if (S.h < 19) c.fade(() => { S.h = 19.2; c.toast('Beberapa gelas kopi kemudian'); setTimeout(buka, 900); }); else buka(); return true;
  }
  get mauTidur() { return this.is('tidur') || this.is('pulang2'); }
  tidur() {
    if (!this.mauTidur) return false; const S = this.S, b = S.bab, e = id => document.getElementById(id), tutup = () => { S.bab++; S.m = 0; S.sapa = 0; this.c.fade(() => {
      this.c.hariBaru(); const ada = !!BAB[S.bab]; e('t0').textContent = `Bab ${b + 1} selesai`; e('tj').textContent = BAB[b].j; e('t1').textContent = rp(S.rp); e('t2l').textContent = b ? 'Hasil jaga parkir' : 'Galon jatuh'; e('t2').textContent = b ? rp(S.tip || 0) : S.jt ? `${S.jt} kali` : 'Tidak pernah'; e('t3').textContent = rp(Math.max(0, 600000 - S.rp)); e('tb').textContent = b ? 'Karakter baru: Bang Jek dan Mang Ade. Jaga parkir bisa diulang tiap malam.' : 'Karakter baru: Nisa dan Bayu. Antar galon bisa diulang tiap pagi. Sepeda dan motor bisa dibeli di Garasi.'; e('tok').textContent = ada ? `Lanjut Bab ${S.bab + 1}` : 'Bebas keliling kampung';
      this.c.save(); setTimeout(() => { this.c.jeda(); e('tmt').classList.add('on'); e('tok').onclick = () => { e('tmt').classList.remove('on'); this.c.lanjutMain(); if (this.on) this.c.toast(this.t.j); }; e('tmn').onclick = () => { this.c.save(); location.reload(); }; }, 1200); }); };
    if (b === 1) this.dialog(['b2_raka_12'], null, tutup); else tutup(); return true;
  }
  hud(hp) { const S = this.S; if (!this.on && !S.job) return null; const kerja = S.job === 'galon', t = kerja ? { k: 'antar' } : this.t; let d = typeof t.d === 'function' ? t.d(hp) : t.d, ke = t.ke, j = t.j; if (t.k === 'antar') { if (S.gl === 2) { d = 'Galonnya jatuh. Angkat lagi.'; ke = [this.jatuhM.position.x, this.jatuhM.position.z, 'Galon']; } else if (S.gl) { const a = ANTAR[S.an]; d = `Bawa ke rumah ${a.n}. Pelan-pelan.`; ke = [a.p[0], a.p[2], a.n]; } else { d = 'Ambil galon di samping warung.'; ke = [...TUMPUK, 'Galon']; } j = `Antar tiga galon (${S.an}/3)`; } return { kecil: kerja ? 'Kerja harian' : `Bab ${S.bab + 1}: ${this.bab.j}`, j, d, ke }; }
}
