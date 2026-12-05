export const portal = {
  program: { path: '/program/', label: 'Program Magang' },
  portofolio: { path: '/portofolio/', label: 'Portofolio' },
  panduan: { path: '/panduan/', label: 'Panduan' },
  blog: { path: '/blog/', label: 'Blog' },
  dokumen: { path: '/dokumen-pkl/', label: 'Dokumen PKL' },
  aktivitas: { path: '/aktivitas-magang/', label: 'Aktivitas Magang' },
  kontak: { path: '/kontak/', label: 'Kontak' },
};
export const crumb = ({ label, path }: { label: string; path: string }) => [label, path];

export const projects = [
  {
    bidang: 'rpl',
    slug: 'prototipe-form-pendaftaran',
    title: 'Landing Page Katalog Seminar Kit & Form Order',
    category: 'Divisi Digital Marketing · Website',
    intro: 'Membangun halaman katalog paket souvenir corporate yang cepat diakses dari ponsel dan terhubung ke WhatsApp.',
    brief:
      'Tim Digital Marketing membutuhkan halaman katalog khusus paket seminar kit perusahaan agar calon klien B2B bisa melihat pilihan item, estimasi jumlah minimum, dan langsung meminta penawaran harga dari ponsel.',
    process: [
      'Susun struktur halaman semantik (H1–H3) dan daftar spesifikasi paket souvenir.',
      'Buat tampilan responsif yang ringan dan rapi pada layar ponsel maupun desktop.',
      'Uji validasi formulir permintaan penawaran, tombol WhatsApp, dan skor kecepatan halaman.',
    ],
    output: 'Halaman landing page responsif, daftar skenario uji form, serta catatan optimasi PageSpeed.',
    evidence: [
      'Tangkapan tampilan mobile dan desktop dengan perbandingan skor kecepatan muat.',
      'Skenario uji formulir yang memastikan data nama instansi, jumlah order, dan jenis paket terkirim rapi.',
    ],
    sample: {
      label: 'Contoh skenario uji halaman katalog',
      head: ['Skenario', 'Hasil yang diharapkan'],
      rows: [
        ['Jumlah order kosong', 'Pesan wajib diisi muncul'],
        ['Klik tombol minta penawaran', 'Pesan WhatsApp otomatis terisi nama paket'],
        ['Akses layar 375px (ponsel)', 'Grid produk rapi tanpa geser horizontal'],
      ],
    },
  },
  {
    bidang: 'perkantoran',
    slug: 'rekap-arsip-digital',
    title: 'Sistem Rekap Order & QC Packaging Corporate',
    category: 'Divisi Produksi · Administrasi',
    intro: 'Pengelolaan register pesanan souvenir corporate, checklist quality control (QC), dan arsip surat jalan.',
    brief:
      'Divisi Produksi menangani puluhan pesanan merchandise corporate dalam satu bulan. Diperlukan sistem pencatatan spreadsheet dan penamaan arsip surat jalan agar status produksi setiap klien mudah dilacak.',
    process: [
      'Buat konvensi kode order dan penamaan berkas invoice serta surat jalan.',
      'Susun kolom status mulai dari persiapan bahan, sablon/grafir, QC, packaging, hingga kirim.',
      'Uji pencarian cepat berdasarkan nama instansi dan tenggat pengiriman.',
    ],
    output: 'Template register order produksi, checklist QC packaging, dan rekap pengiriman mingguan.',
    evidence: [
      'Contoh entri pelacakan order lengkap dengan penanggung jawab dan status QC.',
      'Struktur folder arsip digital bulanan yang konsisten dan mudah dilanjutkan staf lain.',
    ],
    sample: {
      label: 'Potongan register order produksi (simulasi)',
      head: ['Kode Order', 'Jenis Souvenir', 'Status'],
      rows: [
        ['ORD-201', 'Seminar Kit 150 pcs', 'QC & Packaging'],
        ['ORD-202', 'Tumbler Grafir 80 pcs', 'Proses Produksi'],
        ['ORD-203', 'Gift Box Corporate', 'Terkirim & Diarsipkan'],
      ],
    },
  },
  {
    bidang: 'tkj',
    slug: 'topologi-jaringan-lab',
    title: 'Dokumentasi Jaringan Kantor & Backup Aset Studio',
    category: 'Operasional IT · Jaringan & Hosting',
    intro: 'Pemetaan jaringan lokal kantor, studio foto produk, serta SOP backup file desain dan website.',
    brief:
      'Ruang kerja Digital Marketing, studio DKV, dan area cetak label produksi membutuhkan koneksi stabil dan penyimpanan file bersama agar pengiriman aset foto produk tidak terhambat.',
    process: [
      'Petakan perangkat router, access point, PC kerja, dan printer label beserta IP/lokasinya.',
      'Susun urutan troubleshooting saat perangkat tidak terhubung jaringan atau printer macet.',
      'Buat jadwal backup rutin aset foto produk dan pengecekan status hosting/domain.',
    ],
    output: 'Diagram topologi jaringan kantor, inventaris perangkat IT, dan lembar troubleshooting.',
    evidence: [
      'Tabel inventaris perangkat dengan lokasi, fungsi, dan riwayat perawatan.',
      'Prosedur pemeriksaan konektivitas langkah demi langkah yang mudah diikuti tim.',
    ],
    sample: {
      label: 'Potongan lembar pemeriksaan IT',
      head: ['Perangkat', 'Pemeriksaan Rutin'],
      rows: [
        ['Router Utama', 'Cek kestabilan internet & pembagian bandwidth'],
        ['PC Studio Editing', 'Cek ruang penyimpanan & sinkronisasi backup'],
        ['Printer Label Produksi', 'Cek koneksi lokal & uji cetak resi'],
      ],
    },
  },
  {
    bidang: 'informatika',
    slug: 'dashboard-data-peminjaman',
    title: 'Dashboard Analitik SEO & Otomasi Data Katalog',
    category: 'Divisi Digital Marketing · Data & Web',
    intro: 'Pengolahan data performa pencarian Google Search Console menjadi ringkasan prioritas optimasi konten.',
    brief:
      'Tim Digital Marketing ingin mengetahui halaman produk souvenir mana yang mendapat impresi tinggi tetapi kliknya masih rendah, agar bisa segera dioptimasi judul dan deskripsinya.',
    process: [
      'Ekspor data kueri pencarian dan bersihkan baris duplikat atau kata kunci tidak relevan.',
      'Kelompokkan kata kunci berdasarkan kategori produk (tumbler, tote bag, seminar kit, gift set).',
      'Susun ringkasan metrik CTR, posisi rata-rata, dan daftar halaman prioritas perbaikan.',
    ],
    output: 'Dataset bersih, ringkasan 3 indikator SEO utama, serta rekomendasi optimasi on-page.',
    evidence: [
      'Daftar halaman berpotensi tinggi beserta rekomendasi perubahan meta title dan heading.',
      'Perbandingan metrik sebelum dan sesudah perbaikan struktur halaman.',
    ],
    sample: {
      label: 'Potongan ringkasan analitik (simulasi)',
      head: ['Indikator', 'Nilai'],
      rows: [
        ['Halaman produk diaudit', '24 halaman'],
        ['Peluang optimasi CTR', '8 halaman prioritas'],
        ['Kata kunci baru dipetakan', '35 kata kunci'],
      ],
    },
  },
  {
    bidang: 'bdp',
    slug: 'kalender-konten-katalog',
    title: 'Strategi Konten SEO & Katalog Souvenir Corporate',
    category: 'Divisi Digital Marketing · Marketing',
    intro: 'Perencanaan konten artikel dan media sosial untuk menjangkau panitia acara, HRD, dan instansi.',
    brief:
      'Untuk meningkatkan permintaan penawaran paket merchandise kantor, disusun rencana konten satu bulan yang menjawab pertanyaan utama calon pembeli seputar bahan, minimal order, dan lama produksi.',
    process: [
      'Riset profil calon pembeli B2B (panitia seminar, HRD, bagian pengadaan instansi).',
      'Tentukan topik artikel SEO dan konten media sosial dari tahap edukasi hingga ajakan konsultasi.',
      'Tetapkan indikator evaluasi seperti jangkauan, simpan konten, dan klik tombol WhatsApp.',
    ],
    output: 'Kalender konten bulanan, 3 naskah copywriting katalog, dan kerangka artikel SEO.',
    evidence: [
      'Contoh naskah deskripsi produk yang menonjolkan manfaat bagi acara corporate.',
      'Pemetaan alur konten dari tahap pengenalan hingga penawaran harga.',
    ],
    sample: {
      label: 'Potongan kalender konten bulanan',
      head: ['Hari', 'Topik Konten', 'Target Aksi'],
      rows: [
        ['Senin', 'Ide paket seminar kit hemat & elegan', 'Simpan & Bagikan'],
        ['Rabu', 'Proses grafir laser logo di tumbler', 'Kepercayaan (Trust)'],
        ['Jumat', 'Cara pesan & estimasi waktu produksi', 'Klik Konsultasi WA'],
      ],
    },
  },
  {
    bidang: 'dkv',
    slug: 'identitas-visual-acara',
    title: 'Foto Produk, Mockup Logo & Reels Merchandise Corporate',
    category: 'Divisi DKV / Multimedia',
    intro: 'Produksi aset visual lengkap satu lini paket souvenir: foto studio, mockup custom, dan video Reels.',
    brief:
      'Satu paket gift set perusahaan baru diluncurkan dan membutuhkan foto produk yang bersih, contoh mockup penerapan logo instansi, serta video pendek berdurasi 30 detik untuk Instagram Reels dan TikTok.',
    process: [
      'Siapkan konsep moodboard, properti foto, dan pengaturan pencahayaan studio.',
      'Ambil foto berbagai sudut produk serta klip video detail bahan dan kemasan.',
      'Edit foto, buat mockup logo klien, dan rangkai video Reels dengan tipografi yang jelas.',
    ],
    output: '6 foto produk high-res, 2 variasi mockup logo, dan 1 video pendek siap tayang.',
    evidence: [
      'Perbandingan foto mentah (before) dengan hasil color grading (after).',
      'Kesesuaian ukuran aset untuk katalog website (16:9), feed (4:5), dan Reels (9:16).',
    ],
    sample: {
      label: 'Spesifikasi aset produksi visual',
      head: ['Aset', 'Rasio', 'Kegunaan'],
      rows: [
        ['Foto Katalog Web', '16:9 / 4:3', 'Halaman produk website'],
        ['Desain Feed & Mockup', '4:5', 'Instagram & brosur PDF'],
        ['Video Produk Pendek', '9:16', 'Reels, TikTok & Shorts'],
      ],
    },
  },
];

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  items?: string[];
  tip?: string;
}

export interface Article {
  slug: string;
  category: string;
  title: string;
  description: string;
  thumbnail: string;
  thumbnailAlt: string;
  publishedAt: string;
  readTime: string;
  lead: string;
  sections: ArticleSection[];
  faqs: [string, string][];
  related: [string, string][];
}

export const articles: Article[] = [
  {
    slug: 'memilih-bidang-magang',
    category: 'Pilih Bidang',
    title: 'Cara Memilih Bidang Magang Sesuai Jurusan SMK dan Kuliah',
    description: 'Panduan mencocokkan jurusan, minat, dan target kompetensi sebelum memilih divisi magang atau PKL di Malang.',
    thumbnail: '/blog/memilih-bidang-magang.svg',
    thumbnailAlt: 'Ilustrasi panduan memilih bidang magang sesuai jurusan',
    publishedAt: '12 November 2026',
    readTime: '6 menit baca',
    lead: 'Memilih bidang magang yang tepat dimulai dari mencocokkan tiga hal: kompetensi wajib dari sekolah atau kampus, jenis pekerjaan harian yang ingin dikuasai, dan hasil portofolio yang bisa kamu bawa pulang untuk evaluasi akhir.',
    sections: [
      {
        id: 'target-belajar',
        heading: 'Mulai dari Target Kompetensi yang Bisa Dinilai',
        paragraphs: [
          'Sebelum mengajukan diri ke tempat PKL, tuliskan 2–3 kemampuan nyata yang ingin kamu buktikan saat periode magang berakhir. Misalnya, siswa RPL menargetkan mampu membuat landing page katalog yang responsif dan lulus uji form, sedangkan siswa Perkantoran menargetkan mampu mengelola sistem rekap order dan arsip digital.',
          'Di CV. Saudagar Kaya Abadi, pembagian tugas mengacu pada 3 divisi nyata: Digital Marketing, DKV/Multimedia, dan Produksi. Dengan mengetahui target belajarmu sejak awal, mentor bisa menempatkanmu pada lini tugas yang paling pas.',
        ],
        items: [
          'Cek daftar capaian pembelajaran atau rubrik penilaian dari guru pembimbing/dosen.',
          'Pilih minimal satu proyek konkret yang ingin kamu jadikan bahan laporan PKL.',
          'Sampaikan target tersebut saat konsultasi kuota melalui WhatsApp.',
        ],
        tip: 'Jangan memilih bidang hanya karena ikut teman. Bidang yang sesuai minat membuat proses belajar 3–6 bulan terasa jauh lebih ringan dan bermakna.',
      },
      {
        id: 'bandingkan-divisi',
        heading: 'Memahami Perbedaan Bidang yang Berdekatan',
        paragraphs: [
          'Banyak calon peserta bingung membedakan RPL dengan Informatika, atau BDP dengan DKV. Secara sederhana, di lingkungan kerja nyata, RPL dan Informatika sama-sama beririsan di Divisi Digital Marketing sisi website, namun Informatika lebih banyak menyentuh analitik data dan otomasi sistem.',
          'Sementara itu, BDP berfokus pada riset kata kunci, SEO, copywriting, dan strategi pemasaran produk souvenir corporate. Adapun DKV/Multimedia berfokus pada eksekusi visual seperti foto & video produk, desain mockup logo klien, serta konten media sosial.',
        ],
      },
      {
        id: 'konfirmasi-evaluasi',
        heading: 'Tanyakan Alur Pembimbingan dan Bentuk Evaluasi',
        paragraphs: [
          'Pastikan tempat magang yang kamu pilih benar-benar menyediakan pendampingan, bukan sekadar memberi pekerjaan tanpa arahan. Tanyakan siapa pembimbing lapangannya, bagaimana jadwal evaluasi mingguan, dan apakah karya yang kamu buat boleh dicantumkan sebagai portofolio.',
        ],
      },
    ],
    faqs: [
      ['Apakah siswa jurusan berbeda bisa daftar bersama dalam satu kelompok?', 'Bisa. Dalam satu sekolah, siswa RPL, DKV, dan BDP dapat mengajukan PKL bersama dan nantinya akan ditempatkan sesuai divisinya masing-masing.'],
      ['Bagaimana jika saya belum terlalu mahir secara teknis?', 'Tidak masalah. Selama memiliki kemauan belajar yang kuat, akan ada masa onboarding dan bimbingan bertahap dari mentor divisi.'],
    ],
    related: [
      ['Lihat enam pilihan jurusan magang', '/program/'],
      ['Pelajari panduan lengkap PKL', '/panduan/'],
    ],
  },
  {
    slug: 'persiapan-berkas-pkl-smk',
    category: 'Administrasi',
    title: 'Checklist Persiapan Berkas PKL untuk Siswa SMK Sebelum Mendaftar',
    description: 'Daftar lengkap berkas, surat pengantar, jadwal sekolah, dan hal yang wajib dikonfirmasi sebelum mengajukan PKL.',
    thumbnail: '/blog/persiapan-berkas-pkl-smk.svg',
    thumbnailAlt: 'Ilustrasi checklist persiapan berkas PKL siswa SMK',
    publishedAt: '10 November 2026',
    readTime: '5 menit baca',
    lead: 'Untuk pengajuan awal PKL, kamu belum perlu langsung mengirim banyak dokumen fisik. Cukup siapkan nama sekolah, jurusan, jumlah siswa, serta tanggal mulai dan selesai untuk cek kuota. Setelah kuota dikonfirmasi, barulah urus surat pengantar resmi dari sekolah.',
    sections: [
      {
        id: 'format-tenggat',
        heading: 'Konfirmasi Format Surat dan Tenggat ke Guru Pembimbing',
        paragraphs: [
          'Setiap SMK memiliki aturan administrasi yang sedikit berbeda. Beberapa sekolah menerbitkan surat pengantar per individu, sementara sekolah lain menggabungkan satu kelompok dalam satu surat resmi yang ditandatangani kepala sekolah atau Waka Humas.',
          'Catat juga apakah sekolah mewajibkan surat balasan penerimaan (LoA) dari pihak DUDI sebelum tanggal tertentu agar proses administrasi tidak terburu-buru.',
        ],
        items: [
          'Salin tanggal mulai dan selesai PKL sesuai kalender resmi sekolah.',
          'Minta buku jurnal/logbook dan lembar penilaian dari koordinator PKL.',
          'Catat nomor kontak guru pembimbing untuk kebutuhan koordinasi dengan DUDI.',
        ],
      },
      {
        id: 'pesan-pengajuan',
        heading: 'Cara Menulis Pesan Pengajuan Awal yang Sopan dan Jelas',
        paragraphs: [
          'Saat menghubungi tim magang melalui WhatsApp, sampaikan salam, perkenalkan diri, sebutkan asal sekolah, jurusan, jumlah peserta, dan rencana periode magang dalam satu pesan yang rapi. Hindari mengirim pesan terpotong-potong seperti hanya mengetik "P" atau "Permisi".',
        ],
        tip: 'Gunakan halaman Daftar Magang di magang.web.id untuk menyusun format pesan WhatsApp pengajuan secara otomatis dan rapi.',
      },
      {
        id: 'simpan-konfirmasi',
        heading: 'Tindak Lanjut Setelah Kuota Disetujui',
        paragraphs: [
          'Begitu pihak DUDI mengonfirmasi ketersediaan kuota, segera laporkan ke guru pembimbing agar surat pengantar resmi diterbitkan. Simpan jadwal hari pertama masuk, alamat lokasi di Cemorokandang Malang, serta aturan pakaian kerja yang berlaku.',
        ],
      },
    ],
    faqs: [
      ['Kapan waktu terbaik mengajukan PKL untuk siswa SMK?', 'Sebaiknya 1–2 bulan sebelum tanggal mulai PKL agar kuota divisi masih tersedia dan pengurusan surat dari sekolah lebih leluasa.'],
      ['Apakah perlu membawa laptop sendiri saat PKL?', 'Untuk divisi Digital Marketing dan DKV/Multimedia sangat disarankan membawa laptop pribadi agar proses belajar dan praktik lebih leluasa.'],
    ],
    related: [
      ['Unduh template checklist berkas PKL', '/dokumen-pkl/'],
      ['Lihat panduan jalur siswa SMK', '/tempat-pkl-malang/'],
    ],
  },
  {
    slug: 'menyiapkan-portofolio-magang',
    category: 'Portofolio',
    title: 'Cara Menyiapkan Portofolio Magang dari Proyek Sekolah atau Kuliah',
    description: 'Langkah menyusun portofolio magang dari tugas kelas dengan menampilkan masalah, peran pribadi, proses, dan hasil.',
    thumbnail: '/blog/menyiapkan-portofolio-magang.svg',
    thumbnailAlt: 'Ilustrasi menyiapkan portofolio magang dari proyek sekolah',
    publishedAt: '8 November 2026',
    readTime: '6 menit baca',
    lead: 'Kamu tidak harus sudah pernah bekerja untuk memiliki portofolio magang yang meyakinkan. Pilih 2 hingga 3 proyek terbaik dari tugas sekolah atau kuliah, lalu jelaskan tujuan proyek, bagian yang kamu kerjakan, serta hasil akhirnya secara ringkas.',
    sections: [
      {
        id: 'pilih-karya',
        heading: 'Pilih Karya yang Relevan dengan Divisi Tujuan',
        paragraphs: [
          'Sesuaikan isi portofolio dengan bidang yang kamu lamar. Jika mendaftar ke Divisi DKV/Multimedia, tampilkan desain poster, foto produk, atau cuplikan video pendek beserta konsep singkatnya. Jika mendaftar ke Divisi Digital Marketing (RPL/Informatika/BDP), tampilkan tautan website, contoh artikel, atau desain kalender konten.',
          'Untuk jurusan Perkantoran atau TKJ, portofolio dapat berupa tangkapan layar template spreadsheet arsip yang rapi, diagram topologi jaringan, atau laporan praktikum troubleshooting.',
        ],
      },
      {
        id: 'jelaskan-kontribusi',
        heading: 'Tuliskan Peranmu Sebelum Menambahkan Gambar',
        paragraphs: [
          'Mentor lebih menghargai penjelasan proses daripada sekadar tumpukan gambar tanpa konteks. Tuliskan satu paragraf singkat di bawah tiap karya yang menjelaskan: apa masalahnya, apa peranmu dalam tim, tools apa yang dipakai, dan apa hasil akhirnya.',
        ],
        items: [
          'Ringkas tujuan proyek dalam 1–2 kalimat yang mudah dipahami.',
          'Sebutkan secara jujur bagian mana yang kamu kerjakan sendiri.',
          'Sertakan 1–2 tangkapan layar paling jelas atau tautan demo yang aktif.',
        ],
      },
      {
        id: 'cek-akses',
        heading: 'Periksa Izin Akses Tautan Sebelum Dikirim',
        paragraphs: [
          'Jika portofoliomu disimpan di Google Drive, Notion, Canva, atau GitHub, selalu uji buka tautannya melalui jendela penyamaran (incognito) di browser. Pastikan pengaturan berbagi sudah diubah ke "Siapa saja yang memiliki link dapat melihat" agar mentor tidak terkendala meminta akses.',
        ],
      },
    ],
    faqs: [
      ['Apakah wajib punya portofolio untuk mendaftar PKL SMK?', 'Tidak selalu wajib, namun memiliki 1–2 contoh hasil tugas sekolah menjadi nilai tambah besar agar mentor bisa memetakan kemampuan awalmu.'],
      ['Format file apa yang paling aman untuk mengirim portofolio?', 'PDF ringkas (maksimal 5–10 MB) atau satu tautan web/Google Drive yang terorganisir rapi.'],
    ],
    related: [
      ['Lihat contoh portofolio & proyek per jurusan', '/portofolio/'],
      ['Bandingkan bidang magang yang tersedia', '/program/'],
    ],
  },
  {
    slug: 'menulis-logbook-magang',
    category: 'Selama Magang',
    title: 'Cara Menulis Logbook Magang yang Rapi dan Mudah Ditinjau Pembimbing',
    description: 'Panduan mengisi jurnal atau logbook harian magang agar proses belajar tercatat jelas dan mudah dijadikan laporan akhir.',
    thumbnail: '/blog/menulis-logbook-magang.svg',
    thumbnailAlt: 'Ilustrasi cara menulis logbook harian magang',
    publishedAt: '5 November 2026',
    readTime: '5 menit baca',
    lead: 'Isi logbook setiap hari selama 5–10 menit sebelum jam pulang kerja. Catat tanggal, tugas yang dikerjakan, hasil konkret yang dicapai, kendala yang ditemui, serta tindak lanjut agar di akhir periode kamu tidak kebingungan saat menyusun laporan PKL.',
    sections: [
      {
        id: 'hindari-kalimat-umum',
        heading: 'Hindari Kalimat Terlalu Umum, Catat Hasil Konkret',
        paragraphs: [
          'Kesalahan paling sering anak PKL adalah menulis catatan seperti "Membantu desain" atau "Mengerjakan website" selama berminggu-minggu. Catatan seperti ini sulit dinilai oleh guru pembimbing maupun mentor lapangan.',
          'Biasakan menulis secara spesifik, misalnya: "Memotret 5 varian tumbler stainless untuk katalog corporate dan mengedit pencahayaan di Photoshop (5 foto selesai)" atau "Melakukan riset 15 kata kunci kategori seminar kit Malang dan menyusun kerangka artikel SEO".',
        ],
        tip: 'Logbook yang ditulis spesifik setiap hari otomatis menjadi draf mentah Bab Pelaksanaan pada laporan PKL akhirmu.',
      },
      {
        id: 'catat-kendala',
        heading: 'Sertakan Kendala dan Cara Mengatasinya',
        paragraphs: [
          'Mencatat kendala bukanlah tanda kelemahan, melainkan bukti bahwa kamu benar-benar belajar memecahkan masalah di dunia kerja. Tuliskan kendala apa yang muncul, langkah apa yang kamu coba, dan masukan apa yang diberikan mentor.',
        ],
        items: [
          'Cantumkan nama file atau tautan hasil kerja jika diperbolehkan.',
          'Catat revisi atau umpan balik dari pembimbing untuk perbaikan besok.',
          'Lampirkan foto dokumentasi kegiatan seperlunya untuk kebutuhan laporan.',
        ],
      },
      {
        id: 'rekap-mingguan',
        heading: 'Buat Ringkasan Evaluasi Mingguan',
        paragraphs: [
          'Setiap hari Jumat sore, luangkan waktu merangkum pencapaian penting selama satu minggu. Ringkasan ini sangat membantu saat sesi evaluasi mingguan bersama mentor di CV. Saudagar Kaya Abadi.',
        ],
      },
    ],
    faqs: [
      ['Apakah ada template logbook siap pakai?', 'Ya, kamu bisa mengunduh template logbook harian format CSV (bisa dibuka di Excel/Google Sheets) secara gratis di halaman Dokumen PKL.'],
      ['Bagaimana jika sekolah sudah menyediakan buku jurnal cetak?', 'Tetap gunakan buku jurnal resmi sekolah, namun menyimpan salinan digital di Google Sheets sangat disarankan sebagai cadangan saat menulis laporan akhir.'],
    ],
    related: [
      ['Unduh template logbook & dokumen PKL', '/dokumen-pkl/'],
      ['Lihat gambaran aktivitas magang harian', '/aktivitas-magang/'],
    ],
  },
  {
    slug: 'menyesuaikan-magang-dengan-kalender-kuliah',
    category: 'Untuk Mahasiswa',
    title: 'Cara Menyesuaikan Jadwal Magang dengan Kalender Kuliah',
    description: 'Strategi memetakan jadwal kuliah, UTS/UAS, target SKS, dan periode magang mahasiswa di Kota Malang.',
    thumbnail: '/blog/menyesuaikan-magang-dengan-kalender-kuliah.svg',
    thumbnailAlt: 'Ilustrasi menyesuaikan jadwal magang dengan kalender kuliah',
    publishedAt: '2 November 2026',
    readTime: '5 menit baca',
    lead: 'Mahasiswa yang ingin magang perlu memetakan kalender akademik sejak jauh hari: cek tanggal UTS/UAS, minimal durasi jam atau bulan dari prodi, serta tenggat pengumpulan nilai agar kegiatan magang berjalan selaras tanpa mengganggu kuliah.',
    sections: [
      {
        id: 'hitung-durasi',
        heading: 'Hitung Kebutuhan Jam dan Minggu dari Kampus',
        paragraphs: [
          'Setiap kampus memiliki ketentuan berbeda — ada program magang 1–2 bulan saat libur semester, ada pula program magang konversi SKS selama 4–6 bulan. Hitung hari libur nasional dan jadwal wajib kampus agar total jam kehadiran tetap terpenuhi.',
        ],
      },
      {
        id: 'siapkan-opsi-jadwal',
        heading: 'Sampaikan Periode Utama dan Alternatif Saat Mendaftar',
        paragraphs: [
          'Saat menghubungi tim magang CV. Saudagar Kaya Abadi, jelaskan secara terbuka jika ada satu atau dua hari tertentu kamu wajib hadir bimbingan di kampus. Komunikasi transparan sejak awal memudahkan penyusunan jadwal proyek.',
        ],
        items: [
          'Tandai tanggal ujian, seminar proposal, atau praktikum wajib kampus.',
          'Konfirmasi dokumen penilaian dari prodi sebelum hari pertama masuk.',
          'Diskusikan kesesuaian topik magang dengan mata kuliah atau tugas akhir.',
        ],
      },
      {
        id: 'kelola-energi',
        heading: 'Menjaga Ritme Kerja dan Kuliah',
        paragraphs: [
          'Gunakan sistem manajemen tugas harian agar pekerjaan magang selesai pada jam kerja (08.00–16.00 WIB) sehingga sore dan malam hari tetap bisa dipakai untuk istirahat atau menyelesaikan kewajiban akademik.',
        ],
      },
    ],
    faqs: [
      ['Apakah mahasiswa dari luar Malang bisa magang di CV. Saudagar Kaya Abadi?', 'Bisa sekali. Banyak mahasiswa dari luar kota yang menjalani magang onsite di Cemorokandang, Malang selama periode liburan atau semester konversi.'],
      ['Apakah bisa meminta tanda tangan dosen pembimbing lapangan dan stempel resmi?', 'Ya, kami memfasilitasi pengisian lembar penilaian resmi kampus, tanda tangan pembimbing industri, serta sertifikat selesai magang.'],
    ],
    related: [
      ['Lihat panduan magang khusus mahasiswa', '/tempat-magang-malang/'],
      ['Baca panduan untuk peserta luar kota', '/panduan-peserta-luar-kota/'],
    ],
  },
  {
    slug: 'mengenal-divisi-digital-marketing-souvenir',
    category: 'Digital Marketing',
    title: 'Belajar Website, SEO & Marketing Nyata di Industri Souvenir Corporate',
    description: 'Intip apa saja yang dipelajari anak PKL di Divisi Digital Marketing CV. Saudagar Kaya Abadi: dari website hingga SEO.',
    thumbnail: '/blog/mengenal-divisi-digital-marketing-souvenir.svg',
    thumbnailAlt: 'Ilustrasi divisi digital marketing website dan SEO souvenir',
    publishedAt: '29 Oktober 2026',
    readTime: '6 menit baca',
    lead: 'Di industri penyediaan souvenir dan merchandise corporate, sebagian besar calon klien B2B mencari vendor melalui mesin pencari Google. Karena itu, Divisi Digital Marketing menjadi ujung tombak yang memadukan website, SEO, dan strategi pemasaran.',
    sections: [
      {
        id: 'peran-website-b2b',
        heading: 'Mengapa Website dan SEO Sangat Penting di Bisnis Souvenir?',
        paragraphs: [
          'Berbeda dengan belanja impulsif, pengadaan seminar kit atau merchandise perusahaan dilakukan dengan riset. Panitia acara atau tim pengadaan biasanya mengetik kata kunci spesifik di Google untuk membandingkan katalog, kualitas cetak, dan kredibilitas vendor.',
          'Inilah alasan siswa RPL, Informatika, dan BDP yang magang di Divisi Digital Marketing belajar langsung bagaimana sebuah website bisnis dirancang agar tampil di halaman pertama Google dan meyakinkan calon klien.',
        ],
      },
      {
        id: 'kegiatan-nyata',
        heading: 'Aktivitas Nyata Peserta PKL di Divisi Digital Marketing',
        paragraphs: [
          'Selama magang, peserta tidak hanya membaca teori, melainkan mempraktikkan siklus digital marketing dari hulu ke hilir bersama mentor praktisi:',
        ],
        items: [
          'Riset kata kunci potensial berdasarkan jenis acara (rakor, bimtek, gathering, wisuda).',
          'Membangun dan memperbarui halaman katalog produk serta landing page yang cepat diakses.',
          'Menulis artikel edukatif berstandar SEO lengkap dengan struktur heading dan internal link.',
          'Memantau performa indeks dan klik halaman melalui Google Search Console.',
        ],
        tip: 'Skill SEO dan pengelolaan website bisnis adalah salah satu keahlian digital yang paling dicari perusahaan maupun agensi saat ini.',
      },
      {
        id: 'kolaborasi-divisi',
        heading: 'Kolaborasi Erat dengan Divisi DKV dan Produksi',
        paragraphs: [
          'Tim Digital Marketing selalu bekerja sama dengan Divisi DKV/Multimedia untuk mendapatkan foto & video produk terbaru, serta berkoordinasi dengan Divisi Produksi untuk memahami detail bahan, metode cetak (sablon, UV print, grafir laser), dan estimasi waktu pengerjaan.',
        ],
      },
    ],
    faqs: [
      ['Apakah siswa BDP harus bisa coding di Divisi Digital Marketing?', 'Tidak harus. Siswa BDP fokus pada riset keyword, copywriting, SEO konten, dan strategi pemasaran, sementara sisi coding website ditangani oleh rekan RPL/Informatika.'],
      ['Apakah ada kelas khusus SEO selama PKL?', 'Ya, kami mengadakan sesi pembelajaran dan kursus internal SEO agar peserta memahami konsep dasar hingga praktik optimasi langsung.'],
    ],
    related: [
      ['Lihat detail program PKL BDP', '/program/bdp/'],
      ['Lihat detail program PKL RPL', '/program/rpl/'],
    ],
  },
  {
    slug: 'tips-foto-video-produk-dkv-pkl',
    category: 'DKV & Multimedia',
    title: 'Tips Foto & Video Produk Souvenir untuk Anak PKL DKV dan Multimedia',
    description: 'Panduan praktis memotret dan merekam produk souvenir corporate agar terlihat profesional, tajam, dan siap tayang.',
    thumbnail: '/blog/tips-foto-video-produk-dkv-pkl.svg',
    thumbnailAlt: 'Ilustrasi tips foto dan video produk untuk anak PKL DKV',
    publishedAt: '25 Oktober 2026',
    readTime: '6 menit baca',
    lead: 'Foto dan video produk yang tajam membantu calon klien corporate melihat kualitas bahan souvenir sebelum memesan ratusan unit. Di Divisi DKV/Multimedia CV. Saudagar Kaya Abadi, kamu akan melatih teknik lighting, angle, hingga editing konten media sosial.',
    sections: [
      {
        id: 'persiapan-produk',
        heading: 'Persiapan Produk dan Kebersihan Area Studio',
        paragraphs: [
          'Langkah pertama sebelum menekan tombol shutter adalah memastikan produk bersih dari debu, sidik jari (terutama pada tumbler stainless atau pulpen metal), dan kerutan pada tote bag kain. Detail kecil ini menghemat banyak waktu saat proses retouching.',
        ],
        items: [
          'Siapkan kain microfiber untuk mengelap permukaan produk mengilap.',
          'Pilih latar belakang (background) yang kontras dengan warna produk.',
          'Gunakan properti pendukung secukupnya (seperti buku catatan atau meja kerja) agar produk tetap jadi fokus utama.',
        ],
      },
      {
        id: 'teknik-video-pendek',
        heading: 'Struktur Video Pendek Produk untuk Reels dan TikTok',
        paragraphs: [
          'Untuk konten media sosial, 3 detik pertama (hook) sangat menentukan apakah penonton akan melanjutkan menonton. Mulailah dengan transisi unboxing box souvenir, close-up detail grafir logo, lalu tunjukkan kegunaan produk dalam aktivitas kerja sehari-hari.',
        ],
        tip: 'Rekam beberapa variasi angle (wide, medium, close-up detail tekstur) dalam satu sesi agar proses editing jauh lebih cepat dan dinamis.',
      },
      {
        id: 'konsistensi-desain',
        heading: 'Menjaga Konsistensi Desain Mockup dan Katalog',
        paragraphs: [
          'Selain foto dan video, anak PKL DKV juga berlatih membuat mockup penerapan logo klien pada produk. Perhatikan skala proporsional logo dan area cetak realistis agar hasil produksi asli nantinya sama persis dengan pratinjau desain.',
        ],
      },
    ],
    faqs: [
      ['Apakah peralatan foto & video disediakan di lokasi PKL?', 'Peralatan studio dasar dan sampel produk souvenir tersedia di lokasi. Peserta juga boleh membawa kamera atau smartphone pribadi untuk latihan eksplorasi.'],
      ['Software desain dan editing apa yang sering digunakan?', 'Umumnya Adobe Photoshop, Illustrator, CorelDRAW, Figma, Canva, CapCut, dan Premiere Pro sesuai kebutuhan proyek.'],
    ],
    related: [
      ['Lihat detail program PKL DKV', '/program/dkv/'],
      ['Intip contoh portofolio proyek DKV', '/portofolio/identitas-visual-acara/'],
    ],
  },
  {
    slug: 'alur-kerja-divisi-produksi-merchandise',
    category: 'Divisi Produksi',
    title: 'Mengenal Alur Kerja Divisi Produksi & Packaging Souvenir Corporate',
    description: 'Pelajari bagaimana pesanan merchandise corporate diproses: dari penyiapan barang, QC, hingga packaging rapi.',
    thumbnail: '/blog/alur-kerja-divisi-produksi-merchandise.svg',
    thumbnailAlt: 'Ilustrasi alur kerja divisi produksi dan packaging souvenir',
    publishedAt: '21 Oktober 2026',
    readTime: '5 menit baca',
    lead: 'Di balik setiap paket seminar kit dan merchandise corporate yang sampai tepat waktu ke tangan klien, ada ketelitian Divisi Produksi. Memahami alur ini sangat berharga bagi peserta PKL, terutama jurusan Perkantoran/MPLB dan Administrasi.',
    sections: [
      {
        id: 'tahap-persiapan',
        heading: 'Dari Surat Perintah Kerja hingga Penyiapan Item',
        paragraphs: [
          'Setiap pesanan corporate yang masuk diverifikasi spesifikasinya: jenis produk, warna, jumlah unit, metode branding logo, dan tenggat pengiriman. Data ini dicatat rapi agar tidak terjadi kesalahan jumlah atau tertukar antar pesanan klien.',
        ],
      },
      {
        id: 'quality-control',
        heading: 'Pentingnya Quality Control (QC) Sebelum Packaging',
        paragraphs: [
          'Sebelum produk dimasukkan ke dalam box atau tas seminar kit, tim produksi melakukan pemeriksaan kualitas satu per satu. Tujuannya memastikan tidak ada cacat cetak, goresan, atau kelengkapan item yang terlewat.',
        ],
        items: [
          'Periksa ketajaman dan posisi logo hasil sablon, UV print, atau grafir laser.',
          'Pastikan seluruh komponen paket (misal pulpen, notebook, tumbler) lengkap dan berfungsi.',
          'Kemas dengan pelindung aman (bubble wrap/kardus tebal) untuk pengiriman dalam maupun luar kota.',
        ],
      },
      {
        id: 'dokumentasi-kirim',
        heading: 'Pelabelan, Surat Jalan, dan Arsip Pengiriman',
        paragraphs: [
          'Setelah dikemas rapi, setiap karton diberi label nama instansi dan nomor urut koli. Dokumen surat jalan dan foto serah terima diarsipkan secara digital sebagai bukti pengiriman yang akuntabel.',
        ],
      },
    ],
    faqs: [
      ['Apakah anak PKL di Divisi Produksi hanya angkat-angkat barang?', 'Tidak. Peserta belajar manajemen alur produksi, pencatatan order, standar QC corporate, administrasi surat jalan, serta pengemasan profesional.'],
      ['Jurusan apa yang cocok di Divisi Produksi & Administrasi?', 'Sangat cocok untuk siswa SMK Perkantoran (MPLB/OTKP), Tata Niaga, serta mahasiswa Administrasi Bisnis atau Manajemen Operasional.'],
    ],
    related: [
      ['Lihat detail program PKL Perkantoran', '/program/perkantoran/'],
      ['Pelajari panduan lengkap PKL di Saka', '/panduan/'],
    ],
  },
  {
    slug: 'etika-kerja-dan-komunikasi-anak-pkl',
    category: 'Karir & Etika',
    title: 'Etika Kerja dan Komunikasi Profesional untuk Anak PKL di DUDI',
    description: 'Kebiasaan sederhana soal ketepatan waktu, cara bertanya ke mentor, dan sikap kerja yang membuatmu unggul saat PKL.',
    thumbnail: '/blog/etika-kerja-dan-komunikasi-anak-pkl.svg',
    thumbnailAlt: 'Ilustrasi etika kerja dan komunikasi anak PKL',
    publishedAt: '17 Oktober 2026',
    readTime: '5 menit baca',
    lead: 'Kemampuan teknis bisa dilatih selama PKL, tetapi etika kerja dan sikap komunikasi langsung terlihat sejak hari pertama. Disiplin waktu, inisiatif bertanya dengan sopan, dan tanggung jawab atas tugas adalah kunci penilaian tinggi dari DUDI.',
    sections: [
      {
        id: 'disiplin-waktu',
        heading: 'Ketepatan Waktu dan Konfirmasi Kehadiran',
        paragraphs: [
          'Datang 10–15 menit sebelum jam kerja dimulai memberi waktu bagimu untuk menyiapkan laptop dan merapikan catatan tugas. Jika berhalangan hadir karena sakit atau keperluan sekolah, sampaikan izin jauh sebelumnya secara sopan kepada pembimbing lapangan.',
        ],
      },
      {
        id: 'cara-bertanya',
        heading: 'Cara Bertanya yang Efektif kepada Mentor',
        paragraphs: [
          'Jangan takut bertanya ketika menemui kendala, namun biasakan mencoba mencari tahu terlebih dahulu. Saat bertanya, jelaskan apa yang sudah kamu coba dan di bagian mana kamu mentok — cara ini membuat mentor lebih mudah membantu sekaligus melihat inisiatif belajarmu.',
        ],
        items: [
          'Siapkan catatan atau tangkapan layar kendala sebelum bertanya.',
          'Catat penjelasan mentor agar tidak menanyakan hal dasar yang sama berulang kali.',
          'Laporkan segera jika tugas sudah selesai atau jika ada potensi keterlambatan tenggat.',
        ],
      },
      {
        id: 'menjaga-kerahasiaan',
        heading: 'Menjaga Kerahasiaan Data dan Aset Perusahaan',
        paragraphs: [
          'Selama magang, kamu mungkin berinteraksi dengan data pesanan klien, harga penawaran, atau akun media sosial perusahaan. Selalu jaga kerahasiaan data tersebut dan minta izin terlebih dahulu sebelum mempublikasikan tangkapan layar pekerjaan ke portofolio pribadi.',
        ],
      },
    ],
    faqs: [
      ['Bagaimana aturan berpakaian saat PKL di CV. Saudagar Kaya Abadi?', 'Rapi, sopan, dan nyaman untuk bekerja (baju berkerah/seragam sekolah sesuai kesepakatan dan sepatu tertutup).'],
      ['Apakah etika kerja memengaruhi nilai akhir PKL?', 'Sangat besar. Di sebagian besar format penilaian sekolah dan kampus, aspek kedisiplinan, kerja sama tim, dan tanggung jawab memiliki bobot yang setara dengan skill teknis.'],
    ],
    related: [
      ['Baca panduan tata tertib PKL lengkap', '/panduan/'],
      ['Cara menulis logbook magang harian', '/blog/menulis-logbook-magang/'],
    ],
  },
  {
    slug: 'cara-membuat-laporan-pkl-rapi',
    category: 'Laporan PKL',
    title: 'Panduan Menyusun Laporan PKL yang Rapi, Terstruktur, dan Siap Dinilai',
    description: 'Struktur lengkap laporan PKL SMK & magang mahasiswa mulai dari profil perusahaan hingga lampiran bukti karya.',
    thumbnail: '/blog/cara-membuat-laporan-pkl-rapi.svg',
    thumbnailAlt: 'Ilustrasi panduan menyusun laporan PKL yang rapi',
    publishedAt: '12 Oktober 2026',
    readTime: '6 menit baca',
    lead: 'Laporan PKL yang baik tidak ditulis semalam sebelum dikumpulkan. Mulailah mencicil kerangka laporan sejak bulan kedua dengan memanfaatkan catatan logbook harian, profil DUDI, serta dokumentasi proyek yang kamu kerjakan.',
    sections: [
      {
        id: 'struktur-umum',
        heading: 'Kerangka Umum Laporan PKL dan Magang',
        paragraphs: [
          'Meski setiap sekolah dan kampus memiliki pedoman penulisan masing-masing, secara umum laporan PKL terdiri atas lima bagian inti: Pendahuluan, Profil DUDI (CV. Saudagar Kaya Abadi), Pelaksanaan Kegiatan per Divisi, Pembahasan Proyek/Hasil, dan Penutup beserta Lampiran.',
        ],
        items: [
          'Bab I: Latar belakang, tujuan PKL, serta waktu dan tempat pelaksanaan.',
          'Bab II: Gambaran umum perusahaan (bidang souvenir corporate & 3 divisi utama).',
          'Bab III: Uraian tugas harian, proyek yang dikerjakan, kendala, dan solusi.',
          'Lampiran: Salinan logbook, foto kegiatan, dan tangkapan layar hasil karya.',
        ],
      },
      {
        id: 'tips-penulisan',
        heading: 'Tips Agar Laporan Enak Dibaca Penguji',
        paragraphs: [
          'Gunakan bahasa Indonesia yang baku dan kalimat yang ringkas. Sertakan tabel ringkasan kegiatan atau diagram alur kerja agar penguji langsung memahami kontribusimu tanpa harus membaca paragraf panjang tanpa jeda.',
        ],
        tip: 'Unduh template Kerangka Laporan Magang di halaman Dokumen PKL sebagai acuan awal sebelum disesuaikan dengan format institusimu.',
      },
      {
        id: 'review-mentor',
        heading: 'Minta Tinjauan Pembimbing Sebelum Dijilid',
        paragraphs: [
          'Minimal satu minggu sebelum periode magang selesai, tunjukkan draf Bab Profil Perusahaan dan Bab Pelaksanaan kepada mentor lapangan untuk memastikan seluruh informasi perusahaan dan data proyek sudah akurat.',
        ],
      },
    ],
    faqs: [
      ['Apakah pihak perusahaan membantu memberikan data profil perusahaan untuk Bab II?', 'Ya, kami menyediakan informasi profil resmi CV. Saudagar Kaya Abadi serta struktur 3 divisi yang bisa dicantumkan dalam laporan.'],
      ['Bolehkah melampirkan foto kegiatan selama PKL di laporan?', 'Boleh dan sangat dianjurkan sebagai bukti pelaksanaan kegiatan, selama tidak menampilkan data sensitif klien.'],
    ],
    related: [
      ['Unduh kerangka laporan magang', '/dokumen-pkl/'],
      ['Tips presentasi & sidang PKL', '/blog/persiapan-presentasi-sidang-pkl/'],
    ],
  },
  {
    slug: 'persiapan-presentasi-sidang-pkl',
    category: 'Evaluasi',
    title: 'Tips Presentasi dan Sidang PKL Biar Lebih Percaya Diri di Depan Penguji',
    description: 'Cara menyusun slide presentasi PKL, latihan menjawab pertanyaan penguji, dan menampilkan portofolio hasil magang.',
    thumbnail: '/blog/persiapan-presentasi-sidang-pkl.svg',
    thumbnailAlt: 'Ilustrasi tips presentasi dan sidang PKL',
    publishedAt: '8 Oktober 2026',
    readTime: '5 menit baca',
    lead: 'Sidang atau presentasi PKL adalah momen untuk menceritakan apa yang benar-benar kamu pelajari di dunia industri. Kuncinya bukan menghafal teks laporan, melainkan memahami alur proyek yang kamu kerjakan sendiri.',
    sections: [
      {
        id: 'desain-slide',
        heading: 'Buat Slide yang Visual, Ringkas, dan Fokus pada Hasil',
        paragraphs: [
          'Hindari menyalin seluruh paragraf laporan ke dalam slide PowerPoint. Cukup gunakan 8–10 slide yang berisi poin kunci: profil singkat DUDI, divisi penempatan, 2–3 proyek utama beserta tangkapan layar hasilnya, kendala yang berhasil diselesaikan, dan kesimpulan.',
        ],
        items: [
          'Gunakan ukuran huruf minimal 20pt agar mudah dibaca dari jarak jauh.',
          'Tampilkan perbandingan before-after proyek (misal desain awal vs final atau skor kecepatan web).',
          'Siapkan file cadangan dalam format PDF jika format font berubah di komputer penguji.',
        ],
      },
      {
        id: 'latihan-tanya-jawab',
        heading: 'Antisipasi Pertanyaan yang Sering Muncul Saat Sidang',
        paragraphs: [
          'Penguji biasanya menanyakan tiga hal utama: mengapa kamu memilih metode/tools tersebut, apa kendala tersulit yang kamu temui dan bagaimana solusinya, serta ilmu baru apa yang tidak kamu dapatkan di kelas namun kamu pelajari di DUDI.',
        ],
      },
      {
        id: 'sikap-presentasi',
        heading: 'Atur Tempo Bicara dan Kontak Mata',
        paragraphs: [
          'Latih presentasi dengan stopwatch (biasanya 7–10 menit). Berbicaralah dengan tempo tenang, tatap penguji secara bergantian, dan akui dengan jujur jika ada pertanyaan di luar cakupan tugasmu sambil menjelaskan apa yang kamu ketahui.',
        ],
      },
    ],
    faqs: [
      ['Berapa jumlah slide ideal untuk presentasi PKL 10 menit?', 'Sekitar 8 sampai 10 slide sudah sangat ideal agar kamu punya cukup waktu menjelaskan setiap karya secara tenang.'],
      ['Apakah boleh membawa contoh fisik atau membuka website hasil magang saat sidang?', 'Sangat disarankan! Menunjukkan demo langsung website, video produk, atau contoh hasil kerja akan membuat presentasimu jauh lebih meyakinkan.'],
    ],
    related: [
      ['Panduan menyusun laporan PKL', '/blog/cara-membuat-laporan-pkl-rapi/'],
      ['Lihat contoh portofolio proyek magang', '/portofolio/'],
    ],
  },
  {
    slug: 'manfaat-ikut-kursus-dan-seminar-saat-magang',
    category: 'Pengembangan Diri',
    title: 'Manfaat Ikut Kursus Internal dan Seminar Selama Periode PKL/Magang',
    description: 'Mengapa program magang yang menyediakan kursus skill dan seminar praktisi memberi bekal karir jauh lebih kuat.',
    thumbnail: '/blog/manfaat-ikut-kursus-dan-seminar-saat-magang.svg',
    thumbnailAlt: 'Ilustrasi manfaat ikut kursus dan seminar selama magang',
    publishedAt: '3 Oktober 2026',
    readTime: '5 menit baca',
    lead: 'Tempat magang terbaik tidak hanya memberi tugas harian, tetapi juga menyediakan ruang belajar terstruktur melalui kelas kursus dan seminar. Di CV. Saudagar Kaya Abadi, pengajaran terarah membantu peserta menguasai skill industri lebih cepat.',
    sections: [
      {
        id: 'akselerasi-skill',
        heading: 'Mempercepat Pemahaman dari Teori ke Praktik Industri',
        paragraphs: [
          'Sering kali materi di bangku sekolah atau kuliah masih bersifat umum. Melalui kursus internal seperti kelas SEO, pembuatan website katalog, foto produk studio, dan alur produksi merchandise, peserta langsung melihat standar kualitas yang dipakai klien nyata.',
        ],
      },
      {
        id: 'wawasan-lintas-divisi',
        heading: 'Memperluas Wawasan Lintas Divisi',
        paragraphs: [
          'Ketika mengikuti seminar atau sharing session antar divisi, siswa DKV bisa memahami bagaimana karya desainnya mendukung konversi Digital Marketing, dan siswa RPL memahami alur bisnis di Divisi Produksi. Wawasan menyeluruh ini sangat berharga untuk karir maupun berwirausaha.',
        ],
        items: [
          'Mendapat studi kasus nyata langsung dari praktisi industri.',
          'Melatih keberanian berdiskusi dan bertanya di forum terbuka.',
          'Menambah jejaring (networking) dengan mentor dan peserta dari berbagai sekolah/kampus.',
        ],
      },
      {
        id: 'modal-karir',
        heading: 'Modal Kuat Setelah Lulus SMK atau Kuliah',
        paragraphs: [
          'Kombinasi pengalaman proyek nyata, sertifikat magang, serta ilmu dari kursus dan seminar membuat lulusan jauh lebih siap bersaing saat melamar kerja, melanjutkan studi, atau merintis usaha kreatif sendiri.',
        ],
      },
    ],
    faqs: [
      ['Apakah kelas/kursus internal di CV. Saudagar Kaya Abadi berbayar bagi peserta PKL?', 'Tidak. Sesi pengajaran, mentoring, dan kelas internal bagi peserta PKL/magang aktif sudah menjadi bagian dari program pembimbingan kami.'],
      ['Apakah sekolah bisa mengundang tim CV. Saudagar Kaya Abadi untuk seminar atau workshop?', 'Bisa. Sekolah maupun kampus mitra dapat berkoordinasi melalui halaman Kontak atau WhatsApp resmi kami untuk agenda seminar dan kerja sama DUDI.'],
    ],
    related: [
      ['Lihat portofolio pengajaran, kursus & seminar', '/portofolio/'],
      ['Daftar program magang sekarang', '/daftar/'],
    ],
  },
];

export const templates = [
  {
    name: 'Checklist Berkas PKL',
    audience: 'Siswa SMK dan guru pembimbing',
    format: 'MD',
    file: 'checklist-berkas-pkl.md',
    detail: 'Daftar persiapan sebelum mengajukan PKL, mulai dari periode, surat pengantar, hingga penilaian sekolah.',
  },
  {
    name: 'Logbook Harian Magang',
    audience: 'Siswa SMK dan mahasiswa',
    format: 'CSV',
    file: 'logbook-harian-magang.csv',
    detail: 'Kolom untuk tanggal, tugas, hasil, kendala, dan tindak lanjut. Bisa dibuka di Excel atau Google Sheets.',
  },
  {
    name: 'Kerangka Laporan Magang',
    audience: 'Siswa SMK dan mahasiswa',
    format: 'MD',
    file: 'kerangka-laporan-magang.md',
    detail: 'Susunan laporan dari pendahuluan, profil CV. Saudagar Kaya Abadi, pelaksanaan, sampai lampiran.',
  },
];
