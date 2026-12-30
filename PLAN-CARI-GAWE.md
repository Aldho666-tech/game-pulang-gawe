# Plan: Cari Gawe, mode cerita dan rilis online

Status: **rencana, belum dibuat.** Melanjutkan `PLAN-NGANGGUR.md`. Kalau ada yang berbeda, file ini yang dipakai. Angka uang, waktu, dan syarat unlock adalah angka awal yang disetel lewat uji main.

## 0. Versi sederhana: HP dulu, main di web

**Bagian ini mengalahkan bagian lain kalau berbeda.** Target utamanya pemain HP lewat browser, tanpa instal.

| Hal | Rilis pertama | Ditunda |
|---|---|---|
| Cerita | 3 bab, masing-masing 5 menit | Bab 4-7 |
| Kerja | Antar galon, jaga parkir, kandang ayam | Kerja lain |
| Suara | Sekitar 45 baris, dimuat per bab | Obrolan acak |
| Karakter | 4 pilihan, 2 terkunci, isi nama | Kostum dan koin |
| Iklan | Billboard, spanduk pos, banner warung | Sponsor misi |
| Online | Main sendiri lewat link | Kampung Ramai |

**Batas ukuran (yang benar-benar terkirim ke HP)**

| Bagian | Batas | Sekarang |
|---|---|---|
| Sampai bisa main | 3 MB | 1,6 MB |
| Karakter lain, menyusul sambil main | 3 MB | 2,8 MB |
| Suara per bab | 1 MB | belum ada |

Angka "sekarang" dihitung dengan kompresi standar hosting. Setiap tambahan fitur harus tetap di bawah batas ini.

**Mode Kiamat dipisah** ke folder `Kiamat di Tigaraksa` dan dilanjutkan nanti. Tidak ikut diunggah bersama Cari Gawe. 13 suaranya dari ElevenLabs gratis dan perlu direkam ulang sebelum mode itu dirilis dengan iklan.

**Layar HP:** tegak dan mendatar, boleh diputar di tengah permainan.

**Bab 1 selesai dibuat** (tanpa suara). Naskah rekaman ada di `NASKAH-BAB-1.md`.

**Pembuka:** logo Pulang Gawe Studio, 3,6 detik, bisa diketuk untuk melewati.

## 1. Tujuan

1. Mode Cari Gawe punya cerita bersuara dan misi, bukan cuma jalan-jalan.
2. Siapa pun bisa main dari link, di laptop atau HP, tanpa daftar.
3. Pemain melihat iklan yang kamu jual di dalam kampung.
4. Pemain punya alasan kembali: karakter baru, nama sendiri, kampung yang ramai.

**Yang sudah ada:** kampung, siang-malam, 5 warga dan Mang Ade, nongkrong, tidur, simpan otomatis, 13 karakter, slot iklan, kontrol HP.
**Yang belum:** misi, uang, kerja serabutan, suara kampung, pilih karakter, hosting, pemain lain.

## 2. Mode cerita: 7 bab dalam 14 hari

Kontrakan Rp600.000 jatuh tempo di hari 14. Tiap bab 2 hari game, sekitar 8-10 menit, dan berakhir dengan kejadian yang bikin penasaran.

| Bab | Judul | Misi utama | Kejadian penutup | Kerja baru |
|---|---|---|---|---|
| 1 | Lima Menit Lagi | Bangun, bayar utang kopi Teh Lilis dengan antar galon | Bu Imas menempel tagihan di pintu | Angkat galon |
| 2 | Info dari Pos | Nongkrong sampai malam demi info kerja dari Bang Jek | Info itu benar, tapi jamnya salah | Jaga parkir |
| 3 | Seragam Ayam | Kerja di kandang, tangkap ayam yang lepas | Dodi lewat naik mobil saat kamu bau kandang | Kandang ayam |
| 4 | Kemeja Pinjaman | Kumpulkan kemeja, sepatu, dan ongkos wawancara dari warga | Pesan masuk: "Selamat, Anda diterima" | Cuci motor |
| 5 | Diterima Kerja | Datangi kantor dan sadari itu penipuan, lalu peringatkan warga | Uang tabungan nyaris ludes | Antar pesanan |
| 6 | Hajatan RT | Pilih kerja dibayar atau bantu hajatan. Dua-duanya ada akibatnya | Dodi mengaku sudah di-PHK sejak bulan lalu | Kuli angkut |
| 7 | Hari Keempat Belas | Kejar sisa uang seharian | Bu Imas mengetuk pintu | Semua terbuka |

Lima ending tetap seperti rencana lama. Pengungkapan Dodi jadi inti cerita: orang yang selama ini jadi pembanding ternyata sama-sama sedang mencari kerja.

**Aturan supaya tidak buntu:** uang habis tidak membuat game over. Selalu ada kerja kecil atau tetangga yang membantu, tapi ending-nya terpengaruh.

## 3. Bentuk misi

Setiap misi memakai pola yang sama: **ngobrol, jalan, mini game, akibat.**

| Jenis | Contoh | Hadiah |
|---|---|---|
| Misi cerita (3-4 per bab) | Antar galon, cari kemeja | Uang, bab berikutnya |
| Permintaan warga (12 total) | Cari kucing Pak RT, betulkan lampu gang | Nama baik, karakter |
| Harian (3 acak) | "Antar 5 galon", "Nongkrong sampai jam 21" | Koin kampung |

- Penanda arah dan jarak sudah ada, tinggal dihubungkan ke misi.
- Pilihan jawaban 2-3 opsi di momen penting, dan diingat sampai ending.
- Semua mini game bisa dimainkan satu jempol di HP dan boleh dilewati setelah gagal dua kali.

## 4. Voice over

| Bagian | Perkiraan baris | Perkiraan karakter huruf |
|---|---|---|
| Cerita 7 bab | 126 | 11.300 |
| Obrolan pos dan sapaan warga | 40 | 2.400 |
| **Total** | **166** | **sekitar 13.700** |

**Sumber suara: campuran, gratis**

| Sumber | Dipakai untuk | Masuk versi rilis beriklan? |
|---|---|---|
| Google AI Studio (Generate speech) | Semua suara yang masuk game | Ya. Google tidak mengklaim hasilnya. Cek ulang syaratnya sebelum rilis |
| ElevenLabs gratis | Coba-coba gaya dan pengisi sementara | Tidak. Paket gratis melarang pemakaian komersial |
| ElevenLabs berbayar 1 bulan | Cadangan kalau ada tokoh yang tidak cocok di Google | Ya, untuk yang dibuat selama berlangganan |

- Satu tokoh satu sumber dan satu nama suara, dicatat di tabel naskah. Kalau dicampur dalam satu tokoh, suaranya terdengar seperti orang lain.
- Kerasnya suara disamakan otomatis saat dipasang, jadi beda sumber tidak terasa.
- Nama berkas: `bab_tokoh_nomor`, misalnya `b1_imas_01.wav`, disimpan di `audio/mentah/`. Berkas yang belum ada digantikan subtitle, jadi game tetap jalan.
- Kuota gratis bisa berubah, jadi rekaman dicicil per bab.
- Satu suara tetap per tokoh: Raka, Bang Jek, Mang Ade, Teh Lilis, Bu Imas, Pak RT, Dodi, Ibu (lewat telepon).
- Dialog dikunci dulu sebagai naskah dan kamu setujui, baru direkam. Mengubah naskah setelah rekaman berarti kuota terpakai dua kali.
- Baris yang menyebut nama pemain hanya berupa teks. Suaranya memakai "Bro", "Neng", atau "Nak", karena nama pemain tidak bisa direkam satu-satu.
- Selalu ada subtitle, tombol lewati, dan pengatur volume suara, musik, efek.
- Berkas suara dimuat per bab supaya HP tidak mengunduh semuanya di awal.

**Contoh naskah bab 1**

> **Bu Imas** (dari balik pintu): Raka? Ibu tahu kamu di dalam. Sandalmu ada dua-duanya.
> **Raka** (berbisik): Lima menit lagi, Bu. Lagi mikir masa depan.
> **Bu Imas**: Masa depanmu jatuh tempo empat belas hari lagi. Enam ratus ribu.

> **Teh Lilis**: Utang kopimu sudah satu halaman, lho. Mau bayar pakai uang atau pakai tenaga?
> **Raka**: Kalau pakai doa?
> **Teh Lilis**: Galonnya di belakang. Tiga rumah. Jangan digelindingin.

## 5. Karakter: unlock, ganti, dan nama

**Layar "Warga"** dari menu utama: karakter berdiri di teras kontrakan, geser untuk ganti, ketik nama di bawahnya.

| Karakter | Cara membuka |
|---|---|
| Pemuda kaus hijau, perempuan rambut kuncir | Terbuka dari awal |
| Perempuan berkerudung, bapak kemeja | Selesaikan bab 1 |
| Mang Ade (sarung) | 10 kali nongkrong |
| Bang Jek (topi hijau) | Selesaikan bab 2 |
| Teh Lilis | Lunasi utang warung |
| Pak RT (batik dan peci) | 6 permintaan warga |
| Dodi (kemeja kantor) | Selesaikan bab 6 |
| Bu Imas | Salah satu ending |
| Kostum warna dan aksesori | Koin kampung dari misi harian |

- Ganti karakter hanya mengubah penampilan. Tidak ada karakter yang lebih kuat, jadi tidak ada yang merasa dirugikan.
- Di cerita, tokoh utamanya tetap dipanggil dengan suara netral, siapa pun karakternya.
- Warga aslinya tetap muncul di kampung walau pemain memakai wajah yang sama.
- Karakter anak hanya jadi warga, tidak bisa dipilih.
- **Nama:** 3-12 huruf, ada tombol nama acak ("Juragan Galon", "Sultan Pos"), dan kata kasar ditolak. Pemain diingatkan agar tidak memakai nama lengkap asli.

## 6. Semua orang bisa masuk

Dibagi dua langkah, supaya rilis tidak menunggu bagian tersulit.

**Langkah A: main sendiri lewat link.** Buka link, pilih perangkat, isi nama, main. Progres tersimpan di browser. Ada "kode cadangan" untuk pindah perangkat tanpa akun.

**Langkah B: Kampung Ramai.** Pemain lain terlihat berjalan di kampung yang sama.

| Hal | Rancangan |
|---|---|
| Isi satu kampung | Maksimal 16 orang (laptop) dan 8 yang ditampilkan (HP) |
| Yang terlihat | Karakter, nama, gerakan, duduk nongkrong bareng |
| Komunikasi | Emote dan 12 kalimat siap pakai, misalnya "Ngopi, yuk". **Tidak ada chat bebas** |
| Cerita | Tetap milik masing-masing. Pemain lain tidak bisa mengganggu misi |
| Kalau koneksi putus | Game lanjut sendiri tanpa error |

Chat bebas sengaja ditiadakan: perlu moderasi terus-menerus dan pemainnya bisa anak-anak.

## 7. Iklan

| Slot | Letak | Kapan dilihat |
|---|---|---|
| Billboard jalan utama | Ruko | Setiap berangkat kerja |
| Spanduk pos ronda | Pos | Selama nongkrong, paling lama dilihat |
| Banner warung | Teh Lilis | Setiap bab |
| Kartu pembuka hari | Layar "Hari 3, Rabu" | Sekali per hari game, 3 detik, bisa dilewati |
| Sponsor misi harian | Papan pengumuman | Kalau pemain membuka misi |

- Iklan tidak pernah memotong dialog atau mini game.
- Semua slot berlabel "Iklan". Judi, pinjol ilegal, rokok, dan obat ditolak.
- **Laporan pengiklan:** tayang dihitung kalau terlihat jelas minimal 2 detik, ditambah klik, per hari. Tanpa nama pemain dan tanpa data pribadi.
- **Iklan Google** bisa ditambahkan belakangan, tetapi perlu disetujui Google dulu. Jangan dijadikan andalan di awal.

## 8. Rilis ke internet

```
Pemain -> Situs game (berkas statis)
              |-> Pencatat iklan (jumlah tayang dan klik)
              |-> Ruang kampung (posisi pemain, langkah B)
```

Pilihan yang kusarankan: **Cloudflare** untuk ketiganya, jadi hanya ada satu akun.

| Kebutuhan | Batas atau perkiraan |
|---|---|
| Berkas per file | Maksimal 25 MiB. Berkas terbesar sekarang di bawah 1 MB |
| Ruang kampung, paket gratis | Hitunganku cukup untuk sekitar 28 jam ruang aktif per hari. Lebih dari itu butuh paket berbayar mulai 5 dolar AS per bulan |

**Yang harus dikerjakan sebelum rilis**
- Layar muat dengan persentase dan tips.
- Halaman singkat: tentang, kredit (peta, gerak, tekstur), privasi, kontak iklan.
- Gambar dan judul yang muncul saat link dibagikan ke WhatsApp.
- Uji di minimal 3 HP asli: satu Android murah, satu Android menengah, satu iPhone.
- Tidak ada lagi suara dari ElevenLabs gratis di dalam game.

## 9. Tahap pengerjaan

| Tahap | Isi | Selesai kalau |
|---|---|---|
| 1. Mesin cerita | Dialog, pilihan, misi, uang, simpan, putar suara | Bab 1 tamat dari awal sampai akhir |
| 2. Karakter | Layar Warga, ganti karakter, nama, 4 karakter awal | Pilihan tetap ada setelah game ditutup |
| 3. **Rilis pertama** | Bab 1-2, hosting, pencatat iklan, optimasi HP | Temanmu bisa main dari link di HP-nya |
| 4. Bab 3-7 | Kerja baru, 5 ending, semua unlock, permintaan warga | Cerita tamat dengan semua ending |
| 5. Kampung Ramai | Pemain lain, emote, kalimat siap pakai | 16 orang di satu kampung tanpa macet |
| 6. Rutin | Misi harian, kostum, bab bonus | Bisa ditambah tanpa mengubah kode |

Rilis pertama sengaja di tahap 3. Kamu dapat angka pemain nyata untuk ditunjukkan ke pengiklan, dan bab berikutnya bisa disesuaikan dengan reaksi pemain.

## 10. Yang perlu dari kamu

| Kapan | Apa |
|---|---|
| Tahap 1 | Baca dan setujui naskah bab 1-2 |
| Tahap 1 | Rekam suara di Google AI Studio dari naskah yang kusiapkan, simpan ke `audio/mentah/` |
| Tahap 3 | Akun Cloudflare milikmu. Kamu yang masuk sendiri, jangan kirim password ke siapa pun |
| Tahap 3 | Nomor atau email untuk pemasang iklan, dan nama domain kalau mau alamat sendiri |

## 11. Risiko

| Risiko | Cara mengatasinya |
|---|---|
| Muat lama lalu pemain pergi | Unduhan bertahap dan batas 3 MB |
| Berat di HP murah | Mode HP sudah ada, tetap diuji di HP asli sebelum rilis |
| Pemain curang mengubah uang atau unlock | Dibiarkan, karena tidak merugikan orang lain. Papan peringkat tidak dibuat |
| Tayangan iklan dipalsukan | Batasi hitungan per pemain per hari dan buang lonjakan aneh |
| Kampung sepi saat pemain sedikit | Warga komputer tetap berjalan, ruang digabung otomatis |
| Naskah terasa mengejek pengangguran | Humor diarahkan ke situasi. Raka selalu punya harga diri |

Peta: © OpenStreetMap contributors (ODbL). Tulisan ini wajib ada di dalam game.
