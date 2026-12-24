import { CodeXml, FolderOpen, Network, Laptop, Megaphone, Palette, Globe, Camera, PackageCheck } from 'lucide';

export const brand = {
  name: 'magang.web.id',
  company: 'CV. Saudagar Kaya Abadi',
  parentName: 'pkldisaka.id',
  parentUrl: 'https://pkldisaka.id',
  author: 'm.maulana ishaq',
  telephone: '+6283153086173',
  displayPhone: '+62 831-5308-6173',
  street: 'Jl. Band. Palmerah Cemorokandang',
  district: 'Kec. Kedungkandang',
  city: 'Kota Malang',
  region: 'Jawa Timur',
  postalCode: '65138',
  hours: 'Senin – Jumat, 08.00 – 16.00 WIB',
};

export const address = [brand.street, brand.district, brand.city, brand.region + ' ' + brand.postalCode].join(', ');
export const mapUrl = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(address);
export const whatsapp = (message = 'Halo, saya ingin bertanya tentang program magang dan PKL di CV. Saudagar Kaya Abadi (Malang).') =>
  'https://wa.me/' + brand.telephone.slice(1) + '?text=' + encodeURIComponent(message);

/**
 * Daftar 19 logo mitra sekolah & kampus resmi dari pkldisaka.id/mitra/ (berjalan otomatis / infinite marquee).
 */
export const partnerSchools = [
  { name: 'Universitas Muhammadiyah Malang', short: 'UMM', logo: '/mitra/universitas-muhammadiyah-malang.webp' },
  { name: 'Politeknik Negeri Bali', short: 'PNB', logo: '/mitra/politeknik-negeri-bali.webp' },
  { name: 'Universitas Tribhuwana Tunggadewi', short: 'UNITRI', logo: '/mitra/universitas-tribhuwana-tunggadewi.webp' },
  { name: 'Universitas PGRI Kanjuruhan Malang', short: 'UNIKAMA', logo: '/mitra/universitas-pgri-kanjuruhan.webp' },
  { name: 'SMK Negeri 4 Malang (Grafika)', short: 'SMKN 4 Malang', logo: '/mitra/logo-grafika.webp' },
  { name: 'SMK Negeri 1 Pasuruan', short: 'SMKN 1 Pasuruan', logo: '/mitra/smk-negeri-1-pasuruan.webp' },
  { name: 'SMK Negeri 11 Malang', short: 'SMKN 11 Malang', logo: '/mitra/smkn-11-malang.webp' },
  { name: 'SMK NMC Malang', short: 'SMK NMC Malang', logo: '/mitra/smk-nmc-malang.webp' },
  { name: 'SMK NU Sunan Ampel Poncokusumo', short: 'SMK NU Sunan Ampel', logo: '/mitra/nu-sunan-ampel.webp' },
  { name: 'SMK Negeri 1 Malang', short: 'SMKN 1 Malang', logo: '/mitra/smkn-1-malang.webp' },
  { name: 'SMK Mambaul Ihsan Gresik', short: 'SMK Mambaul Ihsan', logo: '/mitra/smk-mambaul-ihsan-gresik.webp' },
  { name: 'SMK Negeri 1 Lumajang', short: 'SMKN 1 Lumajang', logo: '/mitra/smkn-1-lumajang.webp' },
  { name: 'SMK Negeri 1 Purwosari', short: 'SMKN 1 Purwosari', logo: '/mitra/smkn-1-purwosari.webp' },
  { name: 'SMK Negeri 1 Trenggalek', short: 'SMKN 1 Trenggalek', logo: '/mitra/smkn-1-trenggalek.webp' },
  { name: 'SMK Negeri 2 Mataram', short: 'SMKN 2 Mataram', logo: '/mitra/smkn-2-mataram.webp' },
  { name: 'SMK Dharma Wanita Kromengan', short: 'SMK DW Kromengan', logo: '/mitra/smk-dharma-wanita-kromengan.webp' },
  { name: 'SMK PGRI 1 Nganjuk', short: 'SMK PGRI 1 Nganjuk', logo: '/mitra/smk-pgri-1-nganjuk.webp' },
  { name: 'SMK PGRI 6 Malang', short: 'SMK PGRI 6 Malang', logo: '/mitra/smk-pgri-6-malang.webp' },
  { name: 'SMK PGRI 7 Malang', short: 'SMK PGRI 7 Malang', logo: '/mitra/smk-pgri-7-malang.webp' },
];

export const divisions = [
  {
    id: 'digital-marketing',
    number: '01',
    name: 'Digital Marketing',
    short: 'Website, SEO & Marketing',
    color: 'lilac',
    icon: Globe,
    description:
      'Mengelola ekosistem digital CV. Saudagar Kaya Abadi mulai dari pengembangan website katalog souvenir, optimasi mesin pencari (SEO), riset kata kunci, penulisan artikel, hingga strategi pemasaran digital B2B.',
    highlights: ['Pengembangan & perawatan website katalog', 'Riset keyword & optimasi SEO On-Page', 'Strategi marketing & funnel order corporate'],
  },
  {
    id: 'dkv-multimedia',
    number: '02',
    name: 'DKV / Multimedia',
    short: 'Foto, Video Produk & Desain',
    color: 'pink',
    icon: Camera,
    description:
      'Memproduksi aset visual produk souvenir dan merchandise corporate — mulai dari sesi foto & video studio, konten media sosial (Reels/TikTok/Feed), hingga desain mockup logo klien dan materi promosi.',
    highlights: ['Foto & video produk souvenir corporate', 'Produksi konten media sosial kreatif', 'Desain grafis, katalog & mockup custom'],
  },
  {
    id: 'produksi',
    number: '03',
    name: 'Produksi',
    short: 'Produksi Souvenir & Packaging',
    color: 'peach',
    icon: PackageCheck,
    description:
      'Menangani alur kerja nyata di balik pesanan corporate: penyiapan barang souvenir, quality control (QC), pengemasan (packaging) standar instansi, pencatatan stok, hingga koordinasi pengiriman.',
    highlights: ['Proses produksi & assembly souvenir', 'Quality Control (QC) & packaging rapi', 'Pendataan order, stok & surat jalan'],
  },
];

export const programs = [
  {
    slug: 'rpl',
    name: 'Rekayasa Perangkat Lunak',
    short: 'RPL',
    division: 'Divisi Digital Marketing (Website & Web App)',
    color: 'lilac',
    icon: CodeXml,
    image: '/galeri/pkl-magang-jurusan-rpl-coding-website.webp',
    imageAlt: 'Peserta PKL dan magang jurusan RPL sedang coding website di CV. Saudagar Kaya Abadi Malang',
    profile: 'Siswa SMK RPL atau PPLG',
    intro: 'Bangun dan rawat website katalog souvenir corporate, landing page promo, serta pengujian fitur antarmuka.',
    summary:
      'Peserta PKL jurusan RPL di CV. Saudagar Kaya Abadi tergabung dalam Divisi Digital Marketing pada lini Website. Kamu tidak hanya membuat latihan fiktif, melainkan belajar langsung mengelola halaman katalog souvenir dan merchandise corporate agar cepat diakses, mobile-friendly, dan siap mendatangkan order klien.',
    dailyTasks: [
      'Merancang dan memotong layout landing page penawaran souvenir corporate (HTML, CSS, dan framework web modern).',
      'Memperbarui halaman katalog produk (tumbler, tote bag, seminar kit, gift box) dengan struktur semantik yang ramah SEO.',
      'Menguji formulir pemesanan, tombol konsultasi WhatsApp, dan tampilan responsif di berbagai ukuran layar ponsel.',
      'Melakukan audit kecepatan halaman (Core Web Vitals), kompresi aset gambar, serta dokumentasi perbaikan bug.',
      'Praktik "vibe coding" menulis dan merapikan kode bersama AI assistant, lalu memeriksa ulang hasilnya sebelum dipakai live.',
      'Mengecek status indexing halaman/artikel di Google Search Console dan merekap mana saja yang sudah tembus halaman 1 pencarian.',
    ],
    tools: ['HTML5 & CSS3', 'Astro / WordPress / JS', 'AI Coding Assistant (vibe coding)', 'Git & GitHub', 'Chrome DevTools', 'Google Search Console'],
    outcomes: [
      'Minimal 1–2 halaman landing page atau fitur katalog produk siap pakai yang benar-benar tayang live.',
      'Laporan pengujian responsivitas dan optimasi performa web.',
      'Rekap status indexing & posisi pencarian halaman yang dikerjakan.',
      'Portofolio kode yang rapi untuk kebutuhan sidang PKL dan melamar kerja.',
    ],
    examples: [
      'Membuat landing page katalog paket seminar kit corporate yang responsif di ponsel.',
      'Mengoptimasi struktur heading, meta tag, dan kecepatan muat halaman produk.',
      'Menguji alur formulir permintaan penawaran harga dan mendokumentasikan perbaikannya.',
      'Memantau dashboard Search Console sebuah halaman dari belum terindeks sampai mendapat klik pertama.',
    ],
    prep: 'Siapkan laptop pribadi (jika ada), dasar HTML/CSS, serta tautan repositori atau tangkapan layar proyek web sekolah untuk diskusi penempatan awal. Belum bisa coding sama sekali juga tetap bisa mendaftar.',
    curriculum: [
      { phase: 'Fase 1 · Onboarding & Vibe Coding', weeks: 'Minggu 1–2', detail: 'Kenalan tools kerja (editor, Git, AI coding assistant), review dasar HTML/CSS/JS, dan latihan vibe coding: menulis kode dengan bantuan AI lalu memahami & merapikan hasilnya sendiri.' },
      { phase: 'Fase 2 · Membangun Halaman Nyata', weeks: 'Minggu 3–4', detail: 'Mengerjakan landing page atau halaman katalog produk sungguhan milik perusahaan (bukan simulasi), styling responsif, dan uji formulir.' },
      { phase: 'Fase 3 · SEO Teknis & Deploy', weeks: 'Minggu 5–6', detail: 'Memasang structured data, merapikan sitemap, deploy ke domain live, lalu submit ke Google Search Console.' },
      { phase: 'Fase 4 · Monitoring & Portofolio', weeks: 'Minggu 7 dst. (menyesuaikan durasi sekolah/kampus)', detail: 'Memantau klik, tayangan, dan posisi pencarian; merevisi halaman berdasarkan data; menyusun dokumentasi untuk laporan PKL/skripsi.' },
    ],
    programFaqs: [
      ['Saya belum bisa coding sama sekali, apa masih bisa ikut PKL/magang jurusan RPL di sini?', 'Bisa. Semua tugas koding memakai pendekatan vibe coding dengan bantuan AI assistant, jadi peserta yang belum pernah menulis kode pun dibimbing dari nol. Kamu tetap wajib memakai AI sebagai alat bantu menulis dan merapikan kode, bukan dilarang — tujuannya memastikan kamu paham alurnya, bukan sekadar menyalin hasil AI mentah-mentah.'],
      ['Bahasa atau tools apa yang dipelajari kalau belum lancar framework modern?', 'Jalur dasarnya HTML, CSS, dan JavaScript. Kalau sudah lebih siap, kamu bisa naik ke Astro JS untuk proyek website perusahaan. Kalau ingin jalur yang lebih sederhana, tersedia opsi mengelola website lewat Blogger atau WordPress — keduanya tetap dipakai live untuk kebutuhan bisnis, bukan latihan kosong.'],
      ['Target PKL/magang RPL di sini cuma bisa bikin website atau lebih dari itu?', 'Lebih dari itu. Target utamanya memastikan website yang kamu kerjakan benar-benar muncul di hasil pencarian Google dan mendatangkan calon pelanggan (lead), bukan sekadar tampil rapi. Kamu akan belajar mengecek status indexing di Google Search Console dan merekap artikel/halaman mana saja yang berhasil masuk halaman 1 pencarian.'],
      ['Proyek yang dikerjakan itu nyata atau cuma simulasi/latihan?', 'Nyata. Kamu ikut mengerjakan website/halaman yang benar-benar dipakai bisnis, seperti katalog souvenir corporate, landing page promo, atau artikel SEO yang tayang di domain milik perusahaan — bukan proyek fiktif.'],
      ['Apakah ada portofolio dan sertifikat yang dibawa pulang?', 'Ada. Kamu membawa pulang bukti kode dan halaman yang sudah tayang live (linknya bisa dicek kapan saja), laporan progres mingguan, serta sertifikat resmi dari CV. Saudagar Kaya Abadi di akhir periode PKL/magang.'],
    ],
  },
  {
    slug: 'dkv',
    name: 'Desain Komunikasi Visual',
    short: 'DKV',
    division: 'Divisi DKV / Multimedia',
    color: 'pink',
    icon: Palette,
    image: '/galeri/pkl-jurusan-dkv-foto-produk-studio.webp',
    imageAlt: 'Peserta PKL jurusan DKV memotret produk souvenir gift box di mini studio CV. Saudagar Kaya Abadi Malang',
    profile: 'Siswa SMK atau mahasiswa DKV, Multimedia, dan Desain Grafis',
    intro: 'Produksi foto & video produk souvenir, konten media sosial, desain mockup custom, hingga katalog corporate.',
    summary:
      'Jurusan DKV/Multimedia menempati jantung kreatif di Divisi DKV/Multimedia CV. Saudagar Kaya Abadi. Kamu akan terjun langsung memotret dan merekam produk souvenir serta merchandise corporate, mengedit video pendek untuk media sosial, hingga membuat mockup visual penerapan logo klien pada produk asli.',
    dailyTasks: [
      'Melakukan sesi foto produk souvenir & merchandise (pengaturan lighting, komposisi, dan color grading).',
      'Merekam dan mengedit video pendek produk (Reels, TikTok, Shorts) mulai dari storyboard hingga finishing.',
      'Membuat desain mockup custom logo instansi/perusahaan pada tumbler, notebook, pouch, dan box kemasan.',
      'Merancang feed media sosial, banner website, serta katalog penawaran PDF dengan identitas visual yang konsisten.',
      'Mengisi konten akun media sosial resmi @sakasouvenir.id (akun utama), @sakapackaging (khusus packaging), dan @sakagroup_ (perekrutan & perkenalan tempat magang).',
      'Jika ditempatkan di Divisi Produksi: membantu menaikkan bahan karton ke mesin potong, menyiapkan SR (surat permintaan) kebutuhan bahan, serta proses pengeleman, pengepresan, dan finishing souvenir.',
    ],
    tools: ['Adobe Photoshop & Illustrator', 'CorelDRAW / Figma', 'CapCut / Premiere Pro', 'Kamera & Studio Lighting', 'Canva Pro', 'Mesin Press & Finishing (krising, press mug, glowing/gluing)'],
    outcomes: [
      'Kumpulan foto produk & video Reels/TikTok yang tayang di kanal resmi.',
      'Portofolio desain mockup souvenir corporate & katalog promosi.',
      'Pemahaman alur revisi desain bersama klien dan tim produksi cetak.',
      'Pengalaman lintas divisi: Konten (foto/video/desain) maupun Produksi (teknik grafika & finishing) sesuai minat.',
    ],
    examples: [
      'Memotret paket corporate gift set dan mengolahnya menjadi katalog siap kirim.',
      'Membuat video pendek proses unboxing dan detail sablon/grafir souvenir.',
      'Menyusun desain mockup penempatan logo klien sesuai area cetak produksi.',
      'Mengisi feed dan Reels akun @sakasouvenir.id dengan konten produk mingguan.',
    ],
    prep: 'Pilih 3–5 karya desain, foto, atau video terbaikmu (dari tugas sekolah maupun proyek pribadi) untuk bahan perkenalan dengan mentor kreatif. Belum pernah desain profesional pun tetap bisa mendaftar.',
    curriculum: [
      { phase: 'Fase 1 · Onboarding Visual & Produksi', weeks: 'Minggu 1–2', detail: 'Pengenalan studio foto, software desain, dan tur singkat alur produksi (potong karton, pengeleman, mesin press).' },
      { phase: 'Fase 2 · Praktik Konten', weeks: 'Minggu 3–5', detail: 'Sesi foto/video produk, membuat mockup logo klien, serta mengisi konten akun @sakasouvenir.id, @sakapackaging, dan @sakagroup_.' },
      { phase: 'Fase 3 · Praktik Produksi (opsional sesuai minat)', weeks: 'Minggu 6–7', detail: 'Ikut proses potong, lem (mesin glowing), pres baju/goodiebag/totebag, finishing (mesin krising & press mug), serta menyusun SR kebutuhan bahan.' },
      { phase: 'Fase 4 · Showcase & Evaluasi', weeks: 'Minggu 8 dst. (menyesuaikan durasi sekolah/kampus)', detail: 'Menyusun portofolio akhir (katalog foto/video/desain yang sudah tayang), evaluasi mentor, dan persiapan sertifikat.' },
    ],
    programFaqs: [
      ['Harus sudah bisa desain dulu sebelum PKL/magang DKV di sini?', 'Tidak harus mahir. Kamu dibimbing dari dasar: komposisi foto produk, editing sederhana, sampai membuat mockup logo klien. Yang penting mau belajar dan terbuka menerima revisi dari mentor kreatif.'],
      ['Software apa saja yang dipakai?', 'Adobe Photoshop & Illustrator, CorelDRAW/Figma untuk desain, CapCut/Premiere Pro untuk video, serta Canva Pro untuk kebutuhan konten cepat media sosial.'],
      ['Proyek apa yang didapat selama PKL/magang DKV?', 'Proyek nyata seperti foto & video produk souvenir corporate, desain mockup logo klien, desain siap cetak untuk kemasan, sampai mengisi akun media sosial resmi @sakasouvenir.id, @sakapackaging, dan @sakagroup_.'],
      ['Apakah bisa ikut di bagian produksi juga, bukan cuma desain?', 'Bisa. Peserta DKV bisa ditempatkan di Divisi Konten (foto, video, desain) atau Divisi Produksi yang mirip teknik grafika — mulai menaikkan bahan karton ke mesin potong, membuat SR kebutuhan bahan, sampai proses pengeleman mesin glowing, press baju/goodiebag/totebag, dan finishing mesin krising serta press mug.'],
      ['Portofolio dan sertifikatnya seperti apa?', 'Portofolio berupa kumpulan foto, video, dan desain yang benar-benar tayang di kanal resmi perusahaan — bisa dicek linknya kapan saja. Peserta yang menyelesaikan periode juga mendapat sertifikat resmi dari CV. Saudagar Kaya Abadi.'],
    ],
  },
  {
    slug: 'bdp',
    name: 'Bisnis Daring dan Pemasaran',
    short: 'BDP',
    division: 'Divisi Digital Marketing (SEO & Marketing)',
    color: 'yellow',
    icon: Megaphone,
    image: '/galeri/kursus-seo-riset-kata-kunci-pkl-bdp.webp',
    imageAlt: 'Peserta PKL jurusan BDP mengikuti kelas riset kata kunci SEO dan Digital Marketing di Malang',
    profile: 'Siswa SMK BDP / Bisnis Digital atau mahasiswa Pemasaran & Manajemen',
    intro: 'Pelajari riset kata kunci, copywriting katalog souvenir, SEO artikel, dan strategi pemasaran digital B2B.',
    summary:
      'Peserta PKL jurusan BDP di CV. Saudagar Kaya Abadi akan belajar pemasaran digital secara nyata di Divisi Digital Marketing. Karena produk kami menyasar instansi, kampus, dan perusahaan (B2B), kamu akan berlatih riset pasar, menulis artikel SEO yang mendatangkan trafik organik, dan menyusun penawaran produk yang persuasif.',
    dailyTasks: [
      'Melakukan riset kata kunci (keyword research) untuk produk souvenir, seminar kit, dan merchandise corporate.',
      'Menulis artikel blog ramah SEO dan deskripsi produk katalog yang jelas menjawab kebutuhan panitia/HRD.',
      'Menyusun kalender konten promosi mingguan bersama tim DKV/Multimedia.',
      'Menganalisis performa konten, interaksi audiens, serta merancang naskah follow-up calon pelanggan.',
      'Menyusun kampanye penjualan dan strategi iklan di media sosial untuk produk souvenir/corporate gift.',
    ],
    tools: ['Google Search Console', 'Google Trends & Keyword Planner', 'CMS Blog / WordPress', 'Meta/TikTok Ads Basics', 'Google Sheets', 'WhatsApp Business'],
    outcomes: [
      'Artikel SEO terpublikasi yang terindeks di mesin pencari Google.',
      'Kalender konten & naskah copywriting katalog souvenir corporate.',
      'Laporan analisis kata kunci dan evaluasi kampanye pemasaran/iklan.',
    ],
    examples: [
      'Riset 20+ kata kunci potensial untuk kategori merchandise kantor di Jawa Timur.',
      'Menulis artikel panduan pemilihan souvenir acara yang terstruktur rapi.',
      'Menyusun skrip penawaran produk berdasarkan kategori anggaran klien.',
      'Merancang kampanye iklan sosial media untuk satu kategori produk souvenir.',
    ],
    prep: 'Siapkan contoh tulisan promosi, rencana konten, atau pemahaman dasar media sosial dan pemasaran online. Kemauan menulis dan riset sangat membantu. Tidak perlu pengalaman jualan sambil live dulu.',
    curriculum: [
      { phase: 'Fase 1 · Riset Dasar', weeks: 'Minggu 1–2', detail: 'Belajar riset kata kunci, mengenal Google Search Console, Trends, dan cara membaca data kompetitor.' },
      { phase: 'Fase 2 · Produksi Konten', weeks: 'Minggu 3–4', detail: 'Menulis artikel SEO dan copywriting katalog produk souvenir/corporate gift.' },
      { phase: 'Fase 3 · Kampanye & Iklan', weeks: 'Minggu 5–6', detail: 'Menyusun kampanye penjualan dan strategi iklan media sosial untuk satu kategori produk.' },
      { phase: 'Fase 4 · Evaluasi Performa', weeks: 'Minggu 7 dst. (menyesuaikan durasi sekolah/kampus)', detail: 'Menganalisis hasil kampanye & artikel, merekap halaman yang naik posisi pencarian.' },
    ],
    programFaqs: [
      ['Harus punya pengalaman jualan atau live dulu buat ikut PKL/magang BDP di sini?', 'Tidak perlu. Kamu dibimbing dari riset kata kunci dasar sampai menulis artikel dan menyusun strategi kampanye — tanpa harus pernah jualan sambil live sebelumnya.'],
      ['Proyek konkret apa yang dikerjakan?', 'Riset 20+ kata kunci untuk kategori merchandise tertentu, menulis artikel SEO yang benar-benar terbit, dan menyusun kampanye iklan sosial media untuk satu produk souvenir/corporate gift.'],
      ['Apakah belajar pasang iklan juga, bukan cuma nulis artikel?', 'Ya. Selain konten artikel dan SEO, kamu juga ikut menyusun strategi kampanye penjualan dan iklan di media sosial untuk produk souvenir dan corporate gift.'],
      ['Kerja BDP di sini kerja sendiri atau bareng divisi lain?', 'Bareng. Kamu berkolaborasi dengan tim DKV/Multimedia untuk kalender konten serta foto/video, dan dengan tim web (RPL/Informatika) untuk data performa SEO.'],
      ['Portofolio dan sertifikatnya apa?', 'Artikel yang benar-benar tayang dan bisa dicek rankingnya di Google, laporan hasil kampanye, serta sertifikat resmi dari CV. Saudagar Kaya Abadi.'],
    ],
  },
  {
    slug: 'informatika',
    name: 'Informatika',
    short: 'Informatika',
    division: 'Divisi Digital Marketing (Web, SEO Teknis & Data)',
    color: 'mint',
    icon: Laptop,
    image: '/galeri/pkl-jurusan-dkv-desain-grafis-malang.webp',
    imageAlt: 'Mahasiswa magang Informatika dan DKV mengerjakan proyek web serta desain visual di Malang',
    profile: 'Mahasiswa Teknik Informatika, Sistem Informasi, dan bidang komputasi terkait',
    intro: 'Eksplorasi pengembangan sistem web, SEO teknis, analitik trafik, dan otomasi pengolahan data produk.',
    summary:
      'Mahasiswa Informatika di CV. Saudagar Kaya Abadi mendapat ruang praktik nyata di Divisi Digital Marketing pada sisi rekayasa web dan data. Kamu akan mengoptimasi arsitektur website bisnis, mengolah data performa pencarian, serta merancang otomasi sederhana untuk mempercepat operasional katalog dan laporan.',
    dailyTasks: [
      'Membangun atau menyempurnakan fitur website perusahaan (struktur schema JSON-LD, sitemap, dan optimasi SSR/SSG).',
      'Menganalisis data performa website menggunakan Google Search Console dan Analytics untuk menentukan prioritas perbaikan.',
      'Membuat skrip atau sistem otomasi pengelolaan data katalog produk, harga paket, dan rekap prospek.',
      'Melakukan riset teknologi web terbaru dan menyusun dokumentasi teknis untuk tim internal.',
    ],
    tools: ['TypeScript / JavaScript', 'Astro / Next.js / PHP', 'AI Coding Assistant', 'Google Search Console & Analytics', 'Python / Spreadsheet Automation', 'Git'],
    outcomes: [
      'Implementasi fitur atau optimasi teknis website dengan metrik sebelum-sesudah.',
      'Dashboard atau skrip otomasi data yang dipakai tim operasional.',
      'Laporan proyek magang terstruktur yang selaras dengan rubrik kampus.',
    ],
    examples: [
      'Audit SEO teknis (canonical, structured data, kecepatan) pada situs katalog perusahaan.',
      'Mengolah data kata kunci dan trafik menjadi laporan peluang konten bulanan.',
      'Membuat generator kalkulasi estimasi paket souvenir berbasis web/spreadsheet.',
    ],
    prep: 'Siapkan CV ringkas, 1–2 proyek kuliah yang bisa dijelaskan alurnya, serta informasi target SKS dan tenggat laporan dari kampus. Belum lancar SEO teknis juga tetap dibimbing dari nol.',
    curriculum: [
      { phase: 'Fase 1 · Onboarding Teknis', weeks: 'Minggu 1–2', detail: 'Pengenalan arsitektur website perusahaan, dasar structured data/SEO teknis, dan tools Search Console & Analytics.' },
      { phase: 'Fase 2 · Optimasi Website Live', weeks: 'Minggu 3–5', detail: 'Mengerjakan audit dan perbaikan teknis pada website produksi yang sudah berjalan (bukan simulasi), dibantu AI coding assistant.' },
      { phase: 'Fase 3 · Otomasi & Data', weeks: 'Minggu 6–7', detail: 'Membuat skrip/otomasi pengolahan data katalog, harga paket, atau rekap prospek untuk tim operasional.' },
      { phase: 'Fase 4 · Laporan & Portofolio', weeks: 'Minggu 8 dst. (menyesuaikan durasi kampus)', detail: 'Menyusun laporan metrik sebelum-sesudah dan dokumentasi proyek untuk kebutuhan laporan magang/skripsi.' },
    ],
    programFaqs: [
      ['Latar belakang saya belum kuat di SEO teknis, apa masih bisa ikut magang Informatika di sini?', 'Bisa. Kamu dibimbing dari dasar structured data, sitemap, dan cara membaca data Search Console, lalu naik ke audit dan perbaikan teknis website sungguhan.'],
      ['Fokusnya cuma ngoding atau ada sisi analisis data juga?', 'Dua-duanya. Selain membangun/menyempurnakan fitur website, kamu juga mengolah data performa pencarian dan membuat otomasi sederhana untuk operasional katalog dan laporan.'],
      ['Proyek yang dikerjakan nyata atau simulasi?', 'Nyata. Kamu ikut mengoptimasi website live milik perusahaan yang sudah dipakai untuk mendatangkan calon pelanggan, bukan proyek latihan kosong.'],
      ['Alat yang dipakai apa saja?', 'TypeScript/JavaScript, Astro/Next.js/PHP, AI coding assistant, Google Search Console & Analytics, serta Python/spreadsheet untuk otomasi data.'],
      ['Portofolio dan sertifikatnya seperti apa?', 'Laporan metrik sebelum-sesudah dari optimasi yang kamu kerjakan, dokumentasi teknis, serta sertifikat resmi dari CV. Saudagar Kaya Abadi di akhir periode.'],
    ],
  },
  {
    slug: 'tkj',
    name: 'Teknik Komputer dan Jaringan',
    short: 'TKJ',
    division: 'Divisi Digital Marketing & Dukungan Operasional IT',
    color: 'blue',
    icon: Network,
    image: '/galeri/pkl-jurusan-tkj-dokumentasi-sistem-laporan.webp',
    imageAlt: 'Siswa PKL jurusan TKJ menyusun dokumentasi sistem dan laporan operasional di CV. Saudagar Kaya Abadi Malang',
    profile: 'Siswa SMK TKJ atau TJKT',
    intro: 'Pelajari perawatan perangkat kerja & studio, manajemen jaringan kantor, hingga pengelolaan hosting dan domain.',
    summary:
      'Siswa TKJ/TJKT di CV. Saudagar Kaya Abadi berperan menjaga kelancaran infrastruktur kerja di Divisi Digital Marketing sekaligus mendukung kesiapan perangkat di studio multimedia dan ruang produksi. Kamu akan belajar langsung cara merawat perangkat kerja tim, menjaga stabilitas koneksi, hingga mengenal manajemen domain dan hosting website bisnis.',
    dailyTasks: [
      'Melakukan pengecekan berkala, pemeliharaan software, dan troubleshooting komputer kerja serta perangkat studio.',
      'Mendokumentasikan topologi jaringan lokal kantor, pembagian akses Wi-Fi, dan manajemen bandwidth tim.',
      'Membantu konfigurasi dasar hosting, DNS domain, backup website, dan manajemen aset file digital bersama tim web.',
      'Menyusun inventaris perangkat IT, printer label pengiriman, dan log pemeliharaan berkala.',
      'Membantu tim Digital Marketing: riset kata kunci dasar, menyusun kalender konten, mengunggah foto produk, serta mem-posting artikel blog.',
    ],
    tools: ['MikroTik / Router Management', 'Windows & Linux Basics', 'cPanel / DNS & Hosting', 'Network Diagnostics', 'Google Sheets', 'CMS Blog & Search Console'],
    outcomes: [
      'Dokumentasi topologi jaringan dan inventaris perangkat kantor.',
      'Log pemeliharaan perangkat serta prosedur backup aset digital.',
      'Pengalaman praktis mengelola hosting/domain untuk website produksi.',
      'Pengalaman membantu publikasi artikel/konten yang benar-benar tayang di web perusahaan.',
    ],
    examples: [
      'Memetakan ulang jaringan kerja ruang digital marketing dan studio foto.',
      'Menyiapkan prosedur backup rutin aset foto produk dan database website.',
      'Melakukan troubleshooting koneksi printer label di area packaging produksi.',
      'Membantu unggah dan rapikan artikel blog sebelum dipublikasikan tim BDP/konten.',
    ],
    prep: 'Siapkan catatan praktikum jaringan dasar, pemahaman troubleshooting PC/jaringan, dan rasa ingin tahu tinggi terhadap infrastruktur web. Tertarik dunia digital marketing jadi nilai plus.',
    curriculum: [
      { phase: 'Fase 1 · Dasar Operasional IT Kantor', weeks: 'Minggu 1–2', detail: 'Pengecekan perangkat, pemeliharaan software, dan pengenalan topologi jaringan kantor/studio.' },
      { phase: 'Fase 2 · Dukungan Digital Marketing', weeks: 'Minggu 3–4', detail: 'Membantu riset kata kunci dasar, menyusun kalender konten, serta mengunggah foto dan artikel blog.' },
      { phase: 'Fase 3 · Dokumentasi & Pemeliharaan', weeks: 'Minggu 5–6', detail: 'Backup aset digital, pengecekan domain/hosting, dan penyusunan inventaris perangkat.' },
      { phase: 'Fase 4 · Evaluasi Gabungan', weeks: 'Minggu 7 dst. (menyesuaikan durasi sekolah/kampus)', detail: 'Evaluasi gabungan sisi infrastruktur IT dan kontribusi konten/digital marketing.' },
    ],
    programFaqs: [
      ['PKL jurusan TKJ di sini kerjanya di lapangan/panas-panasan narik kabel?', 'Tidak melulu di lapangan. Peserta TKJ di sini lebih banyak bekerja di ruang kantor, membantu Divisi Digital Marketing (riset kata kunci, kalender konten, posting artikel) selain tugas IT dasar seperti pengecekan jaringan dan perangkat kerja.'],
      ['Kalau bukan jaringan terus, kerjanya apa saja?', 'Kamu tetap belajar dasar jaringan dan perangkat, tapi juga dilibatkan membantu riset kata kunci, menyusun kalender konten, mengunggah foto/artikel, dan mengecek status indexing halaman.'],
      ['Proyek nyata apa yang dikerjakan?', 'Dokumentasi topologi jaringan kantor dan studio, prosedur backup aset digital, serta membantu publikasi artikel blog perusahaan yang benar-benar tayang.'],
      ['Alat yang dipakai apa saja?', 'MikroTik/router management, dasar Windows & Linux, cPanel/DNS hosting, ditambah Google Sheets dan Search Console untuk sisi digital marketing.'],
      ['Portofolio dan sertifikatnya apa?', 'Dokumentasi jaringan dan inventaris perangkat, bukti kontribusi pada artikel/konten yang tayang, serta sertifikat resmi dari CV. Saudagar Kaya Abadi.'],
    ],
  },
  {
    slug: 'perkantoran',
    name: 'Perkantoran & Produksi',
    short: 'Perkantoran',
    division: 'Divisi Produksi & Administrasi Operasional',
    color: 'peach',
    icon: FolderOpen,
    image: '/galeri/pkl-produksi-hardbox-souvenir-malang.webp',
    imageAlt: 'Siswa PKL jurusan DKV dan Perkantoran memproduksi hardbox souvenir corporate di Malang',
    profile: 'Siswa SMK MPLB / OTKP, Tata Niaga, atau mahasiswa Administrasi Bisnis',
    intro: 'Kelola alur administrasi order corporate, jadwal produksi souvenir, quality control (QC), hingga packaging.',
    summary:
      'Peserta PKL jurusan Perkantoran (MPLB/OTKP) dan Administrasi di CV. Saudagar Kaya Abadi belajar langsung di Divisi Produksi & Administrasi Operasional. Kamu akan memahami siklus lengkap pesanan corporate — dari pencatatan invoice, penjadwalan produksi souvenir, pengecekan kualitas (QC), pengemasan rapi, hingga arsip surat jalan.',
    dailyTasks: [
      'Mencatat dan merekap data pesanan souvenir corporate (spesifikasi barang, jumlah, tenggat kirim) di spreadsheet.',
      'Membantu koordinasi alur di Divisi Produksi: pengecekan kelengkapan item, quality control (QC), dan pelabelan packaging.',
      'Menyusun dan mengarsipkan dokumen administrasi seperti penawaran harga, surat jalan, serta bukti serah terima.',
      'Membuat rekap stok bahan souvenir dan laporan operasional mingguan secara terstruktur.',
    ],
    tools: ['Microsoft Excel / Google Sheets', 'Microsoft Word / Docs', 'Google Drive Archiving', 'Checklist QC Produksi', 'Sistem Resi & Pengiriman'],
    outcomes: [
      'Keterampilan mengelola administrasi order B2B dan arsip digital yang rapi.',
      'Pemahaman nyata alur produksi, standar QC, dan packaging merchandise corporate.',
      'Template rekap order & laporan operasional sebagai bukti kompetensi PKL.',
    ],
    examples: [
      'Menyusun tabel pelacakan status produksi 10+ order corporate secara real-time.',
      'Melakukan pemeriksaan kualitas (QC) dan pengemasan paket seminar kit instansi.',
      'Merapikan sistem penamaan arsip invoice dan surat jalan bulanan.',
    ],
    prep: 'Biasakan penggunaan dasar Excel/Google Sheets, ketelitian tinggi dalam pencatatan, dan kesiapan bekerja sama lintas tim di area produksi.',
    curriculum: [
      { phase: 'Fase 1 · Onboarding Administrasi', weeks: 'Minggu 1–2', detail: 'Pengenalan alur pesanan corporate, format pencatatan, dan sistem arsip digital perusahaan.' },
      { phase: 'Fase 2 · Praktik Pencatatan Order', weeks: 'Minggu 3–4', detail: 'Merekap data pesanan souvenir (spesifikasi, jumlah, tenggat) dan menyusun penawaran harga.' },
      { phase: 'Fase 3 · QC & Koordinasi Produksi', weeks: 'Minggu 5–6', detail: 'Membantu quality control, pelabelan packaging, dan koordinasi status order dengan Divisi Produksi.' },
      { phase: 'Fase 4 · Rekap & Evaluasi', weeks: 'Minggu 7 dst. (menyesuaikan durasi sekolah/kampus)', detail: 'Menyusun rekap stok bahan dan laporan operasional mingguan sebagai bahan evaluasi dan laporan PKL.' },
    ],
    programFaqs: [
      ['PKL jurusan Perkantoran di sini cuma ngetik dan fotokopi?', 'Tidak. Fokusnya pada pencatatan order corporate, quality control (QC) produksi, pengarsipan dokumen, dan rekap operasional yang benar-benar dipakai bisnis — bukan tugas administratif kosong.'],
      ['Proyek nyata apa yang dikerjakan?', 'Tabel pelacakan status produksi 10+ order corporate, checklist QC packaging, dan sistem penamaan arsip invoice/surat jalan bulanan.'],
      ['Tools yang dipakai apa saja?', 'Microsoft Excel/Google Sheets, Microsoft Word/Docs, Google Drive untuk arsip, serta checklist QC produksi.'],
      ['Kerja sendiri atau koordinasi dengan divisi lain?', 'Koordinasi. Kamu bekerja sama dengan Divisi Produksi untuk update status order dan dengan tim Digital Marketing untuk data penawaran/katalog.'],
      ['Portofolio dan sertifikatnya seperti apa?', 'Template rekap order dan laporan operasional yang kamu susun sendiri sebagai bukti kompetensi, serta sertifikat resmi dari CV. Saudagar Kaya Abadi.'],
    ],
  },
];

/**
 * Studi kasus proyek website nyata yang dikerjakan peserta magang jurusan RPL & Informatika.
 * Domain ini adalah situs produksi/live milik grup usaha, bukan simulasi. Nama alumni dikonfirmasi
 * langsung oleh pemilik usaha (24/12/2026); tangkapan layar ditambahkan untuk 4 proyek pertama,
 * sisanya menyusul.
 */
export const webProjectCaseStudies = [
  { domain: 'hampherslebaran.biz.id', url: 'https://hampherslebaran.biz.id', focus: 'Katalog hampers Lebaran corporate', alumni: 'Regina', image: '/portofolio/proyek-website-hampherslebaran-biz-id.webp' },
  { domain: 'hampherscorporate.web.id', url: 'https://hampherscorporate.web.id', focus: 'Katalog hampers corporate', alumni: 'Evan', image: '/portofolio/proyek-website-hamperscorporate-web-id.webp' },
  { domain: 'souvenirlebaran.web.id', url: 'https://souvenirlebaran.web.id', focus: 'Katalog souvenir Lebaran', alumni: 'Dimas', school: 'SMK Negeri 11 Malang' },
  { domain: 'souvenirwisuda.web.id', url: 'https://souvenirwisuda.web.id', focus: 'Katalog souvenir wisuda', alumni: 'Nafis', school: 'SMK Negeri 11 Malang' },
  { domain: 'souvenirpernikahan.web.id', url: 'https://souvenirpernikahan.web.id', focus: 'Katalog souvenir pernikahan', alumni: 'Dibra', image: '/portofolio/proyek-website-souvenirpernikahan-web-id.webp' },
  { domain: 'parcellebaran.web.id', url: 'https://parcellebaran.web.id', focus: 'Katalog parcel Lebaran', alumni: 'Fida', image: '/portofolio/proyek-website-parcellebaran-web-id.webp' },
  { domain: 'goodiebag.web.id', url: 'https://goodiebag.web.id', focus: 'Katalog goodie bag corporate', alumni: 'Eca' },
  { domain: 'totebag.my.id', url: 'https://totebag.my.id', focus: 'Katalog tote bag custom', alumni: 'Akbar', school: 'SMK Negeri 11 Malang' },
];

/**
 * Kampus yang juga mengirim mahasiswa magang (selain mitra SMK di partnerSchools).
 * Dipakai di halaman tempat-pkl-malang sebagai pelengkap info, bukan fokus utama
 * (fokus mahasiswa ada di /tempat-magang-malang/).
 */
export const pklSchoolHighlights: Record<string, string> = {
  'SMKN 11 Malang': 'Paling rutin mengirim siswa PKL; beberapa alumni pernah direkrut langsung oleh perusahaan sebelum lulus (lihat dokumentasi rekrutmen).',
  'SMK NU Sunan Ampel': 'Rutin mengirim siswa PKL dan pernah ada alumni yang direkrut kembali bergabung.',
};

export const pklCampusMentions = [
  'Universitas Muhammadiyah Malang (UMM)',
  'Universitas PGRI Kanjuruhan Malang (Unikama)',
  'Politeknik Negeri Bali',
  'Politeknik Negeri Jember',
  'Universitas Bangka Belitung',
  'Universitas Tribhuwana Tunggadewi',
];

/**
 * Foto-foto kenangan asli kegiatan PKL/magang dari pkldisaka.id/galeri/ (CV. Saudagar Kaya Abadi).
 */
export const galleryPhotos = [
  { src: '/galeri/pelepasan-sertifikat-pkl-malang.webp', alt: 'Pelepasan siswa PKL dan penyerahan sertifikat resmi di CV. Saudagar Kaya Abadi Malang', caption: 'Pelepasan & sertifikat resmi PKL', tag: 'Kelulusan', variant: 'wide' },
  { src: '/galeri/pkl-jurusan-dkv-foto-produk-studio.webp', alt: 'Siswi PKL jurusan DKV memotret produk souvenir hardbox di mini studio Malang', caption: 'PKL jurusan DKV foto produk studio', tag: 'DKV / Multimedia', variant: 'normal' },
  { src: '/galeri/pkl-magang-jurusan-rpl-coding-website.webp', alt: 'Siswa PKL dan magang jurusan RPL sedang coding website katalog di Malang', caption: 'PKL & magang jurusan RPL coding web', tag: 'RPL & Web', variant: 'normal' },
  { src: '/galeri/pkl-produksi-hardbox-souvenir-malang.webp', alt: 'Siswa PKL jurusan DKV memproduksi hardbox dan packaging souvenir corporate di Malang', caption: 'PKL produksi hardbox & packaging', tag: 'Divisi Produksi', variant: 'square' },
  { src: '/galeri/pkl-jurusan-dkv-desain-grafis-malang.webp', alt: 'Aktivitas PKL jurusan DKV desain grafis dan layout katalog produk di Malang', caption: 'PKL jurusan DKV desain grafis', tag: 'Desain Grafis', variant: 'wide' },
  { src: '/galeri/pelepasan-pkl-smk-nu-smkn-11-malang.webp', alt: 'Pelepasan siswa PKL SMK NU dan SMKN 11 Malang di CV. Saudagar Kaya Abadi', caption: 'Pelepasan SMK NU & SMKN 11 Malang', tag: 'Angkatan PKL', variant: 'normal' },
  { src: '/galeri/aktivitas-siswi-pkl-digital-marketing-malang.webp', alt: 'Aktivitas siswi PKL dan magang divisi Digital Marketing di CV. Saudagar Kaya Abadi Malang', caption: 'Kebersamaan siswi PKL & magang', tag: 'Digital Marketing', variant: 'normal' },
  { src: '/galeri/pkl-smkn-1-pasuruan-di-malang.webp', alt: 'Siswa PKL SMKN 1 Pasuruan di kantor CV. Saudagar Kaya Abadi Malang', caption: 'Angkatan PKL SMKN 1 Pasuruan', tag: 'Kenangan', variant: 'wide' },
  { src: '/galeri/pkl-jurusan-perkantoran-administrasi-order.webp', alt: 'Siswi PKL jurusan Perkantoran mengelola administrasi order dan invoice di Malang', caption: 'PKL Perkantoran administrasi order', tag: 'Administrasi', variant: 'square' },
];

/**
 * Bukti & Portofolio Pengajaran, Kursus, dan Seminar oleh CV. Saudagar Kaya Abadi (pkldisaka.id).
 */
export const teachingPortfolio = [
  {
    id: 'pengajaran-pkl',
    badge: 'PENGAJARAN PKL & MAGANG',
    title: 'Mentoring Praktisi & Kurikulum Berbasis Proyek Nyata',
    image: '/portofolio/mentoring-peserta-pkl-dan-magang.webp',
    imageAlt: 'Ilustrasi mentor membimbing dua peserta PKL dan magang menggunakan laptop di meja kerja',
    color: 'lilac',
    summary:
      'Setiap peserta PKL dan magang di CV. Saudagar Kaya Abadi tidak dibiarkan bekerja tanpa arah. Kami menerapkan sistem bimbingan terstruktur: onboarding materi dasar di minggu pertama, praktik proyek nyata bersama mentor divisi, hingga review mingguan.',
    highlights: [
      'Pendampingan langsung oleh praktisi di divisi Digital Marketing, DKV/Multimedia, dan Produksi.',
      'Evaluasi mingguan progres logbook, hasil karya, dan perbaikan skill teknis.',
      'Penilaian transparan sesuai rubrik sekolah/kampus serta sertifikat resmi.',
    ],
    stats: '1-on-1 & Kelompok Kecil',
  },
  {
    id: 'kursus-pelatihan',
    badge: 'KURSUS & KELAS INTERNAL',
    title: 'Kelas Skill Praktis: SEO, Website, Foto Produk & Desain',
    image: '/portofolio/pelatihan-skill-digital-peserta-pkl.webp',
    imageAlt: 'Ilustrasi pelatihan internal skill digital SEO dan pengembangan website bersama peserta PKL',
    color: 'blue',
    summary:
      'Selain tugas harian, DUDI kami rutin menyelenggarakan sesi kursus dan pelatihan terarah agar peserta benar-benar pulang membawa keahlian yang siap dipakai di dunia industri maupun berwirausaha mandiri.',
    highlights: [
      'Kursus Fundamental SEO, Riset Keyword, dan Pembuatan Website Katalog Bisnis.',
      'Kelas Praktik Foto & Video Produk menggunakan pencahayaan studio dan smartphone/kamera.',
      'Pelatihan Desain Mockup Merchandise, Packaging, dan Manajemen Order Produksi.',
    ],
    stats: 'Materi Praktik Langsung',
  },
  {
    id: 'seminar-workshop',
    badge: 'SEMINAR & WORKSHOP',
    title: 'Aktif Mengadakan Seminar di SMK, Kampus & Komunitas',
    image: '/portofolio/seminar-workshop-industri-kreatif.webp',
    imageAlt: 'Ilustrasi pemateri menyampaikan materi seminar industri kreatif di depan siswa dan mahasiswa',
    color: 'pink',
    summary:
      'Tim CV. Saudagar Kaya Abadi (pkldisaka.id) secara aktif diundang dan mengadakan seminar, kuliah tamu, serta workshop industri kreatif untuk menjembatani kurikulum sekolah dengan kebutuhan dunia kerja nyata.',
    highlights: [
      'Seminar persiapan masuk dunia kerja & membangun portofolio sejak bangku SMK/kuliah.',
      'Workshop Digital Marketing & Content Creation untuk siswa SMK dan UMKM Malang.',
      'Sharing industri penyediaan souvenir & merchandise corporate bersama praktisi.',
    ],
    stats: 'Rutin Bersama Mitra Pendidikan',
  },
];

export const faqs = [
  [
    'Apakah magang.web.id bagian dari pkldisaka.id dan CV. Saudagar Kaya Abadi?',
    'Ya, magang.web.id merupakan portal informasi resmi program magang dan PKL yang terhubung dengan ekosistem pkldisaka.id di bawah naungan CV. Saudagar Kaya Abadi, perusahaan penyedia souvenir dan merchandise corporate di Cemorokandang, Kota Malang.',
  ],
  [
    'Ada divisi apa saja saat PKL atau magang di sini?',
    'Di CV. Saudagar Kaya Abadi terdapat 3 divisi utama: (1) Digital Marketing (website, SEO, dan marketing), (2) DKV/Multimedia (foto & video produk, konten media sosial, dan desain), serta (3) Produksi (produksi souvenir, quality control, packaging, dan administrasi order). Penempatan disesuaikan dengan jurusanmu.',
  ],
  [
    'Apakah peserta PKL benar-benar diajari dan dibimbing?',
    'Benar. Peserta mendapatkan onboarding materi di awal, pendampingan mentor praktisi pada proyek nyata, kelas/kursus skill internal, hingga evaluasi berkala. Kami berkomitmen agar anak PKL/magang pulang membawa ilmu dan portofolio nyata, bukan sekadar pekerjaan rutinitas.',
  ],
  [
    'Siapa saja yang bisa mendaftar dan apakah bisa dari luar kota?',
    'Siswa SMK (RPL, TKJ, DKV/Multimedia, BDP, Perkantoran/MPLB) maupun mahasiswa (Informatika, DKV, Pemasaran, Administrasi) dapat mendaftar. Peserta dari luar Kota Malang (Pasuruan, Surabaya, Blitar, Kediri, Jakarta, Bandung, dll.) juga dipersilakan mengajukan periode magang secara langsung (onsite di Malang).',
  ],
  [
    'Apa saja yang perlu disiapkan sebelum mendaftar PKL?',
    'Siapkan data sekolah/kampus, jurusan, jumlah peserta, serta rencana tanggal mulai dan selesai. Untuk berkas resminya, siapkan surat pengantar dari sekolah/kampus, CV ringkas, serta portofolio (jika ada). Konfirmasikan kuota divisi terlebih dahulu lewat WhatsApp sebelum mengirim berkas.',
  ],
  [
    'Bagaimana ketentuan jam kerja, biaya, dan sertifikat magang?',
    'Jam operasional umum adalah Senin–Jumat pukul 08.00–16.00 WIB. Program PKL/magang ini gratis (tidak dipungut biaya pendaftaran) dan peserta yang menyelesaikan periode dengan baik akan mendapatkan penilaian sesuai format institusi serta sertifikat resmi dari CV. Saudagar Kaya Abadi.',
  ],
];

export const steps = [
  ['Pilih jurusan & divisi', 'Pelajari halaman jurusanmu untuk melihat tugas nyata di divisi Digital Marketing, DKV/Multimedia, atau Produksi.'],
  ['Kirim rencana periode via WhatsApp', 'Sebutkan nama sekolah/kampus, jurusan, jumlah siswa, dan tanggal mulai–selesai untuk cek kuota.'],
  ['Konfirmasi berkas & mulai onboarding', 'Setelah kuota disetujui, kirim surat pengantar dan ikuti sesi pengenalan lingkungan kerja di Malang.'],
];

/**
 * Rutinitas aktivitas harian peserta PKL & magang di CV. Saudagar Kaya Abadi (Malang).
 */
export const dailyRoutine = [
  { step: '01', time: 'Kedatangan', title: 'Absen Masuk', detail: 'Peserta datang tepat waktu dan langsung melakukan absensi kehadiran pagi.', phase: 'Pagi' },
  { step: '02', time: 'Pagi', title: 'Dzikir Pagi', detail: 'Mengawali hari bersama dengan membaca dzikir pagi agar belajar dan berkarya lebih tenang serta berkah.', phase: 'Pagi' },
  { step: '03', time: 'Pagi', title: 'Piket Pagi', detail: 'Menjaga kebersihan dan kerapian meja kerja, studio, serta area kantor sebelum kegiatan dimulai.', phase: 'Pagi' },
  { step: '04', time: 'Pagi', title: 'Briefing Pagi', detail: 'Koordinasi singkat bersama mentor divisi untuk menyepakati target tugas harian dan kendala.', phase: 'Pagi' },
  { step: '05', time: 's.d. 11.30 WIB', title: 'Materi & Kegiatan Proyek', detail: 'Mengikuti sesi materi/kursus internal atau praktik proyek nyata di divisi Digital Marketing, DKV/Multimedia, maupun Produksi.', phase: 'Sesi 1' },
  { step: '06', time: '11.30 – 13.00 WIB', title: 'Istirahat (ISHOMA)', detail: 'Waktu istirahat, sholat Dzuhur, dan makan siang untuk memulihkan energi sebelum sesi sore.', phase: 'Istirahat' },
  { step: '07', time: '13.00 – 15.45 WIB', title: 'Lanjut Kegiatan & Proyek', detail: 'Melanjutkan pengerjaan proyek harian, sesi review/revisi bersama mentor, dan penyelesaian target.', phase: 'Sesi 2' },
  { step: '08', time: '15.45 WIB', title: 'Dzikir Petang', detail: 'Menutup rangkaian aktivitas kerja dan pembelajaran sore hari dengan membaca dzikir petang bersama.', phase: 'Sore' },
  { step: '09', time: 'Sore', title: 'Piket Pulang', detail: 'Merapikan kembali ruang kerja, studio foto, dan peralatan agar tetap bersih untuk keesokan harinya.', phase: 'Sore' },
  { step: '10', time: 'Kepulangan', title: 'Absen Pulang & Laporan di Grup', detail: 'Melakukan absensi pulang lalu mengirimkan laporan progres kegiatan harian di grup resmi.', phase: 'Penutup' },
];

/**
 * Testimoni asli alumni PKL & magang di CV. Saudagar Kaya Abadi (pkldisaka.id).
 */
export const testimonials = [
  {
    role: 'Alumni DKV',
    color: 'pink',
    headline: 'Beneran gak ada senioritas, mentornya super humble!',
    quote:
      'Magang di Saka bener-bener tempat paling asik! Gak ada senioritas sama sekali, mentornya humble dan ngebimbing dari nol. Kami belajar desain kemasan nyata klien dan portofolio kami jadi tebal banget pas balik ke sekolah.',
    initials: 'SK',
    name: 'Muhammad Sahrul Ramdhani & Kevin Pramudya',
    school: 'SMKN 11 Malang · Kota Malang',
  },
  {
    role: 'Alumni RPL & Web',
    color: 'lilac',
    headline: 'Dikasih pegang proyek live, ilmunya daging semua!',
    quote:
      'Di sini kami beneran ngerjain website dan optimasi SEO proyek live, bukan disuruh fotokopi atau bikin kopi. Mentor teknisnya asik banget diajak diskusi arsitektur web modern. Pengalaman paling berharga selama masa SMK!',
    initials: 'MI',
    name: 'Muhammad Maulana Ishaq',
    school: 'SMKN 1 Pasuruan · Kota Pasuruan',
  },
  {
    role: 'Alumni Multimedia',
    color: 'blue',
    headline: 'Jam kerja 5 hari teratur & suasananya family friendly!',
    quote:
      'Paling suka jam kerjanya yang teratur: Senin sampai Jumat, Sabtu–Minggu libur! Istirahat Dzuhur cukup banget buat sholat dan makan bareng. Suasananya ramah, kekeluargaan, dan saling mendukung.',
    initials: 'NS',
    name: 'Naila Sayidatul Khusnia',
    school: 'SMK NU Sunan Ampel · Kab. Malang',
  },
  {
    role: 'Alumni Produksi',
    color: 'peach',
    headline: 'Anak perantau dari Gresik ngerasa kayak rumah kedua!',
    quote:
      'Datang jauh-jauh dari Gresik buat PKL di Malang, Saka bikin ngerasa seperti rumah kedua. Fasilitas studio lengkap, alat kerja memadai, dan pelepasan magangnya berkesan banget dapet sertifikat resmi.',
    initials: 'ZA',
    name: 'Ahmad Ziyan Achwari',
    school: "SMK Mamba'ul Ihsan Gresik · Kab. Gresik",
  },
  {
    role: 'Alumni DKV',
    color: 'yellow',
    headline: 'Briefing pagi seru, semua ide kita selalu didengerin!',
    quote:
      'Briefing pagi seru banget, mentor selalu dengerin ide-ide kita. Gak ada rasa takut salah karena semua diajarin bareng-bareng. Teman-teman magang juga kompak banget kayak keluarga sendiri.',
    initials: 'EP',
    name: 'Mochammad Evan Pratama',
    school: 'SMKN 11 Malang · Kota Malang',
  },
  {
    role: 'Alumni Multimedia',
    color: 'mint',
    headline: 'Tempat eksplorasi konten kreatif & portofolio karya!',
    quote:
      'Di Saka kita diberi kebebasan bereksplorasi bikin konten visual dan video kreatif dengan arahan mentor profesional. Tempat grow bersama terbaik buat siapa saja yang mau maju!',
    initials: 'KW',
    name: 'Kirani Wahyu Kusuma',
    school: 'SMK NU Sunan Ampel · Kab. Malang',
  },
];
