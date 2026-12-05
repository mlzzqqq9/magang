# Setup magang.web.id di Antigravity

Paket ini berisi source project Astro 6.4.8 untuk 29 halaman, termasuk program, portofolio, blog, dokumen PKL, kontak, dan formulir WhatsApp.

## Buka proyek

1. Ekstrak `magang-web-id-astro.zip`.
2. Di Antigravity, buka atau tambahkan folder hasil ekstrak `magang-web-id` sebagai proyek lokal. Pilih folder yang langsung berisi `package.json`, bukan folder induk hasil ekstrak.
3. Gunakan Node.js 24 LTS. Versi Astro di paket ini juga mendukung Node.js 22 mulai 22.12.0 dan membutuhkan npm 9.6.5 atau lebih baru.
4. Buka terminal pada folder proyek. Jalankan perintah berikut.

```sh
node -v
npm -v
npm ci
npm run dev
```

Buka [http://localhost:4321](http://localhost:4321) atau alamat yang dicetak oleh terminal. Tekan `Ctrl+C` untuk menghentikan dev server.

Bila PowerShell menolak menjalankan `npm.ps1`, gunakan Command Prompt pada folder yang sama atau jalankan `npm.cmd ci` dan `npm.cmd run dev`. Jika `node` belum dikenali setelah instalasi Node.js, tutup dan buka kembali terminal.

## Cek build sebelum publikasi

```sh
npm run build
npm run preview
```

Gunakan URL yang muncul dari `npm run preview`. Folder `dist/` adalah hasil build yang diunggah ke hosting statis. Perintah build untuk hosting adalah `npm run build` dengan direktori output `dist`. Untuk mengubah origin kanonis, periksa properti `site` di `astro.config.mjs`. Konfigurasi sekarang memakai `https://magang.web.id`.

Setelah hosting dan DNS domain aktif, periksa akses publik ke beranda dan halaman `/program/`, `/portofolio/`, serta `/daftar/`. Verifikasi juga `/robots.txt` dan `/sitemap.xml`, kemudian kirim sitemap domain ke Google Search Console.

## Letak file yang sering diedit

| File atau folder | Isi |
| --- | --- |
| `src/content.ts` | Data brand, penulis, alamat, WhatsApp, enam bidang magang, dan FAQ |
| `src/portal.ts` | Isi artikel, simulasi proyek portofolio, dan katalog dokumen |
| `src/pages/` | Halaman dan rute |
| `src/styles/` | Warna, tata letak, dan tampilan responsif |
| `public/template/` | File checklist, logbook, dan kerangka laporan |
| `astro.config.mjs` | Konfigurasi Astro dan domain kanonis |

Untuk menjalankan pemeriksaan melalui agent Antigravity, salin isi `PROMPT-ANTIGRAVITY.txt` setelah membuka folder proyek.

Rujukan resmi [Google Antigravity](https://antigravity.google/docs/getting-started?tab=ide) dan [Astro Develop and build](https://v6.docs.astro.build/en/develop-and-build/).
