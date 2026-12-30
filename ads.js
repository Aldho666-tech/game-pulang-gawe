// DAFTAR IKLAN. Cukup edit file ini, tidak perlu mengubah kode game.
// slot   : billboard-3 (dekat ruko), banner-3 (pos ronda), banner-4 (warung Teh Lilis)
// gambar : taruh di folder "iklan". Billboard 1024x512, banner 512x1024, maksimal 200 KB.
//          Gambar hanya tampil kalau game dibuka dari website. Kalau dibuka dari folder, yang tampil judul + teks.
// mulai/selesai : TTTT-BB-HH. Iklan muncul dan berhenti sendiri.
window.IKLAN = {
  kontak: '',      // contoh: 'WA 08xx-xxxx-xxxx'. Terlihat semua pemain di slot kosong.
  laporKe: '',     // alamat server pencatat tayangan (opsional, https)
  iklan: [
    // { slot: 'billboard-3', nama: 'Contoh', judul: 'Bakso Pak Contoh', teks: 'Diskon 20% minggu ini', warna: '#8a1c1c',
    //   gambar: 'iklan/bakso.jpg', tautan: 'https://contoh.com', mulai: '2027-01-01', selesai: '2027-01-31' },
  ],
};
