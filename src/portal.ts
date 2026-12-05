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

export const articles: Article[] = [];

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
