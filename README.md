# magang.web.id

Website Astro statis untuk pengajuan magang dan PKL di Kota Malang. Data program, penulis, alamat, dan kontak dikelola di `src/content.ts`. Katalog portofolio, artikel, dan daftar template dikelola di `src/portal.ts`. Berkas unduhan berada di `public/template/`.

## Menjalankan proyek

Gunakan Node 22.12 atau versi yang lebih baru dalam lini LTS aktif.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

Publikasikan direktori `dist/` ke hosting statis. Domain kanonis disetel ke `https://magang.web.id` di `astro.config.mjs`. Konfigurasi hosting dan DNS domain perlu disiapkan pada akun pengelolanya. Setelah domain aktif, verifikasi properti di Search Console dan kirim `sitemap.xml`. Lampiran analisis mencatat jejak halaman lama, sehingga periksa URL lama, laporan tindakan manual dan masalah keamanan sebelum memutuskan pengalihan per halaman.

## Keputusan editorial

| Rujukan | Temuan yang dipakai |
| --- | --- |
| [PKL di Saka](https://www.pkldisaka.id/) | Pembahasan PKL per jurusan memperjelas kebutuhan siswa. Situs ini menggunakan halaman program dan contoh tugas yang dapat dibahas sebelum pengajuan. |
| [GLS Academy](https://glsacademy.id/tempat-pkl-magang-prakerin-di-malang/) | Pencarian program lokal perlu jalur kontak, informasi alamat, dan rincian peserta. |
| [Gemilang Training](https://www.gemilangtraining.my.id/) | Calon peserta lintas kota perlu kejelasan lokasi penempatan. Situs ini memiliki panduan luar kota dengan lokasi tunggal di Malang. |
| [Jobstreet](https://id.jobstreet.com/id/magang-intern-jobs/in-Malang-Jawa-Timur) | Halaman listing membantu pengguna membandingkan banyak lowongan. Situs ini berfokus pada informasi dan pengajuan program yang spesifik. |

Referensi desain adalah [EduNest](https://www.behance.net/gallery/235574255/Education-Website-Landing-Page-Design) untuk tipografi tebal dan palet ungu cerah serta [PlayLearn](https://www.behance.net/gallery/246967533/PlayLearn-Interactive-Education-Landing-Page) untuk bentuk membulat dan aksen kontras. Foto beranda adalah ilustrasi.

Formulir merangkai pesan di perangkat peserta dan membuka WhatsApp agar peserta dapat meninjau lalu mengirimnya. Portofolio awal berisi simulasi proyek dan contoh hasil. Publikasi karya peserta memerlukan materi yang telah disetujui untuk dibagikan. Nama badan hukum, jadwal penerimaan, kuota, ketentuan biaya, mentor, dan dokumen akhir bisa ditambahkan setelah dikonfirmasi.
