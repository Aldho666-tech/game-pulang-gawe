// NASKAH BAB 2: Info dari Pos
export const NASKAH2 = {
  b2_raka_01: ['Kamu', 'Setengah tujuh. Belum pernah lihat matahari semuda ini.', 'baru bangun, takjub sendiri'],
  b2_hasan_01: ['Pak Hasan', 'Cari apa, Dik? Kami belum buka.', 'sopan, agak heran'],
  b2_raka_02: ['Kamu', 'Lowongan tukang parkir, Pak. Kata Bang Jek jam tujuh.', 'semangat'],
  b2_hasan_02: ['Pak Hasan', 'Betul, jam tujuh. Jam tujuh malam.', 'datar, menahan senyum'],
  b2_raka_03: ['Kamu', 'Jam tujuh malam, ya.', 'kecewa, pelan'],
  b2_hasan_03: ['Pak Hasan', 'Siang sudah ada yang jaga. Tapi semangatnya saya catat, kok.', 'ramah, menghibur'],
  b2_raka_04: ['Kamu', 'Bang Jek, Bang Jek. Infonya bener, jamnya doang yang ngarang.', 'menggerutu sendiri'],
  b2_dodi_01: ['Dodi', 'Lho, ini siapa? Teman sebangku gue! Kerja di mana sekarang?', 'heboh, percaya diri'],
  b2_raka_05: ['Kamu', 'Lagi cari-cari, Dod. Siapa tahu nemu.', 'jujur, santai'],
  b2_dodi_02: ['Dodi', 'Santai. Gue juga pernah gitu. Bentar doang, sih.', 'sok menghibur'],
  b2_raka_06: ['Kamu', 'Direktur, Dod. Direktur utama kasur lipat.', 'bercanda dengan muka datar'],
  b2_dodi_03: ['Dodi', 'Masih sama aja lu dari dulu.', 'tertawa lepas'],
  b2_dodi_04: ['Dodi', 'Gue baru naik jabatan. Capek, rapat terus.', 'pamer, pura-pura mengeluh'],
  b2_raka_07: ['Kamu', 'Rapat kok di depan ruko, Dod?', 'polos'],
  b2_dodi_05: ['Dodi', 'Eh, iya. Ini lagi survei lokasi. Duluan, ya.', 'gugup, buru-buru pergi'],
  b2_raka_08: ['Kamu', 'Dua belas jam nunggu. Namanya juga investasi waktu.', 'menghela napas, menyemangati diri'],
  b2_hasan_04: ['Pak Hasan', 'Nah, datang juga. Ini peluitnya.', 'senang'],
  b2_hasan_05: ['Pak Hasan', 'Tunggu sampai pas di garis hijau, baru bilang hop. Jangan kena pot saya.', 'memberi instruksi, serius soal pot'],
  b2_raka_09: ['Kamu', 'Terus, terus, hop. Hidup saya juga butuh yang begitu, Pak.', 'berkelakar'],
  b2_hasan_06: ['Pak Hasan', 'Rapi. Pot saya utuh semua.', 'puas'],
  b2_hasan_07: ['Pak Hasan', 'Pot saya tadinya dua. Sekarang satu setengah.', 'sedih tapi lucu'],
  b2_hasan_08: ['Pak Hasan', 'Ini upahnya, sama tipnya. Sayang cuma malam ini, besok yang lama balik.', 'menyesal, tulus'],
  b2_raka_10: ['Kamu', 'Nggak apa-apa, Pak. Semalam juga rezeki.', 'ikhlas'],
  b2_hasan_09: ['Pak Hasan', 'Kalau berani bau, kandang ayam Pak Somad cari orang besok pagi.', 'berbagi info'],
  b2_raka_11: ['Kamu', 'Bau nggak masalah, Pak. Yang masalah nggak ada uang.', 'mantap'],
  b2_raka_12: ['Kamu', 'Dodi survei lokasi. Jam tujuh pagi. Pakai baju yang sama kayak kemarin.', 'curiga, pelan, sebelum tidur'],
};
export const HASAN = { id: 'hasan', n: 'Pak Hasan', tokoh: 'm1', p: [-18.3, 0, -153.4], yaw: 0 };
const H = [-17.6, -151.4, 'Pak Hasan'];
export const TAHAP2 = [
  { k: 'berangkat', j: 'Datang jam tujuh', d: 'Temui Pak Hasan di depan Martkita.', ke: H },
  { k: 'dodi', j: 'Ada yang memanggilmu', d: 'Sapa Dodi di sebelah ruko.', ke: [-1.4, -151.4, 'Dodi'] },
  { k: 'tunggu', j: 'Tunggu sampai malam', d: 'Duduk di warung kopi.', ke: [-.6, -132, 'Warung kopi'] },
  { k: 'parkir', j: 'Jaga parkir', d: 'Temui Pak Hasan lagi.', ke: H },
  { k: 'pulang2', j: 'Pulang dan tidur', d: 'Rebahan di kasur, lalu tidur sampai pagi.', ke: [-21.4, -22.6, 'Kasur'] },
];
