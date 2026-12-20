# ORBITAL SERVER

Katalog proyek (AI, bot, scripts, tools) bertema cyberpunk. Situs statis: HTML, CSS, JavaScript. Tanpa login, tanpa backend, tanpa API key.

## Struktur
- `index.html` : struktur halaman
- `style.css` : desain, warna, layout, animasi
- `script.js` : kategori, daftar proyek, pencarian, profil proyek
- `assets/` : background, icons, images (dari Canva)

## Cara mengubah
- Link Discord: isi `DISCORD_URL` di bagian atas `script.js`.
- Tambah proyek: tambah satu blok di daftar `PROJECTS` di `script.js`.
- Latar dari Canva: simpan sebagai `assets/background/bg.jpg`, lalu di `style.css` ganti `--bg-image: none;` menjadi `--bg-image: url("assets/background/bg.jpg");`
- Rating komunitas belum aktif (butuh backend), tampil sebagai "segera hadir".

## Aturan
- Folder ini terpisah dari `~/botwa`. Jangan taruh file web di folder bot.
- Jangan taruh kunci API atau data pribadi di file web.

## Catatan perubahan
- v0.1: halaman utama, kategori, pencarian, profil proyek, tombol Discord.
- v0.2: daftar proyek dikosongkan (belum ada yang dipublikasikan).

## Tema siang dan malam (v0.3)
- File `tema.js` mengatur warna otomatis berdasarkan jam di perangkat pengunjung.
- Siang (06.00 sampai 21.59): hijau muda di atas dasar hijau gelap.
- Malam (22.00 sampai 05.59): hitam dan abu-abu.
- Tombol di header memutar mode: Otomatis, Siang, Malam.
- Ubah jam malam lewat `MALAM_MULAI` dan `MALAM_SELESAI` di `tema.js`. Ubah warna di `style.css` (blok `:root` dan `:root[data-tema="malam"]`).

### Changelog
- v0.3: tema otomatis siang/malam.

## Nama dan logo (v0.4)
- Nama web: ORBITAL SERVER. Logo ada di `assets/images/` (logo.png asli, logo-mark.png untuk header, favicon.png untuk tab browser).
- Ganti logo: timpa file `logo-mark.png` dan `favicon.png` dengan nama yang sama.
- Catatan: kalau logo memakai elemen bawaan Canva, cek aturan lisensi Canva sebelum didaftarkan sebagai merek dagang.
- v0.4: nama dan logo ORBITAL SERVER.

## Tema 4 waktu (v0.5)
- Pagi 06.00-10.59: hijau. Siang 11.00-14.59: oranye. Sore 15.00-21.59: kuning senja. Malam 22.00-05.59: hitam abu-abu.
- Ubah jam di fungsi `tema()` di `tema.js`. Ubah warna di `style.css` (blok `:root[data-tema="..."]`).
- Tombol tema di header memutar: Auto, Pagi, Siang, Sore, Malam.
