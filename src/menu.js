// Menu awal: main, karakter, garasi.
import { TOKOHKU, MOTOR, namaSah, namaAcak } from './garasi.js';
import { BAB, rp } from './cerita.js';
const $ = id => document.getElementById(id);
export function setupMenu(c) {
  const S = () => c.S(); let it = 0, im = 0, sibuk = 0;
  const buka = t => { c.tab(t); for (const k of ['utama', 'karakter', 'garasi']) $('m_' + k).hidden = k !== t; if (t === 'karakter') { it = Math.max(0, TOKOHKU.findIndex(x => x.id === S().tokoh)); $('nmi').value = S().nama; $('nme').textContent = ''; tk(); } if (t === 'garasi') { im = Math.max(0, MOTOR.findIndex(x => x.id === S().motor)); mt(); } if (t === 'utama') { utama(); c.hero(S().tokoh); } $('menu').scrollTop = 0; };
  const utama = () => { const s = S(), b = BAB[s.bab], main = s.bab || s.m || s.day > 1; $('mb').textContent = b ? `Bab ${s.bab + 1}: ${b.j}` : 'Semua bab selesai'; $('ld').textContent = `${s.nama}, hari ${s.day}, ${rp(s.rp)}`; $('go').textContent = main ? 'Lanjutkan' : 'Mulai main'; $('nw').hidden = !main; };
  const buka1 = x => (x.bab || 0) <= S().bab;
  const tk = async () => { const x = TOKOHKU[it], o = buka1(x); $('kn').textContent = x.n; $('ks').textContent = o ? x.s : `Terkunci. Selesaikan Bab ${x.bab}.`; $('kc').textContent = `${it + 1} / ${TOKOHKU.length}`; const p = $('kp'); p.disabled = !o; p.textContent = !o ? 'Terkunci' : x.id === S().tokoh ? 'Simpan' : 'Pakai karakter ini'; const n = ++sibuk; await c.hero(x.id, () => n === sibuk); };
  const mt = () => { const x = MOTOR[im], s = S(), punya = s.punya.includes(x.id), kunci = x.bab, p = $('gp'); $('gn').textContent = x.n; $('gs').textContent = x.s; $('gc').textContent = `${im + 1} / ${MOTOR.length}`; $('gh').textContent = kunci ? '' : punya ? 'Milikmu' : rp(x.rp); $('gu').textContent = `Uangmu ${rp(s.rp)}`; $('gl').firstChild.style.width = Math.round(x.v ? x.v / 11 * 100 : 60) + '%'; p.disabled = !!kunci || !punya && s.rp < x.rp; p.textContent = kunci ? 'Terkunci' : punya ? s.motor === x.id ? 'Sedang dipakai' : 'Pakai ini' : s.rp < x.rp ? `Kurang ${rp(x.rp - s.rp)}` : 'Beli'; c.motor(x.id); };
  const put = (n, L) => (n + L) % L;
  $('kl').onclick = () => { it = put(it - 1, TOKOHKU.length); tk(); }; $('kr').onclick = () => { it = put(it + 1, TOKOHKU.length); tk(); }; $('gkl').onclick = () => { im = put(im - 1, MOTOR.length); mt(); }; $('gkr').onclick = () => { im = put(im + 1, MOTOR.length); mt(); };
  $('kp').onclick = () => { const r = namaSah($('nmi').value); if (r.e) { $('nme').textContent = r.e; return; } S().nama = r.n; S().tokoh = TOKOHKU[it].id; c.save(); c.foto(); buka('utama'); }; $('nma').onclick = () => { $('nmi').value = namaAcak(); $('nme').textContent = ''; };
  $('gp').onclick = () => { const x = MOTOR[im], s = S(); if (!s.punya.includes(x.id)) { if (s.rp < x.rp) return; if ($('gp').dataset.y !== x.id) { $('gp').dataset.y = x.id; $('gp').textContent = `Yakin beli? Sisa ${rp(s.rp - x.rp)}`; return; } s.rp -= x.rp; s.punya.push(x.id); } $('gp').dataset.y = ''; s.motor = x.id; s.kp = null; c.save(); mt(); };
  for (const b of document.querySelectorAll('[data-tab]')) b.onclick = () => buka(b.dataset.tab); $('go').onclick = c.play; $('nw').onclick = () => { if ($('nw').dataset.y) { c.ulang(); return; } $('nw').dataset.y = 1; $('nw').textContent = 'Yakin? Semua progres hilang'; setTimeout(() => { $('nw').dataset.y = ''; $('nw').textContent = 'Ulang dari awal'; }, 3500); };
  return buka;
}
