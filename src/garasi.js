// Karakter pemain dan kendaraan yang bisa dibeli.
import * as THREE from 'three';
import { Batch } from './batch.js';
import { bebek, matic, sepeda, mobil } from './kendaraan.js';
export const TOKOHKU = [
  { id: 'raka', n: 'Raka', s: 'Kaus hijau, jins, sandal jepit' },
  { id: 'w2', n: 'Sasa', s: 'Kaus kuning, rambut kuncir' },
  { id: 'w1', n: 'Nisa', s: 'Gamis biru, kerudung abu', bab: 1 },
  { id: 'm2', n: 'Bayu', s: 'Kaus garis merah', bab: 1 },
  { id: 'jek', n: 'Bang Jek', s: 'Topi hijau, kaus hitam', bab: 2 },
  { id: 'ade', n: 'Mang Ade', s: 'Kaus oranye, sarung', bab: 2 },
];
export const MOTOR = [
  { id: 'sepeda', n: 'Sepeda Onthel', rp: 45000, v: 5.6, s: 'Tidak pakai bensin, pakai betis.', f: b => sepeda(b, 0x23402f) },
  { id: 'bebek', n: 'Bebek Tua', rp: 180000, v: 9, s: 'Dipakai tiga generasi. Masih nyala.', f: b => bebek(b, 0x1f4f9a) },
  { id: 'matic', n: 'Matic Karbu', rp: 240000, v: 10, s: 'Tinggal gas. Remnya percaya saja.', f: b => matic(b, 0xb02a2a) },
  { id: 'thai', n: 'Matic Thailook', rp: 320000, v: 11, s: 'Ban cungkring, velg emas, gengsi penuh.', f: b => matic(b, 0xe8a8b8, { thai: 1 }) },
  { id: 'pikap', n: 'Pikap Angkut', rp: 0, bab: 3, s: 'Terbuka di Bab 3.', f: b => mobil(b, 'pickup', 0x20242c, { isi: 'galon' }) },
];
export const buatKendaraan = (id, M, lite) => { const d = MOTOR.find(m => m.id === id), g = new THREE.Group(), b = new Batch(0); g.dynamicChildren = true; b.lite = false; d.f(b); b.build(M, g); g.traverse(o => { o.matrixAutoUpdate = true; }); g.rotation.order = 'YXZ'; return g; };
const KASAR = /anj|bangs|kont|mem[e3]k|ngent|jemb|tolol|goblo|pant[e3]k|asu\b|b[a4]b[i1]|fuck|shit/i;
export const namaSah = s => { s = String(s).replace(/[^\p{L}\p{N} .]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 12); return s.length < 3 ? { e: 'Minimal 3 huruf.' } : KASAR.test(s.replace(/[\s.]/g, '')) ? { e: 'Nama itu tidak bisa dipakai.' } : { n: s }; };
export const namaAcak = () => { const a = ['Juragan', 'Sultan', 'Bos', 'Raja', 'Jagoan'], b = ['Galon', 'Pos', 'Gang', 'Kopi', 'Sarung', 'Cilok']; return a[Math.random() * a.length | 0] + ' ' + b[Math.random() * b.length | 0]; };
