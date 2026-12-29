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

export interface ArticleSubSection {
  heading: string;
  paragraphs: string[];
}

export interface ArticleTable {
  headers: string[];
  rows: string[][];
}

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  table?: ArticleTable;
  orderedItems?: string[];
  items?: string[];
  quote?: string;
  afterParagraphs?: string[];
  subSections?: ArticleSubSection[];
  tip?: string;
  schemaDescription?: string;
  image?: { src: string; alt: string; width: number; height: number };
}

export interface Article {
  slug: string;
  category: string;
  title: string;
  description: string;
  thumbnail: string;
  thumbnailAlt: string;
  publishedAt: string;
  datePublished?: string;
  dateModified?: string;
  readTime: string;
  lead: string;
  summaryBullets?: string[];
  sections: ArticleSection[];
  faqId?: string;
  faqHeading?: string;
  faqIntro?: string;
  faqs: [string, string][];
  closingSection?: ArticleSection;
  related: [string, string][];
  aboutName?: string;
  citations?: string[];
  relatedLinks?: string[];
  itemList?: { name: string; items: string[] };
  metaTitle?: string;
}

export const articles: Article[] = [
{
  "slug": "magang-technical-seo",
  "category": "Magang Mahasiswa",
  "title": "Magang Technical SEO untuk Mahasiswa Informatika di Malang",
  "metaTitle": "Magang Technical SEO untuk Mahasiswa Informatika di Malang",
  "description": "Magang technical SEO di Malang melatih audit indeks, Search Console, dan performa halaman. Cek tugas serta bukti kerjanya, lalu daftar sekarang.",
  "thumbnail": "/blog/magang-technical-seo.webp",
  "thumbnailAlt": "Mahasiswa magang technical SEO menunjuk grafik performa halaman di monitor bersama pembimbing berbatik",
  "publishedAt": "29 Desember 2026",
  "datePublished": "2026-12-29T09:08:00+07:00",
  "dateModified": "2026-12-29T09:08:00+07:00",
  "readTime": "7 menit baca",
  "lead": "Magang technical SEO layak dipilih bila kamu bisa memeriksa indeks, membaca Search Console, lalu memperbaiki halaman sungguhan. Pastikan target dan aksesnya disepakati bersama pembimbing.",
  "summaryBullets": [
    "Technical SEO mengurus sisi teknis agar halaman bisa ditemukan mesin pencari.",
    "Audit indeks memeriksa halaman mana yang sudah tersimpan di Google.",
    "Halaman yang belum terindeks tidak selalu bermasalah.",
    "Mahasiswa mengusulkan perbaikan, pembimbing yang menyetujui.",
    "Catat angka sebelum mengubah apa pun."
  ],
  "sections": [
    {
      "id": "audit-indeks",
      "heading": "Apa yang perlu diketahui tentang audit indeks dalam magang technical SEO?",
      "paragraphs": [
        "Audit indeks adalah pemeriksaan untuk mengetahui halaman mana yang sudah tersimpan di Google, halaman mana yang belum, dan alasan teknis di balik setiap statusnya.",
        "Bayangkan perpustakaan yang sangat besar. Buku yang belum masuk katalog sulit ditemukan, meskipun isinya bagus.",
        "Indeks Google bekerja mirip katalog itu. Tugasmu mencari tahu mengapa sebuah halaman belum tercatat."
      ],
      "table": {
        "headers": [
          "Status",
          "Artinya",
          "Langkah awal"
        ],
        "rows": [
          [
            "Dirayapi, belum diindeks",
            "Google sudah membuka halaman",
            "Periksa bila halaman itu penting"
          ],
          [
            "Ditemukan, belum diindeks",
            "Google baru mengetahui alamatnya",
            "Cek tautan internal dan sitemap"
          ],
          [
            "Ditandai noindex",
            "Halaman meminta tidak diindeks",
            "Pastikan memang disengaja"
          ],
          [
            "Alternatif dengan canonical",
            "Ada versi utama yang dipilih",
            "Umumnya tidak perlu tindakan"
          ]
        ]
      },
      "subSections": [
        {
          "heading": "Contoh konkret audit indeks dan batas penerapannya",
          "paragraphs": [
            "Misalnya, sebuah katalog punya halaman tumbler yang tidak muncul di Google. Kamu memeriksanya dan menemukan tanda noindex tertinggal.",
            "Noindex adalah perintah agar mesin pencari tidak menyimpan halaman. Setelah disetujui pembimbing, tanda itu dihapus.",
            "Contoh ini hanya simulasi. Penyebab di lapangan bisa berbeda dan kadang lebih dari satu.",
            "Google juga menjelaskan bahwa tidak semua alamat harus terindeks. Baca <a href=\"https://support.google.com/webmasters/answer/7440203?hl=en\" target=\"_blank\" rel=\"noopener\">panduan laporan pengindeksan halaman</a>."
          ]
        },
        {
          "heading": "Apakah technical SEO cocok untukmu?",
          "paragraphs": [
            "Bidang ini cocok bila kamu senang mencari sebab dari gejala. Rasanya mirip melacak bug, tetapi objeknya halaman web.",
            "Kamu akan sering membaca tabel dan kode HTML. Menulis artikel bukan pekerjaan utamanya.",
            "Lebih suka merancang fitur dari awal? Bandingkan dengan <a href=\"https://magang.web.id/blog/tempat-kerja-praktik-informatika/\">proyek kerja praktik Informatika</a> yang fokus pada sistem web."
          ]
        }
      ],
      "schemaDescription": "Audit indeks memeriksa halaman yang sudah tersimpan di Google, yang belum, dan alasan statusnya."
    },
    {
      "id": "google-search-console",
      "heading": "Bagaimana memeriksa Google Search Console?",
      "paragraphs": [
        "Periksa Google Search Console melalui laporan performa, laporan pengindeksan, dan inspeksi URL, lalu catat halaman, tanggal, status, serta dugaan penyebabnya dalam satu tabel.",
        "Google Search Console adalah layanan gratis dari Google. Pemilik website memakainya untuk melihat kinerja di hasil pencarian."
      ],
      "orderedItems": [
        "Buka laporan pengindeksan dan pilih satu alasan.",
        "Ambil beberapa contoh alamat dari daftar itu.",
        "Periksa setiap alamat dengan inspeksi URL.",
        "Jalankan uji langsung untuk melihat kondisi terbaru.",
        "Catat temuan beserta tanggal pemeriksaannya."
      ],
      "subSections": [
        {
          "heading": "Checklist bukti Google Search Console",
          "paragraphs": [
            "<strong>Alamat:</strong> URL ditulis lengkap, bukan hanya judul halaman.",
            "<strong>Tanggal:</strong> waktu pemeriksaan dan rentang data tercantum.",
            "<strong>Status:</strong> alasan disalin sesuai laporan, tanpa ditafsirkan.",
            "<strong>Canonical:</strong> versi utama halaman sudah dicek.",
            "<strong>Izin:</strong> tangkapan layar disetujui sebelum masuk laporan kampus."
          ]
        },
        {
          "heading": "Mengapa hasil uji langsung bisa berbeda?",
          "paragraphs": [
            "Data indeks menampilkan kondisi saat Google terakhir memproses halaman. Uji langsung membaca halaman pada saat itu juga.",
            "Lolos uji langsung belum menjamin halaman masuk indeks. Penjelasannya ada di <a href=\"https://support.google.com/webmasters/answer/9012289?hl=en\" target=\"_blank\" rel=\"noopener\">bantuan inspeksi URL</a>.",
            "Jadi, jangan menulis “sudah beres” hanya karena uji berhasil. Tulis tanggalnya, lalu periksa ulang beberapa hari kemudian."
          ]
        }
      ],
      "schemaDescription": "Search Console diperiksa lewat laporan performa, pengindeksan, dan inspeksi URL yang dicatat dalam satu tabel."
    },
    {
      "id": "performa-halaman",
      "heading": "Performa halaman dalam konteks program Informatika",
      "paragraphs": [
        "Performa halaman mencakup kecepatan tampil, respons terhadap sentuhan, kestabilan tata letak, serta hasil pencarian seperti jumlah tayang, klik, dan persentase klik sebuah halaman.",
        "Di <a href=\"https://magang.web.id/program/informatika/\">program Informatika magang.web.id</a>, audit teknis meliputi canonical, data terstruktur, dan kecepatan. Data pencarian dipakai untuk menentukan prioritas.",
        "Google memakai tiga ukuran pengalaman halaman bernama Core Web Vitals. Nilai berikut termasuk kategori baik."
      ],
      "table": {
        "headers": [
          "Ukuran",
          "Yang dinilai",
          "Batas baik"
        ],
        "rows": [
          [
            "LCP",
            "Konten terbesar tampil",
            "2,5 detik atau kurang"
          ],
          [
            "INP",
            "Respons setelah disentuh",
            "200 milidetik atau kurang"
          ],
          [
            "CLS",
            "Pergeseran tata letak",
            "0,1 atau kurang"
          ]
        ]
      },
      "subSections": [
        {
          "heading": "Dari mana batas angka itu berasal?",
          "paragraphs": [
            "Batasnya diterbitkan dalam <a href=\"https://web.dev/articles/vitals?hl=en\" target=\"_blank\" rel=\"noopener\">panduan Web Vitals</a>. Penilaiannya memakai persentil ke-75 dari kunjungan halaman.",
            "Artinya, sedikitnya tiga dari empat kunjungan memenuhi batas tersebut. Data ponsel dan komputer dinilai terpisah."
          ]
        },
        {
          "heading": "Bagaimana membedakan data aktual dan contoh performa halaman?",
          "paragraphs": [
            "Data aktual punya sumber, tanggal, dan alamat halaman. Contoh simulasi harus diberi label sejak awal.",
            "Lihat <a href=\"https://magang.web.id/portofolio/dashboard-data-peminjaman/\">contoh dashboard analitik SEO</a> kami. Angka di dalamnya ditandai sebagai simulasi, bukan hasil peserta.",
            "Untuk laporan kampus, pakai data proyekmu sendiri. Bila datanya rahasia, tampilkan perubahan dalam bentuk yang disetujui perusahaan."
          ]
        }
      ],
      "schemaDescription": "Performa halaman mencakup kecepatan tampil, respons, kestabilan tata letak, tayangan, klik, dan persentase klik."
    },
    {
      "id": "prioritas-perbaikan",
      "heading": "Bagaimana menilai prioritas perbaikan?",
      "paragraphs": [
        "Prioritas perbaikan dinilai dari pentingnya halaman, jumlah halaman yang terdampak, besarnya risiko, serta waktu pengerjaan, sehingga masalah pada halaman utama biasanya ditangani lebih dahulu.",
        "Daftar temuan bisa panjang. Mengerjakan semuanya sekaligus justru membuat dampaknya sulit dibaca."
      ],
      "table": {
        "headers": [
          "Temuan simulasi",
          "Dampak",
          "Prioritas"
        ],
        "rows": [
          [
            "Halaman layanan utama bertanda noindex",
            "Tidak bisa muncul di Google",
            "Tinggi"
          ],
          [
            "Canonical 12 produk mengarah ke alamat lama",
            "Versi utama membingungkan",
            "Tinggi"
          ],
          [
            "Gambar katalog terlalu besar",
            "Halaman lambat di ponsel",
            "Sedang"
          ],
          [
            "Halaman terima kasih tidak terindeks",
            "Hampir tidak ada",
            "Rendah"
          ]
        ]
      },
      "subSections": [
        {
          "heading": "Pihak yang bertanggung jawab atas prioritas perbaikan",
          "paragraphs": [
            "<strong>Mahasiswa:</strong> mengumpulkan bukti dan mengusulkan urutan perbaikan.",
            "<strong>Pembimbing perusahaan:</strong> menyetujui perubahan pada website yang sedang berjalan.",
            "<strong>Tim konten:</strong> memperbaiki isi halaman bila masalahnya bukan teknis.",
            "<strong>Dosen pembimbing:</strong> memastikan topik sesuai pedoman program studi.",
            "Pembagian ini membantu batas kerjamu tetap jelas. Sisi konten dan pemasaran bisa dilihat pada <a href=\"https://magang.web.id/program/bdp/\">program BDP</a>."
          ]
        }
      ],
      "tip": "Ubah satu jenis masalah dalam satu waktu. Kamu akan lebih mudah menjelaskan penyebab perubahan angkanya.",
      "schemaDescription": "Prioritas dinilai dari pentingnya halaman, jumlah halaman terdampak, risiko, dan waktu pengerjaan."
    },
    {
      "id": "dokumentasi-dampak",
      "heading": "Apa yang harus dikonfirmasi terkait dokumentasi dampak?",
      "paragraphs": [
        "Konfirmasikan data yang boleh dikutip, periode perbandingan, hak akses Search Console, cara menyamarkan angka, serta bentuk laporan yang diminta kampus sebelum pekerjaan dimulai.",
        "Dokumentasi dampak adalah catatan kondisi sebelum dan sesudah perbaikan. Tanpa kondisi awal, hasil kerjamu sulit dibuktikan."
      ],
      "items": [
        "Simpan angka awal sebelum mengubah halaman.",
        "Pakai rentang hari yang sama saat membandingkan.",
        "Catat hal lain yang berubah, misalnya musim promosi.",
        "Tulis juga perbaikan yang belum menunjukkan hasil."
      ],
      "subSections": [
        {
          "heading": "Bagaimana menindaklanjuti dokumentasi dampak melalui kanal resmi?",
          "paragraphs": [
            "Ajukan pertanyaan melalui <a href=\"https://magang.web.id/kontak/\">halaman kontak magang.web.id</a>. Sebutkan kampus, periode, dan format laporan yang diminta dosen.",
            "Hasil SEO sering membutuhkan waktu. Jangan menjanjikan kenaikan peringkat dalam proposalmu."
          ]
        },
        {
          "heading": "Bukti yang bisa diperiksa sebelum mendaftar",
          "paragraphs": [
            "Halaman program mencantumkan tugas, tools, dan empat fase belajar. Audit serta perbaikan website berada pada minggu ketiga sampai kelima.",
            "Penyusunan laporan dimulai sekitar minggu kedelapan. Jadwalnya menyesuaikan durasi magang dari kampusmu."
          ]
        }
      ],
      "schemaDescription": "Konfirmasikan data yang boleh dikutip, periode perbandingan, hak akses, penyamaran angka, dan format laporan."
    }
  ],
  "faqId": "faq-magang-technical-seo",
  "faqHeading": "FAQ magang technical SEO",
  "faqIntro": "Pertanyaan yang sering muncul dari mahasiswa Informatika dan Sistem Informasi sebelum memilih bidang ini.",
  "faqs": [
    [
      "Apa saja tugas magang technical SEO?",
      "Tugasnya memeriksa status indeks, sitemap, canonical, dan data terstruktur. Kamu juga membaca data Search Console serta mengecek kecepatan halaman. Setiap temuan ditulis bersama bukti dan usulan perbaikannya. Pembimbing memeriksa usulan itu lebih dahulu. Setelah disetujui, perbaikan baru diterapkan pada website perusahaan."
    ],
    [
      "Apakah harus sudah paham SEO sebelum mendaftar?",
      "Tidak harus. Dua minggu pertama berisi pengenalan arsitektur website, SEO teknis, dan Search Console. Dasar HTML akan sangat membantu karena banyak pemeriksaan dilakukan pada kode halaman. Coba buka sumber halaman sebuah website. Cari judul, deskripsi, dan canonical sebagai latihan pertama dari rumah."
    ],
    [
      "Apa bedanya technical SEO dan penulisan artikel SEO?",
      "Technical SEO memastikan halaman dapat dirayapi, dipahami, dan dibuka dengan nyaman. Penulisan artikel SEO berfokus pada topik serta jawaban untuk pembaca. Keduanya saling membutuhkan. Artikel bagus tetap sulit ditemukan bila terhalang noindex. Mahasiswa Informatika biasanya lebih dekat dengan sisi teknisnya."
    ],
    [
      "Apakah topik ini bisa dipakai untuk laporan magang atau skripsi?",
      "Bisa, selama prodi menyetujui topiknya. Contohnya audit indeks, perbaikan data terstruktur, atau otomasi laporan Search Console. Rumuskan masalah yang sempit dan bisa diukur. Mintalah izin tertulis untuk memakai data perusahaan. Bicarakan juga dengan dosen pembimbing agar metodenya sesuai pedoman kampus."
    ],
    [
      "Berapa lama sampai perbaikan indeks terlihat hasilnya?",
      "Waktunya tidak bisa dipastikan. Google menyebut pengindeksan dapat berlangsung sehari hingga satu atau dua minggu. Permintaan pengindeksan juga tidak menjamin halaman masuk. Karena itu, mulailah audit sejak awal periode magang. Catat tanggal perbaikan agar kamu punya cukup waktu untuk mengamati perubahannya."
    ]
  ],
  "closingSection": {
    "id": "langkah-berikutnya",
    "heading": "Langkah berikutnya setelah menilai dokumentasi dampak",
    "paragraphs": [
      "Cocokkan tugas technical SEO dengan pedoman prodi, siapkan satu topik audit, tanyakan izin data, lalu kirim periode magang melalui formulir untuk menunggu konfirmasi admin.",
      "Mulailah dari <a href=\"https://magang.web.id/program/informatika/\">halaman program Informatika</a>. Bila masih membandingkan bidang, lihat <a href=\"https://magang.web.id/program/\">semua pilihan program</a>.",
      "Sudah yakin? <a href=\"https://magang.web.id/daftar/\">Isi formulir pendaftaran magang</a> dengan nama kampus, prodi, periode, dan target SKS.",
      "Kamu juga bisa <a href=\"https://wa.me/6283153086173\" target=\"_blank\" rel=\"noopener\">bertanya soal magang technical SEO lewat WhatsApp</a>. Ceritakan topik audit yang ingin kamu kerjakan."
    ],
    "schemaDescription": "Cocokkan tugas dengan pedoman prodi, siapkan topik audit, tanyakan izin data, lalu kirim periode magang."
  },
  "related": [
    [
      "Program magang Informatika di Malang",
      "/program/informatika/"
    ],
    [
      "Contoh dashboard analitik SEO",
      "/portofolio/dashboard-data-peminjaman/"
    ],
    [
      "Tempat kerja praktik Informatika",
      "/blog/tempat-kerja-praktik-informatika/"
    ]
  ],
  "aboutName": "Magang technical SEO",
  "itemList": {
    "name": "Hal yang diperiksa sebelum memilih magang technical SEO",
    "items": [
      "Audit indeks",
      "Google Search Console",
      "Performa halaman",
      "Prioritas perbaikan",
      "Dokumentasi dampak"
    ]
  },
  "citations": [
    "https://support.google.com/webmasters/answer/7440203?hl=en",
    "https://support.google.com/webmasters/answer/9012289?hl=en",
    "https://web.dev/articles/vitals?hl=en"
  ],
  "relatedLinks": [
    "https://magang.web.id/program/informatika/",
    "https://magang.web.id/program/bdp/",
    "https://magang.web.id/program/"
  ]
},
{
  "slug": "pkl-administrasi-perusahaan",
  "category": "PKL SMK",
  "title": "PKL Administrasi Perusahaan dari Catatan Order ke Invoice",
  "metaTitle": "PKL Administrasi Perusahaan dari Catatan Order ke Invoice",
  "description": "PKL administrasi perusahaan di Malang melatih alur order, register pesanan, dan invoice. Lihat contoh dan cara menilainya, lalu daftar sekarang.",
  "thumbnail": "/blog/pkl-administrasi-perusahaan.webp",
  "thumbnailAlt": "Siswi PKL administrasi perusahaan mencocokkan dua lembar tabel pesanan bersama pembimbing di meja kantor",
  "publishedAt": "29 Desember 2026",
  "datePublished": "2026-12-29T08:11:00+07:00",
  "dateModified": "2026-12-29T08:11:00+07:00",
  "readTime": "7 menit baca",
  "lead": "PKL administrasi perusahaan layak dipilih bila alur ordernya jelas, dari pesanan masuk sampai invoice tercatat. Periksa juga siapa pembimbing yang mengecek pekerjaanmu.",
  "summaryBullets": [
    "Order adalah pesanan, sedangkan invoice adalah dokumen tagihan.",
    "Register pesanan mencatat semua order dalam satu tabel.",
    "Rekonsiliasi berarti mencocokkan dua catatan atau lebih.",
    "Siswa membantu mencatat, pembimbing yang menyetujui.",
    "Data klien tidak boleh masuk laporan tanpa izin."
  ],
  "sections": [
    {
      "id": "alur-order",
      "heading": "Apa yang perlu diketahui tentang alur order dalam PKL administrasi perusahaan?",
      "paragraphs": [
        "Alur order adalah urutan kerja sejak pesanan diterima, dicatat, diproduksi, diperiksa, dan dikirim, sampai tagihannya dicatat serta semua dokumennya disimpan dengan rapi.",
        "Bayangkan kamu memesan makanan. Pesananmu dicatat, dimasak, diperiksa, diantar, lalu dibayar sesuai nota.",
        "Pola serupa berlaku di <a href=\"https://magang.web.id/program/perkantoran/\">program PKL Perkantoran magang.web.id</a>. Bedanya, barang yang diurus adalah souvenir pesanan kantor."
      ],
      "table": {
        "headers": [
          "Tahap",
          "Yang dicatat",
          "Dokumen terkait"
        ],
        "rows": [
          [
            "Pesanan masuk",
            "Barang, jumlah, tenggat",
            "Penawaran harga"
          ],
          [
            "Produksi",
            "Status pengerjaan",
            "Register pesanan"
          ],
          [
            "Pengecekan",
            "Jumlah dan kondisi",
            "Checklist QC"
          ],
          [
            "Pengiriman",
            "Tanggal dan penerima",
            "Surat jalan"
          ],
          [
            "Penagihan",
            "Nomor dan nilai tagihan",
            "Invoice"
          ]
        ]
      },
      "subSections": [
        {
          "heading": "Contoh konkret alur order dan batas penerapannya",
          "paragraphs": [
            "Misalnya, sebuah kantor memesan 80 tumbler grafir. Kamu mencatat spesifikasi dan tenggatnya, lalu memperbarui status saat produksi berjalan.",
            "Setelah barang dikirim, surat jalan disimpan. Invoice kemudian dicatat dengan kode order yang sama.",
            "Contoh ini hanya simulasi. Urutan penagihan bisa berbeda, misalnya ada uang muka sebelum produksi.",
            "Tanyakan urutan yang berlaku kepada pembimbing. Jangan memakai kebiasaan perusahaan lain sebagai patokan."
          ]
        },
        {
          "heading": "Apakah divisi administrasi cocok untukmu?",
          "paragraphs": [
            "Divisi ini cocok bila kamu sabar memeriksa angka dan suka menata berkas. Mengetik cepat bukan syarat utamanya.",
            "Kamu juga perlu berani bertanya. Satu jumlah yang salah dapat membuat barang kurang saat dikirim.",
            "Pilih divisi lain bila kamu lebih senang menggambar, menulis promosi, atau membuat kode. Bicarakan pilihan itu dengan guru.",
            "Siswa dari luar kota perlu memikirkan satu hal lagi. Pastikan periode sudah dikonfirmasi sebelum mencari tempat tinggal."
          ]
        }
      ],
      "schemaDescription": "Alur order adalah urutan kerja dari pesanan masuk sampai tagihan tercatat dan dokumen tersimpan."
    },
    {
      "id": "register-pesanan",
      "heading": "Bagaimana memeriksa register pesanan?",
      "paragraphs": [
        "Register pesanan diperiksa dari kode unik, isi kolom yang lengkap, status terbaru, tenggat yang jelas, dan nama petugas yang bertanggung jawab pada setiap baris.",
        "Register pesanan adalah tabel induk semua order. Satu baris mewakili satu pesanan.",
        "Contohnya ada pada <a href=\"https://magang.web.id/portofolio/rekap-arsip-digital/\">proyek rekap order dan QC packaging</a>. Datanya simulasi, jadi aman dipelajari."
      ],
      "table": {
        "headers": [
          "Kode",
          "Pesanan",
          "Status",
          "Petugas"
        ],
        "rows": [
          [
            "ORD-201",
            "Seminar kit 150 pcs",
            "QC dan packaging",
            "Siswa A"
          ],
          [
            "ORD-202",
            "Tumbler grafir 80 pcs",
            "Proses produksi",
            "Siswa B"
          ],
          [
            "ORD-203",
            "Gift box",
            "Terkirim dan diarsipkan",
            "Siswa A"
          ]
        ]
      },
      "image": {
        "src": "/galeri/pkl-jurusan-perkantoran-administrasi-order.webp",
        "alt": "Siswi PKL jurusan Perkantoran mengelola administrasi order dan invoice di Malang",
        "width": 1086,
        "height": 1448
      },
      "subSections": [
        {
          "heading": "Checklist bukti register pesanan",
          "paragraphs": [
            "<strong>Kode:</strong> tidak ada dua pesanan dengan kode sama.",
            "<strong>Jumlah:</strong> angka sesuai dengan penawaran yang disetujui.",
            "<strong>Tenggat:</strong> tanggal ditulis dengan format yang seragam.",
            "<strong>Status:</strong> pilihan katanya tetap, misalnya “produksi”, “QC”, atau “terkirim”.",
            "<strong>Riwayat:</strong> perubahan pesanan diberi tanggal dan nama pencatat."
          ]
        },
        {
          "heading": "Cara membuat status yang seragam",
          "paragraphs": [
            "Salah ketik membuat filter tidak lengkap. “Kirim” dan “terkirim” akan terbaca sebagai dua status berbeda.",
            "Pakai pilihan <em>dropdown</em> agar isinya sama. Caranya ada di <a href=\"https://support.google.com/docs/answer/186103\" target=\"_blank\" rel=\"noopener\">panduan dropdown Google Sheets</a>.",
            "Coba dengan sepuluh pesanan buatanmu sendiri. Setelah itu, filter semua order yang belum terkirim."
          ]
        }
      ],
      "schemaDescription": "Register pesanan diperiksa dari kode unik, kelengkapan kolom, status, tenggat, dan penanggung jawab."
    },
    {
      "id": "invoice",
      "heading": "Invoice dalam konteks program PKL Perkantoran",
      "paragraphs": [
        "Invoice adalah dokumen tagihan yang memuat nomor, tanggal, pemesan, rincian barang, jumlah, dan nilai yang harus dibayar sesuai kesepakatan pesanan dengan perusahaan.",
        "Dalam program Perkantoran, kamu mengenal pencatatan invoice dan penamaan arsipnya. Nilai tagihan tetap ditentukan serta disetujui petugas perusahaan.",
        "Invoice berbeda dari kwitansi. Invoice meminta pembayaran, sedangkan kwitansi membuktikan uang sudah diterima."
      ],
      "orderedItems": [
        "Buka data order berdasarkan kodenya.",
        "Cocokkan nama barang dan jumlahnya.",
        "Catat nomor serta tanggal invoice pada register.",
        "Minta pembimbing memeriksa sebelum dokumen dikirim.",
        "Simpan berkas dengan nama yang seragam."
      ],
      "subSections": [
        {
          "heading": "Bagaimana membedakan data aktual dan contoh invoice?",
          "paragraphs": [
            "Data aktual berasal dari transaksi perusahaan. Contoh invoice dibuat untuk latihan dan harus diberi tanda jelas.",
            "Tulis kata “CONTOH” di bagian atas dokumen latihan. Pakai nama seperti “PT Contoh Satu” dan harga rekaan.",
            "Misalnya, 80 tumbler dikali harga latihan Rp10.000 menjadi Rp800.000. Angka itu bukan harga jual perusahaan."
          ]
        },
        {
          "heading": "Contoh nama berkas yang mudah dicari",
          "paragraphs": [
            "Gunakan pola tahun, bulan, jenis dokumen, dan kode order. Hasilnya, “2027-01_invoice_ORD-202”.",
            "Surat jalannya cukup mengganti jenis dokumen. Dua berkas itu akan mudah ditemukan melalui kode yang sama."
          ]
        }
      ],
      "schemaDescription": "Invoice adalah dokumen tagihan berisi nomor, tanggal, pemesan, rincian barang, dan nilai yang dibayar."
    },
    {
      "id": "rekonsiliasi-dokumen",
      "heading": "Bagaimana menilai rekonsiliasi dokumen?",
      "paragraphs": [
        "Rekonsiliasi dokumen dinilai dari kecocokan kode, barang, jumlah, dan tanggal antara register pesanan, surat jalan, serta invoice, termasuk catatan jelas untuk setiap selisih.",
        "Rekonsiliasi terdengar rumit, padahal intinya mencocokkan. Kamu seperti memeriksa struk belanja dengan isi kantong."
      ],
      "table": {
        "headers": [
          "Temuan",
          "Langkah siswa"
        ],
        "rows": [
          [
            "Jumlah di surat jalan lebih sedikit",
            "Tandai, lalu lapor pembimbing"
          ],
          [
            "Kode order kosong",
            "Cari dokumen asal, jangan menebak"
          ],
          [
            "Invoice tercatat dua kali",
            "Tanyakan nomor yang berlaku"
          ],
          [
            "Semua data cocok",
            "Beri tanggal dan nama pemeriksa"
          ]
        ]
      },
      "subSections": [
        {
          "heading": "Pihak yang bertanggung jawab atas rekonsiliasi dokumen",
          "paragraphs": [
            "<strong>Siswa:</strong> mencocokkan data dan menandai selisih.",
            "<strong>Pembimbing divisi:</strong> memutuskan perbaikan pada dokumen.",
            "<strong>Tim produksi:</strong> memastikan jumlah barang yang selesai dan dikirim.",
            "<strong>Guru pembimbing:</strong> mencocokkan kegiatan dengan target belajar sekolah.",
            "Jangan mengubah angka supaya terlihat cocok. Selisih yang dilaporkan lebih berguna daripada tabel yang tampak sempurna."
          ]
        }
      ],
      "tip": "Dalam jurnal, tulis prosesnya. Contohnya, “Saya mencocokkan sepuluh baris latihan dan menemukan satu jumlah berbeda”.",
      "schemaDescription": "Rekonsiliasi dokumen menilai kecocokan kode, barang, jumlah, dan tanggal antar dokumen pesanan."
    },
    {
      "id": "kerahasiaan-data-klien",
      "heading": "Apa yang harus dikonfirmasi terkait kerahasiaan data klien?",
      "paragraphs": [
        "Konfirmasikan data apa yang boleh dibuka, siapa yang memberi akses, di mana berkas disimpan, dan contoh mana yang boleh dipakai dalam laporan sekolah.",
        "Dokumen order memuat nama, alamat, nomor kontak, dan harga. Semua itu bukan bahan unggahan media sosial."
      ],
      "items": [
        "Jangan memotret layar atau dokumen tanpa izin.",
        "Jangan mengirim berkas kerja ke akun pribadi.",
        "Tutup akun setelah memakai komputer bersama.",
        "Ganti nama, alamat, dan harga dalam contoh laporan."
      ],
      "subSections": [
        {
          "heading": "Bagaimana menindaklanjuti kerahasiaan data klien melalui kanal resmi?",
          "paragraphs": [
            "Tanyakan aturan data melalui <a href=\"https://magang.web.id/kontak/\">halaman kontak magang.web.id</a> sebelum mulai. Setelah masuk, ikuti arahan pembimbing divisimu.",
            "Bila berkas terkirim ke orang yang salah, segera lapor. Melapor cepat memberi waktu kepada tim untuk bertindak."
          ]
        },
        {
          "heading": "Bukti yang bisa diperiksa sebelum mendaftar",
          "paragraphs": [
            "Halaman program mencantumkan tugas, tools, dan tahap belajar. Praktik pencatatan order berada pada minggu ketiga dan keempat.",
            "Lihat juga <a href=\"https://magang.web.id/aktivitas-magang/\">aktivitas harian peserta</a> untuk membayangkan suasana kerjanya. Informasi lain perlu kamu konfirmasi kepada admin."
          ]
        }
      ],
      "schemaDescription": "Konfirmasikan akses data, pemberi izin, tempat penyimpanan, dan contoh yang boleh masuk laporan."
    }
  ],
  "faqId": "faq-pkl-administrasi-perusahaan",
  "faqHeading": "FAQ PKL administrasi perusahaan",
  "faqIntro": "Pertanyaan yang sering muncul dari siswa MPLB, OTKP, dan Perkantoran sebelum memilih divisi administrasi.",
  "faqs": [
    [
      "Apa saja tugas PKL administrasi perusahaan?",
      "Tugasnya meliputi mencatat pesanan, memperbarui status, dan mengarsipkan dokumen. Kamu juga mengenal invoice, surat jalan, serta checklist pengecekan barang. Sebagian pekerjaan dilakukan bersama tim produksi. Jadi, kamu tidak selalu duduk di depan komputer. Pembimbing akan memeriksa hasil pencatatanmu sebelum dipakai."
    ],
    [
      "Apakah siswa PKL boleh membuat invoice sendiri?",
      "Kamu boleh berlatih membuat contoh invoice bila pembimbing mengizinkan. Untuk transaksi nyata, harga dan pengiriman tagihan harus disetujui petugas perusahaan. Tugas yang wajar bagi siswa adalah mencatat, mencocokkan, dan mengarsipkan. Tanyakan batas pekerjaan itu pada hari pertama agar kamu tidak ragu."
    ],
    [
      "Apa bedanya PKL administrasi dan PKL akuntansi?",
      "PKL administrasi berfokus pada kelancaran pesanan dan kerapian dokumen. PKL akuntansi lebih banyak membahas pencatatan transaksi serta laporan keuangan. Keduanya bertemu pada invoice. Di program Perkantoran, kamu belajar dari sisi alur order. Cocokkan pilihanmu dengan kompetensi yang diminta oleh sekolah."
    ],
    [
      "Apakah harus mahir Excel sebelum mulai PKL?",
      "Tidak harus mahir. Kamu cukup mengenal cara mengisi tabel, mengurutkan data, dan memakai filter. Dua minggu pertama berisi pengenalan alur pesanan serta format pencatatan. Latihan sederhana dari rumah tetap sangat membantu. Buat sepuluh pesanan rekaan, lalu coba hitung jumlah barangnya."
    ],
    [
      "Bagaimana menulis laporan PKL tentang invoice tanpa membuka data klien?",
      "Gunakan template kosong atau data rekaan yang diberi label contoh. Jelaskan alur kerja, langkah pemeriksaan, dan pelajaran yang kamu peroleh. Hindari nama klien, alamat, serta nilai transaksi asli. Mintalah pembimbing membaca lampiranmu sebelum dicetak. Guru tetap bisa menilai prosesmu dengan jelas."
    ]
  ],
  "closingSection": {
    "id": "langkah-berikutnya",
    "heading": "Langkah berikutnya setelah menilai kerahasiaan data klien",
    "paragraphs": [
      "Baca tugas program, cocokkan dengan kompetensi sekolah, siapkan pertanyaan tentang akses data, lalu ajukan jurusan dan periode PKL kepada admin untuk mendapat konfirmasi penempatan.",
      "Mulailah dari <a href=\"https://magang.web.id/program/perkantoran/\">halaman program Perkantoran</a>. Bila masih ragu, bandingkan <a href=\"https://magang.web.id/program/\">semua pilihan program PKL</a>.",
      "Sudah cocok? <a href=\"https://magang.web.id/daftar/\">Isi formulir pendaftaran</a> dengan nama sekolah, jurusan, dan periode yang diminta.",
      "Kamu juga bisa <a href=\"https://wa.me/6283153086173\" target=\"_blank\" rel=\"noopener\">menanyakan PKL administrasi lewat WhatsApp</a>. Sebutkan bahwa kamu tertarik pada alur order."
    ],
    "schemaDescription": "Baca tugas program, cocokkan kompetensi, siapkan pertanyaan tentang data, lalu ajukan periode PKL."
  },
  "related": [
    [
      "Program PKL Perkantoran di Malang",
      "/program/perkantoran/"
    ],
    [
      "Contoh rekap order dan QC packaging",
      "/portofolio/rekap-arsip-digital/"
    ],
    [
      "Tugas PKL jurusan MPLB",
      "/blog/tugas-pkl-jurusan-mplb/"
    ]
  ],
  "aboutName": "PKL administrasi perusahaan",
  "itemList": {
    "name": "Hal yang diperiksa sebelum memilih PKL administrasi perusahaan",
    "items": [
      "Alur order",
      "Register pesanan",
      "Invoice",
      "Rekonsiliasi dokumen",
      "Kerahasiaan data klien"
    ]
  },
  "citations": [
    "https://magang.web.id/program/perkantoran/",
    "https://magang.web.id/aktivitas-magang/",
    "https://support.google.com/docs/answer/186103"
  ],
  "relatedLinks": [
    "https://magang.web.id/program/perkantoran/",
    "https://magang.web.id/aktivitas-magang/",
    "https://magang.web.id/program/"
  ]
},
{
  "slug": "pkl-seo-untuk-siswa-smk",
  "category": "PKL SMK",
  "title": "PKL SEO untuk Siswa SMK lewat Riset Keyword Souvenir Kantor",
  "metaTitle": "PKL SEO untuk Siswa SMK lewat Riset Keyword Souvenir Kantor",
  "description": "PKL SEO untuk siswa SMK di Malang mengajarkan intent pencarian, riset kata kunci, brief, dan review artikel. Cek tugas dan buktinya, lalu daftar.",
  "thumbnail": "/blog/pkl-seo-untuk-siswa-smk.webp",
  "thumbnailAlt": "Siswa PKL SEO untuk siswa SMK mengelompokkan kata kunci dengan kertas tempel warna bersama pembimbing di depan laptop",
  "publishedAt": "28 Desember 2026",
  "datePublished": "2026-12-28T09:00:00+07:00",
  "dateModified": "2026-12-28T09:00:00+07:00",
  "readTime": "7 menit baca",
  "lead": "PKL SEO untuk siswa SMK cocok bila tugasnya jelas, dari membaca maksud pencarian sampai review artikel. Di magang.web.id, bahan latihannya adalah produk souvenir kantor.",
  "summaryBullets": [
    "SEO adalah cara membuat halaman mudah ditemukan lewat mesin pencari.",
    "Mulailah dari maksud pencarian, bukan dari daftar kata yang panjang.",
    "Minta contoh brief sebelum memilih tempat PKL.",
    "Catat sumber setiap angka dan fakta produk.",
    "Pemula boleh ikut karena riset dasar dibimbing dari awal."
  ],
  "sections": [
    {
      "id": "intent-pencarian",
      "heading": "Apa yang perlu diketahui tentang intent pencarian?",
      "paragraphs": [
        "Intent pencarian adalah maksud seseorang saat mengetik kata kunci, misalnya belajar, membandingkan, atau memesan barang, sehingga jenis halaman harus menyesuaikan maksud itu.",
        "Dalam PKL SEO untuk siswa SMK, intent dipelajari lebih dulu. Artikel yang salah sasaran sulit membantu pembaca.",
        "Bayangkan kamu menjaga toko. Orang yang bertanya soal bahan butuh penjelasan, bukan langsung nota pembelian."
      ],
      "table": {
        "headers": [
          "Contoh pencarian",
          "Maksudnya",
          "Halaman yang cocok"
        ],
        "rows": [
          [
            "apa itu seminar kit",
            "Ingin belajar",
            "Artikel penjelasan"
          ],
          [
            "ide souvenir kantor",
            "Mencari pilihan",
            "Artikel daftar ide"
          ],
          [
            "beda tumbler dan mug untuk hadiah",
            "Membandingkan",
            "Artikel perbandingan"
          ],
          [
            "pesan tote bag logo perusahaan",
            "Ingin memesan",
            "Halaman produk"
          ]
        ]
      },
      "subSections": [
        {
          "heading": "Contoh konkret intent pencarian dan batas penerapannya",
          "paragraphs": [
            "Tabel di atas adalah contoh latihan untuk katalog merchandise. Isinya bukan data jumlah pencarian.",
            "Satu kata kunci kadang punya dua maksud. Buka halaman hasil Google, lalu lihat jenis halaman yang paling sering muncul.",
            "Hasil Google dapat berubah menurut waktu dan lokasi. Tulis tanggal pengecekan supaya pembimbing bisa menilai catatanmu."
          ]
        }
      ],
      "schemaDescription": "Intent pencarian adalah maksud di balik kata kunci dan menentukan jenis halaman yang dibuat."
    },
    {
      "id": "riset-kata-kunci",
      "heading": "Bagaimana memeriksa riset kata kunci?",
      "paragraphs": [
        "Riset kata kunci diperiksa dari asal datanya, kesesuaian dengan produk, kelompok maksud pencarian, tanggal pengambilan, dan alasan siswa memilih satu topik untuk ditulis lebih dulu.",
        "Halaman <a href=\"https://magang.web.id/program/bdp/\">program PKL BDP</a> mencantumkan riset 20+ kata kunci merchandise kantor sebagai contoh tugas. Tools-nya meliputi Google Trends dan Keyword Planner.",
        "<a href=\"https://developers.google.com/search/docs/fundamentals/seo-starter-guide\" target=\"_blank\" rel=\"noopener\">Panduan SEO dari Google</a> menyarankan memikirkan kata yang mungkin dicari pembaca. Pembaca ahli dan pemula bisa memakai istilah berbeda."
      ],
      "orderedItems": [
        "Tulis satu produk, misalnya tote bag kantor.",
        "Kumpulkan pertanyaan yang mungkin diajukan panitia atau HRD.",
        "Cek istilahnya di Google Trends dan Keyword Planner.",
        "Kelompokkan kata yang maksudnya sama.",
        "Pilih satu kata utama untuk satu halaman."
      ],
      "image": {
        "src": "/galeri/kursus-seo-riset-kata-kunci-pkl-bdp.webp",
        "alt": "Kelas PKL riset keyword untuk peserta BDP dengan pemateri di depan layar presentasi",
        "width": 1600,
        "height": 914
      },
      "subSections": [
        {
          "heading": "Checklist bukti riset kata kunci",
          "paragraphs": [
            "Bukti yang rapi memudahkan guru membaca hasil kerjamu. Simpan semuanya dalam satu Google Sheets.",
            "<strong>Sumber:</strong> nama tools dan tanggal data diambil.",
            "<strong>Kelompok:</strong> kata yang maksudnya sama berada dalam satu baris topik.",
            "<strong>Keputusan:</strong> alasan satu topik dipilih atau ditunda.",
            "<strong>Pemilik tugas:</strong> siapa yang meriset dan siapa yang memeriksa."
          ]
        },
        {
          "heading": "Contoh mengelompokkan kata kunci katalog",
          "paragraphs": [
            "Misalnya kamu menemukan “souvenir seminar”, “isi seminar kit”, dan “ide seminar kit”. Tiga kata itu belum tentu membutuhkan tiga artikel.",
            "“Isi seminar kit” dan “ide seminar kit” bisa dijawab dalam satu panduan. “Souvenir seminar” mungkin lebih cocok menuju halaman katalog.",
            "Tulis alasan pengelompokan itu di kolom terpisah. Pembimbing dapat melihat cara berpikirmu, bukan hanya hasil akhirnya.",
            "Contoh ini memakai jenis produk pada website. Volume pencariannya sengaja tidak ditulis karena harus diambil langsung dari tools."
          ]
        }
      ],
      "schemaDescription": "Riset kata kunci diperiksa dari sumber data, kesesuaian produk, kelompok maksud, tanggal, dan alasan pemilihan."
    },
    {
      "id": "brief-seo",
      "heading": "Mengapa brief SEO penting dalam program PKL SEO?",
      "paragraphs": [
        "Brief SEO penting karena menjadi kesepakatan tertulis tentang pembaca, kata kunci, isi, sumber, dan tenggat, sehingga siswa serta pembimbing menilai artikel dengan ukuran yang sama.",
        "Tanpa brief, revisi mudah berputar-putar. Kamu mengira artikel sudah selesai, sedangkan pembimbing mengharapkan isi yang berbeda."
      ],
      "table": {
        "headers": [
          "Bagian brief",
          "Contoh isi"
        ],
        "rows": [
          [
            "Pembaca",
            "Panitia seminar di kampus"
          ],
          [
            "Kata utama",
            "ide seminar kit"
          ],
          [
            "Pertanyaan inti",
            "Barang apa yang paling berguna bagi peserta?"
          ],
          [
            "Sumber",
            "Halaman katalog dan catatan tim produksi"
          ],
          [
            "Ajakan",
            "Baca program atau hubungi admin"
          ]
        ]
      },
      "subSections": [
        {
          "heading": "Bagaimana membedakan data aktual dan contoh brief SEO?",
          "paragraphs": [
            "Data aktual punya sumber yang bisa dibuka kembali. Contoh brief hanya memperlihatkan susunan tugas.",
            "Lihat <a href=\"https://magang.web.id/portofolio/kalender-konten-katalog/\">simulasi kalender konten katalog</a> di halaman portofolio. Contohnya memuat topik, hari terbit, dan target aksi.",
            "Beri label “contoh” pada angka latihan. Jangan memindahkannya ke laporan sebagai hasil nyata."
          ]
        }
      ],
      "schemaDescription": "Brief SEO menyepakati pembaca, kata kunci, isi, sumber, dan tenggat sebelum artikel ditulis."
    },
    {
      "id": "validasi-sumber",
      "heading": "Bagaimana menilai validasi sumber?",
      "paragraphs": [
        "Validasi sumber dinilai dengan membuka asal informasi, mencocokkan isinya dengan kalimat artikel, memeriksa tanggalnya, lalu meminta orang yang memahami produk menyetujui fakta penting tersebut.",
        "Ukuran, bahan, dan minimal pesanan harus berasal dari katalog atau tim terkait. Jangan menebaknya dari website lain."
      ],
      "items": [
        "Buka sumber aslinya, bukan hanya cuplikan.",
        "Cocokkan angka, satuan, dan tanggal.",
        "Tandai kalimat yang belum punya sumber.",
        "Hapus klaim yang tidak bisa dibuktikan."
      ],
      "subSections": [
        {
          "heading": "Siapa yang bertanggung jawab atas validasi sumber?",
          "paragraphs": [
            "<strong>Siswa:</strong> mencatat tautan dan menandai fakta yang meragukan.",
            "<strong>Pembimbing divisi:</strong> memeriksa isi serta menyetujui artikel.",
            "<strong>Tim produk:</strong> memastikan bahan, ukuran, dan proses ditulis benar.",
            "<strong>Guru pembimbing:</strong> mencocokkan kegiatan dengan tujuan belajar sekolah.",
            "Kamu juga boleh memakai AI untuk mencari ide bila pembimbing mengizinkan. Faktanya tetap harus diperiksa manusia."
          ]
        }
      ],
      "schemaDescription": "Validasi sumber dilakukan dengan membuka asal informasi, mencocokkan isi dan tanggal, lalu meminta persetujuan."
    },
    {
      "id": "review-artikel",
      "heading": "Apa yang harus dikonfirmasi terkait review artikel?",
      "paragraphs": [
        "Konfirmasikan siapa yang mereview, apa saja yang dinilai, berapa kali revisi diberikan, kapan artikel boleh terbit, dan apakah hasilnya boleh dimasukkan ke portofolio siswa.",
        "Review bukan hanya mengecek salah ketik. Pembimbing juga menilai apakah artikel menjawab pertanyaan pembaca."
      ],
      "table": {
        "headers": [
          "Yang direview",
          "Pertanyaan pemeriksaan"
        ],
        "rows": [
          [
            "Maksud",
            "Apakah jawaban muncul di awal?"
          ],
          [
            "Kata kunci",
            "Apakah kalimatnya tetap wajar?"
          ],
          [
            "Fakta",
            "Apakah sumbernya bisa dibuka?"
          ],
          [
            "Tautan",
            "Apakah halaman tujuannya benar?"
          ],
          [
            "Gambar",
            "Apakah teks alternatifnya sesuai foto?"
          ]
        ]
      },
      "subSections": [
        {
          "heading": "Bagaimana menindaklanjuti review artikel melalui kanal resmi?",
          "paragraphs": [
            "Catat masukan pada dokumen yang sama, lalu tulis perubahan yang sudah kamu lakukan. Cara ini membuat proses belajarmu terlihat.",
            "Pertanyaan tentang program sebaiknya dikirim lewat <a href=\"https://magang.web.id/kontak/\">halaman kontak</a>. Hindari mengandalkan informasi dari akun yang tidak jelas."
          ]
        },
        {
          "heading": "Bukti yang bisa diperiksa sebelum mendaftar",
          "paragraphs": [
            "Halaman program BDP memuat tugas harian, tools, dan tahapan belajar. Riset dasar berada di minggu pertama dan kedua.",
            "Artikel yang terbit tidak otomatis berada di peringkat atas. Google menyebut perubahan bisa terlihat dalam hitungan jam sampai beberapa bulan."
          ]
        }
      ],
      "tip": "Dalam laporan, tulis prosesmu dengan jujur. Contohnya, “Saya mengelompokkan kata kunci dan merevisi artikel dua kali”, bukan “Saya membuat website peringkat satu”.",
      "schemaDescription": "Konfirmasikan reviewer, kriteria, jumlah revisi, izin terbit, dan izin portofolio."
    }
  ],
  "faqId": "faq-pkl-seo-siswa-smk",
  "faqHeading": "FAQ PKL SEO untuk siswa SMK",
  "faqIntro": "Pertanyaan yang sering muncul dari siswa BDP atau Pemasaran sebelum memilih divisi digital marketing.",
  "faqs": [
    [
      "Apakah siswa SMK harus bisa SEO sebelum PKL?",
      "Tidak harus. Kamu dibimbing dari riset kata kunci dasar sampai menulis artikel. Pengalaman jualan sambil live juga tidak diwajibkan. Siapkan contoh tulisan promosi atau rencana konten sederhana sebagai perkenalan. Kemauan membaca, menulis, dan menerima revisi akan sangat membantu. Tanyakan juga kebutuhan laptop kepada admin."
    ],
    [
      "Jurusan apa yang cocok untuk PKL SEO?",
      "Jurusan BDP, Pemasaran, dan Bisnis Digital paling dekat dengan tugas ini. Pekerjaannya meliputi riset, menulis, dan membaca data konten. Siswa RPL biasanya lebih cocok ke pengembangan website. Siswa DKV lebih banyak menangani foto dan desain. Ceritakan minatmu kepada admin agar pilihan divisinya bisa didiskusikan."
    ],
    [
      "Apa bedanya PKL SEO dan PKL media sosial?",
      "SEO membantu orang menemukan halaman saat sedang mencari jawaban. Media sosial menampilkan konten di beranda atau akun pengikut. Tugas SEO banyak berisi riset dan artikel. Tugas media sosial banyak berisi naskah pendek dan jadwal unggahan. Dalam program BDP, kamu mengenal keduanya melalui kalender konten bersama tim DKV."
    ],
    [
      "Apakah artikel buatan siswa PKL pasti masuk halaman pertama Google?",
      "Tidak ada yang bisa menjaminnya. Peringkat dipengaruhi banyak hal, termasuk isi halaman dan persaingan topik. Tugasmu adalah membuat artikel yang jelas, benar, dan berguna. Hasilnya dapat dipantau melalui Google Search Console bersama pembimbing. Tulis tanggal pemantauan agar perkembangan artikel mudah dijelaskan dalam laporan sekolah."
    ],
    [
      "Apakah PKL SEO di magang.web.id dipungut biaya?",
      "Pendaftaran program ini gratis. Kamu tetap perlu menyiapkan biaya pribadi, seperti transportasi, makan, dan tempat tinggal. Kegiatan umumnya berlangsung Senin sampai Jumat, pukul 08.00–16.00 WIB. Durasi mengikuti ketentuan sekolah dan kesepakatan dengan perusahaan. Tunggu konfirmasi periode dari admin sebelum mengurus tempat tinggal di Malang."
    ]
  ],
  "closingSection": {
    "id": "langkah-berikutnya",
    "heading": "Langkah berikutnya sebelum memilih PKL SEO",
    "paragraphs": [
      "Pilih PKL SEO setelah membaca tugas program, menyiapkan contoh tulisan, mencatat pertanyaan tentang brief dan review, lalu meminta konfirmasi periode kepada admin magang.web.id.",
      "Mulailah dari <a href=\"https://magang.web.id/program/bdp/\">halaman program BDP</a>. Kamu juga bisa membandingkan <a href=\"https://magang.web.id/program/\">semua pilihan program</a>.",
      "Jika sudah cocok, <a href=\"https://magang.web.id/daftar/\">isi formulir pendaftaran</a>. Tulis sekolah, jurusan, periode, dan minatmu pada SEO.",
      "Masih ragu soal tugasnya? <a href=\"https://wa.me/6283153086173\" target=\"_blank\" rel=\"noopener\">Diskusikan PKL SEO lewat WhatsApp</a>."
    ],
    "schemaDescription": "Baca tugas program, siapkan contoh tulisan, catat pertanyaan, lalu minta konfirmasi periode."
  },
  "related": [
    [
      "Program PKL BDP di Malang",
      "/program/bdp/"
    ],
    [
      "Simulasi kalender konten katalog",
      "/portofolio/kalender-konten-katalog/"
    ],
    [
      "Tugas PKL jurusan BDP",
      "/blog/tugas-pkl-jurusan-bdp/"
    ]
  ],
  "aboutName": "PKL SEO untuk siswa SMK",
  "itemList": {
    "name": "Hal yang diperiksa sebelum memilih PKL SEO",
    "items": [
      "Intent pencarian",
      "Riset kata kunci",
      "Brief SEO",
      "Validasi sumber",
      "Review artikel"
    ]
  },
  "citations": [
    "https://magang.web.id/program/bdp/",
    "https://developers.google.com/search/docs/fundamentals/seo-starter-guide"
  ],
  "relatedLinks": [
    "https://magang.web.id/program/bdp/",
    "https://magang.web.id/program/",
    "https://magang.web.id/portofolio/kalender-konten-katalog/"
  ]
},
{
  "slug": "tempat-pkl-it-support-malang",
  "category": "PKL SMK",
  "title": "Tempat PKL IT Support Malang untuk Latihan Troubleshooting",
  "metaTitle": "Tempat PKL IT Support Malang untuk Latihan Troubleshooting",
  "description": "Tempat PKL IT support Malang untuk siswa TKJ dan TJKT. Pelajari cara menilai troubleshooting, inventaris, dan catatan perbaikan, lalu daftar.",
  "thumbnail": "/blog/tempat-pkl-it-support-malang.webp",
  "thumbnailAlt": "Dua siswa di tempat PKL IT support Malang memeriksa isi komputer dan mencatat inventaris bersama pembimbing",
  "publishedAt": "28 Desember 2026",
  "datePublished": "2026-12-28T08:24:00+07:00",
  "dateModified": "2026-12-28T08:24:00+07:00",
  "readTime": "7 menit baca",
  "lead": "Tempat PKL IT support Malang yang baik melatihmu mengenali masalah, mencatat perangkat, dan melapor. Cek ketiganya sebelum memilih program.",
  "summaryBullets": [
    "Tanyakan contoh masalah yang boleh ditangani siswa.",
    "Lihat format inventaris dan catatan perbaikannya.",
    "Pastikan ada pembimbing yang menerima eskalasi.",
    "Sepakati target kerja sebelum hari pertama.",
    "Jaga data perusahaan saat menyusun laporan."
  ],
  "sections": [
    {
      "id": "identifikasi-masalah",
      "heading": "Apa itu identifikasi masalah di tempat PKL IT support Malang?",
      "paragraphs": [
        "Identifikasi masalah adalah kegiatan mencatat gejala, waktu kejadian, perangkat yang terdampak, dan perubahan terakhir sebelum siswa mencoba memperbaiki komputer atau jaringan milik perusahaan.",
        "IT support berarti membantu rekan kerja saat perangkatnya bermasalah. Troubleshooting adalah proses mencari penyebabnya secara berurutan.",
        "Laporan “komputer rusak” belum cukup. Kamu perlu tahu apa yang terlihat, sejak kapan, dan siapa yang mengalaminya."
      ],
      "items": [
        "Apa yang terjadi saat masalah muncul?",
        "Kapan terakhir kali perangkat bekerja normal?",
        "Apakah komputer lain mengalami hal yang sama?",
        "Apa yang baru dipasang, dipindah, atau diperbarui?"
      ],
      "subSections": [
        {
          "heading": "Contoh konkret identifikasi masalah dan batasnya",
          "paragraphs": [
            "Misalnya, printer label tidak mencetak. Periksa daya, kertas, kabel, lalu koneksinya dengan komputer.",
            "Jika satu komputer gagal tetapi yang lain berhasil, masalahnya mungkin ada di komputer pertama. Dugaan itu tetap perlu diuji.",
            "Batasnya jelas. Siswa tidak membongkar perangkat, menghapus data, atau mengubah router tanpa izin pembimbing."
          ]
        }
      ],
      "schemaDescription": "Identifikasi masalah mencatat gejala, waktu, perangkat terdampak, dan perubahan terakhir sebelum perbaikan."
    },
    {
      "id": "inventaris-perangkat",
      "heading": "Bagaimana memeriksa inventaris perangkat IT?",
      "paragraphs": [
        "Inventaris perangkat IT diperiksa dengan mencocokkan kode, jenis, lokasi, kondisi, dan pengguna pada daftar dengan perangkat yang benar-benar ada di ruang kerja.",
        "Inventaris adalah daftar barang yang dimiliki dan dipakai. Daftar ini membantu tim tahu perangkat mana yang perlu dirawat.",
        "<a href=\"https://magang.web.id/program/tkj/\">Program PKL TKJ magang.web.id</a> mencantumkan inventaris perangkat, printer label, dan log pemeliharaan sebagai tugas siswa."
      ],
      "table": {
        "headers": [
          "Kolom",
          "Contoh isi (bukan data asli)"
        ],
        "rows": [
          [
            "Kode",
            "PC-01"
          ],
          [
            "Jenis",
            "Komputer editing"
          ],
          [
            "Lokasi",
            "Studio foto"
          ],
          [
            "Kondisi",
            "Menyala, kipas berisik"
          ],
          [
            "Tindakan",
            "Dibersihkan"
          ]
        ]
      },
      "image": {
        "src": "/galeri/pkl-jurusan-tkj-dokumentasi-sistem-laporan.webp",
        "alt": "Siswa PKL TKJ menyusun dokumentasi sistem dan laporan perangkat di laptop",
        "width": 1086,
        "height": 1448
      },
      "subSections": [
        {
          "heading": "Checklist bukti inventaris",
          "paragraphs": [
            "<strong>Label:</strong> kode pada perangkat sama dengan kode di daftar.",
            "<strong>Spesifikasi:</strong> prosesor, RAM, dan penyimpanan ditulis dari hasil pengecekan, bukan perkiraan.",
            "<strong>Tanggal:</strong> setiap perubahan punya tanggal dan nama pencatat.",
            "Di Windows, perintah <a href=\"https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/systeminfo\" target=\"_blank\" rel=\"noopener\">systeminfo dari Microsoft</a> menampilkan sistem operasi, RAM, dan kartu jaringan."
          ]
        }
      ],
      "schemaDescription": "Inventaris diperiksa dengan mencocokkan kode, jenis, lokasi, kondisi, dan pengguna perangkat."
    },
    {
      "id": "diagnosis-perangkat",
      "heading": "Mengapa diagnosis perangkat penting saat PKL troubleshooting komputer?",
      "paragraphs": [
        "Diagnosis perangkat penting karena siswa belajar menguji satu kemungkinan penyebab setiap kali, sehingga perbaikan tidak asal coba dan hasilnya dapat dijelaskan kepada pembimbing.",
        "Diagnosis mirip pemeriksaan dokter. Gejala dikumpulkan dulu, baru penyebab dan tindakannya ditentukan."
      ],
      "orderedItems": [
        "Tulis gejala dengan kalimat sederhana.",
        "Cek hal termudah, seperti daya, kabel, dan koneksi.",
        "Uji satu dugaan saja, lalu catat hasilnya.",
        "Kembalikan pengaturan bila dugaan itu salah.",
        "Minta pengguna mencoba lagi sebelum masalah ditutup."
      ],
      "subSections": [
        {
          "heading": "Bagaimana membedakan data aktual dan contoh diagnosis perangkat?",
          "paragraphs": [
            "Data aktual berasal dari perangkat yang kamu periksa. Contohnya pesan error, hasil ping, atau sisa ruang penyimpanan.",
            "Contoh dari internet hanya bahan belajar. Jangan menyalinnya ke laporan seolah terjadi di tempat PKL.",
            "Kamu bisa melihat bentuknya pada <a href=\"https://magang.web.id/portofolio/topologi-jaringan-lab/\">contoh dokumentasi jaringan kantor</a>. Di sana ada lembar pemeriksaan router, PC, dan printer."
          ]
        }
      ],
      "schemaDescription": "Diagnosis melatih siswa menguji satu dugaan setiap kali dan menjelaskan hasilnya."
    },
    {
      "id": "eskalasi",
      "heading": "Bagaimana menilai eskalasi di tempat PKL IT?",
      "paragraphs": [
        "Eskalasi dinilai dari kejelasan batas tugas siswa, nama pembimbing yang dihubungi, cara melapor, dan jenis masalah yang harus segera diserahkan kepada pihak lain.",
        "Eskalasi berarti meneruskan masalah kepada orang yang lebih berwenang. Ini bagian dari prosedur, bukan tanda kamu gagal."
      ],
      "items": [
        "Kabel longgar: rapikan, uji, lalu catat.",
        "Aplikasi sering tertutup: catat pesan error dan tanya pembimbing.",
        "Bau terbakar atau percikan: jauhi perangkat dan segera lapor.",
        "Data hilang: hentikan pemakaian dan segera lapor.",
        "Perlu kata sandi admin: serahkan kepada pembimbing."
      ],
      "subSections": [
        {
          "heading": "Pihak yang bertanggung jawab atas eskalasi",
          "paragraphs": [
            "<strong>Siswa:</strong> melaporkan gejala dan langkah yang sudah dicoba.",
            "<strong>Pembimbing perusahaan:</strong> memutuskan perbaikan, akses, atau penggantian perangkat.",
            "<strong>Guru pembimbing:</strong> membantu bila tugas tidak sesuai dengan kesepakatan sekolah.",
            "Saat wawancara, tanyakan siapa pembimbing harianmu. Tanyakan juga penggantinya ketika beliau tidak masuk."
          ]
        }
      ],
      "schemaDescription": "Eskalasi yang jelas memuat batas tugas siswa, pembimbing yang dihubungi, dan cara melapor."
    },
    {
      "id": "catatan-perbaikan",
      "heading": "Apa yang harus dikonfirmasi tentang catatan perbaikan?",
      "paragraphs": [
        "Konfirmasikan format catatan perbaikan, tempat menyimpannya, siapa yang memeriksa, serta bagian mana yang boleh kamu masukkan ke laporan PKL dan portofolio sekolah.",
        "Catatan perbaikan adalah riwayat singkat dari gejala sampai hasil. Orang lain harus bisa memahaminya tanpa bertanya lagi."
      ],
      "items": [
        "Tanggal dan kode perangkat.",
        "Gejala yang dilaporkan pengguna.",
        "Langkah yang dicoba beserta hasilnya.",
        "Penyebab yang ditemukan, atau tulis “belum diketahui”.",
        "Nama pemeriksa dan status akhir."
      ],
      "subSections": [
        {
          "heading": "Menindaklanjuti catatan perbaikan lewat kanal resmi",
          "paragraphs": [
            "Minta pembimbing memeriksa catatanmu secara berkala. Kesalahan kecil lebih mudah dibetulkan saat kejadiannya masih segar.",
            "Samarkan nama pengguna, alamat IP, dan nomor seri. Jangan pernah menulis kata sandi di laporan."
          ]
        },
        {
          "heading": "Bukti yang bisa diperiksa sebelum mendaftar",
          "paragraphs": [
            "Baca tugas, alat, dan tahapan di halaman program TKJ. Lihat juga <a href=\"https://magang.web.id/aktivitas-magang/\">galeri aktivitas magang</a> untuk mengenal suasana kerjanya.",
            "Program ini tidak hanya berisi urusan komputer. Siswa TKJ juga membantu riset kata kunci dan unggahan konten.",
            "Kuota dan periode dapat berubah. Tunggu konfirmasi admin sebelum mengurus surat sekolah."
          ]
        }
      ],
      "tip": "Biasakan menulis catatan sebelum pindah ke pekerjaan lain. Tiga baris yang jelas lebih berguna daripada satu halaman yang ditulis dari ingatan.",
      "schemaDescription": "Konfirmasikan format, penyimpanan, pemeriksa, dan izin pemakaian catatan perbaikan."
    }
  ],
  "faqId": "faq-pkl-it-support",
  "faqHeading": "FAQ tempat PKL IT support di Malang",
  "faqIntro": "Pertanyaan yang sering muncul dari siswa TKJ dan TJKT sebelum memilih divisi IT support.",
  "faqs": [
    [
      "Apakah siswa harus bisa merakit komputer sebelum PKL IT support?",
      "Tidak harus mahir. Kenali dulu nama komponen, fungsi kabel, dan cara mematikan komputer dengan benar. Tugas awal bisa berupa pengecekan perangkat dan pencatatan inventaris. Sampaikan kemampuanmu dengan jujur saat perkenalan. Pembimbing kemudian dapat memilih tugas yang aman. Bawa juga catatan praktikum dari sekolah."
    ],
    [
      "Apa beda PKL IT support dan PKL jaringan?",
      "IT support membantu pengguna saat komputer, printer, atau aplikasinya bermasalah. PKL jaringan lebih fokus pada router, Wi-Fi, dan pembagian koneksi. Di program TKJ magang.web.id, keduanya saling berkaitan. Kamu bisa mengecek komputer sekaligus mendokumentasikan jaringan. Tanyakan porsi tugasnya kepada admin sebelum mendaftar."
    ],
    [
      "Alat apa yang dipakai saat PKL troubleshooting komputer?",
      "Program TKJ mencantumkan Windows, Linux dasar, MikroTik, alat diagnosis jaringan, dan Google Sheets. Google Sheets dapat dipakai untuk inventaris dan log perawatan. Kamu tidak perlu membeli perangkat lebih dulu. Tanyakan kepada admin apakah laptop pribadi dibutuhkan. Alat yang dipakai mengikuti tugas dari pembimbing."
    ],
    [
      "Bagaimana jika masalah komputer tidak berhasil diperbaiki?",
      "Catat langkah yang sudah kamu coba, lalu serahkan kepada pembimbing. Hasil yang belum berhasil tetap berguna untuk laporan. Jelaskan dugaan awal, pengujian, dan alasan masalah diteruskan. Jangan mengulang percobaan yang berisiko merusak data. Pembimbing akan menentukan perbaikan lanjutan atau penggantian perangkat."
    ],
    [
      "Apakah PKL IT support di magang.web.id berbayar?",
      "Pendaftaran program ini gratis. Kamu tetap menyiapkan biaya pribadi, misalnya transportasi, makan, dan tempat tinggal. Durasi PKL mengikuti ketentuan sekolah dan kesepakatan dengan perusahaan. Tulis tanggal mulai dan selesai pada formulir. Admin akan mencocokkannya dengan kuota yang tersedia pada periode tersebut."
    ]
  ],
  "closingSection": {
    "id": "langkah-berikutnya",
    "heading": "Langkah berikutnya sebelum memilih PKL IT support",
    "paragraphs": [
      "Pilih PKL IT support setelah membaca program, mencocokkan tugas dengan target sekolah, menyiapkan pertanyaan tentang eskalasi, lalu meminta konfirmasi periode kepada admin.",
      "Mulailah dari <a href=\"https://magang.web.id/program/tkj/\">halaman program TKJ</a>. Tandai tugas yang ingin kamu pelajari.",
      "Jika sudah cocok, <a href=\"https://magang.web.id/daftar/\">isi formulir pendaftaran</a>. Tulis sekolah, jurusan, periode, dan minatmu pada troubleshooting.",
      "Masih ragu soal batas tugas? <a href=\"https://wa.me/6283153086173\" target=\"_blank\" rel=\"noopener\">Tanyakan PKL IT support lewat WhatsApp</a>."
    ],
    "schemaDescription": "Baca program, cocokkan target sekolah, siapkan pertanyaan, lalu minta konfirmasi periode."
  },
  "related": [
    [
      "Program PKL TKJ di Malang",
      "/program/tkj/"
    ],
    [
      "Contoh dokumentasi jaringan kantor",
      "/portofolio/topologi-jaringan-lab/"
    ],
    [
      "Galeri aktivitas magang",
      "/aktivitas-magang/"
    ]
  ],
  "aboutName": "Tempat PKL IT support Malang",
  "itemList": {
    "name": "Hal yang diperiksa sebelum memilih PKL IT support",
    "items": [
      "Identifikasi masalah",
      "Inventaris perangkat",
      "Diagnosis perangkat",
      "Jalur eskalasi",
      "Catatan perbaikan"
    ]
  },
  "citations": [
    "https://magang.web.id/program/tkj/",
    "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/systeminfo"
  ],
  "relatedLinks": [
    "https://magang.web.id/program/tkj/",
    "https://magang.web.id/portofolio/topologi-jaringan-lab/",
    "https://magang.web.id/aktivitas-magang/"
  ]
},
{
  "slug": "tempat-pkl-fotografi-produk",
  "category": "PKL SMK",
  "title": "Tempat PKL Fotografi Produk di Studio Merchandise untuk DKV",
  "metaTitle": "Tempat PKL Fotografi Produk di Studio Merchandise untuk DKV",
  "description": "Tempat PKL fotografi produk di Malang untuk siswa DKV. Pelajari brief, lighting, warna, seleksi, dan portofolio fotonya, lalu daftar programnya.",
  "thumbnail": "/blog/tempat-pkl-fotografi-produk.webp",
  "thumbnailAlt": "Dua siswa di tempat PKL fotografi produk memotret tumbler dan kotak hadiah dengan reflektor bersama pembimbing studio",
  "publishedAt": "26 Desember 2026",
  "datePublished": "2026-12-26T09:04:00+07:00",
  "dateModified": "2026-12-26T09:04:00+07:00",
  "readTime": "7 menit baca",
  "lead": "Tempat PKL fotografi produk yang baik punya brief jelas, alat studio, dan pembimbing. Di magang.web.id, siswa DKV memotret souvenir perusahaan di Malang.",
  "summaryBullets": [
    "Minta contoh brief sebelum memilih tempat PKL.",
    "Periksa siapa yang membimbing lighting, komposisi, dan warna.",
    "Pastikan ada tahap seleksi dan editing, bukan hanya memotret.",
    "Tanyakan foto mana yang boleh masuk portofolio.",
    "Pemula boleh mendaftar karena dasar pemotretan dibimbing mentor."
  ],
  "sections": [
    {
      "id": "brief-foto-produk",
      "heading": "Apa isi brief foto di tempat PKL fotografi produk?",
      "paragraphs": [
        "Brief foto produk adalah catatan tugas yang menjelaskan barang, tujuan foto, jumlah hasil, rasio gambar, gaya visual, dan tenggat sebelum siswa mulai memotret.",
        "Brief membuat penilaian lebih adil. Kamu dan pembimbing memakai ukuran hasil yang sama.",
        "Tempat PKL yang siap biasanya bisa menunjukkan contoh brief. Jika belum ada, tanyakan bagaimana tugas foto diberikan setiap hari."
      ],
      "table": {
        "headers": [
          "Bagian brief",
          "Contoh isi"
        ],
        "rows": [
          [
            "Produk",
            "Satu paket gift set perusahaan"
          ],
          [
            "Tujuan",
            "Katalog website dan media sosial"
          ],
          [
            "Jumlah hasil",
            "6 foto produk"
          ],
          [
            "Rasio",
            "16:9 atau 4:3 untuk web, 4:5 untuk feed"
          ],
          [
            "Catatan",
            "Logo terbaca, latar bersih"
          ]
        ]
      },
      "subSections": [
        {
          "heading": "Contoh brief gift set dan batas penerapannya",
          "paragraphs": [
            "Contoh pada tabel mengikuti <a href=\"https://magang.web.id/portofolio/identitas-visual-acara/\">simulasi proyek foto produk</a> di halaman portofolio. Brief itu juga meminta mockup logo dan video pendek.",
            "Angka tersebut adalah simulasi, bukan target untuk semua peserta. Jumlah foto sebenarnya mengikuti produk dan kesepakatan dengan pembimbing.",
            "Produk baru yang belum diluncurkan perlu dijaga. Jangan mengunggahnya ke akun pribadi sebelum mendapat izin."
          ]
        }
      ],
      "schemaDescription": "Brief foto produk memuat barang, tujuan, jumlah hasil, rasio, gaya visual, dan tenggat."
    },
    {
      "id": "lighting-dan-komposisi",
      "heading": "Bagaimana memeriksa lighting dan komposisi foto produk?",
      "paragraphs": [
        "Lighting dan komposisi diperiksa dari bayangan, pantulan, posisi produk, serta ruang kosong di sekitarnya, lalu dibandingkan dengan tujuan foto yang tertulis dalam brief.",
        "Lighting berarti pengaturan cahaya. Komposisi berarti cara menata benda di dalam bingkai foto.",
        "<a href=\"https://www.adobe.com/creativecloud/photography/discover/product-photography\" target=\"_blank\" rel=\"noopener\">Panduan foto produk Adobe</a> menyarankan softbox atau light tent. Keduanya menyebarkan cahaya sehingga bayangan keras berkurang."
      ],
      "orderedItems": [
        "Bersihkan debu, sidik jari, dan label yang menempel.",
        "Pasang kamera di tripod, lalu kunci sudut terbaik.",
        "Atur lampu utama, kemudian tambahkan reflektor di sisi gelap.",
        "Ambil satu foto uji dan periksa di layar besar.",
        "Potret beberapa sudut agar bentuk produk terlihat."
      ],
      "image": {
        "src": "/galeri/pkl-jurusan-dkv-foto-produk-studio.webp",
        "alt": "Siswi PKL jurusan DKV memotret produk souvenir hardbox di mini studio Malang",
        "width": 1600,
        "height": 914
      },
      "subSections": [
        {
          "heading": "Checklist bukti lighting dan komposisi",
          "paragraphs": [
            "Simpan foto uji pertama dan foto akhir. Perbandingan keduanya menunjukkan apa yang kamu pelajari.",
            "<strong>Bayangan:</strong> lembut dan tidak menutupi logo.",
            "<strong>Pantulan:</strong> lampu tidak membentuk bercak putih pada tumbler atau kemasan mengilap.",
            "<strong>Bingkai:</strong> produk tegak, tidak terpotong, dan punya ruang untuk teks katalog.",
            "<strong>Catatan:</strong> posisi lampu ditulis agar foto berikutnya konsisten."
          ]
        }
      ],
      "schemaDescription": "Lighting dan komposisi diperiksa dari bayangan, pantulan, posisi produk, dan ruang kosong."
    },
    {
      "id": "warna-produk",
      "heading": "Mengapa warna produk penting saat PKL fotografi studio?",
      "paragraphs": [
        "Warna produk penting karena calon pembeli menilai barang dari foto, sehingga warna yang meleset dapat menimbulkan salah paham antara pelanggan dan tim produksi.",
        "Merchandise perusahaan sering memakai warna merek. Biru tua yang berubah menjadi hitam bisa membuat klien ragu.",
        "Mulailah dari white balance, yaitu pengaturan agar warna putih tampak netral. Gunakan jenis lampu yang sama selama satu sesi."
      ],
      "items": [
        "Letakkan produk asli di dekat layar saat mengedit.",
        "Hindari mencampur cahaya jendela dan lampu studio.",
        "Potret kertas putih atau abu-abu sebagai acuan awal.",
        "Gunakan pengaturan yang sama untuk satu seri produk."
      ],
      "subSections": [
        {
          "heading": "Bagaimana membedakan data aktual dan contoh warna produk?",
          "paragraphs": [
            "Data aktual berasal dari barang fisik, kode warna, atau berkas desain yang disetujui. Contoh warna hanya membantu membayangkan hasil.",
            "Tandai mockup dengan jelas. Mockup adalah gambar tiruan yang menunjukkan letak logo sebelum produk dibuat.",
            "Warna di layar ponsel dan laptop bisa berbeda. Karena itu, mintalah pembimbing menyetujui warna memakai produk aslinya."
          ]
        }
      ],
      "schemaDescription": "Warna produk perlu dicocokkan dengan barang fisik agar pelanggan dan tim produksi tidak salah paham."
    },
    {
      "id": "seleksi-dan-editing",
      "heading": "Bagaimana menilai seleksi dan editing foto PKL?",
      "paragraphs": [
        "Seleksi dan editing dinilai dari alasan memilih foto, kerapian hasil, kesesuaian warna, serta kemampuan siswa menjelaskan setiap perubahan kepada pembimbing studio atau guru.",
        "Seleksi berarti memilih foto terbaik dari banyak jepretan. Satu sudut cukup diwakili satu foto yang tajam.",
        "Editing merapikan foto, bukan mengubah bentuk barang. Jangan menghapus cacat yang memang ada pada produk."
      ],
      "table": {
        "headers": [
          "Tahap",
          "Yang diperiksa"
        ],
        "rows": [
          [
            "Seleksi",
            "Fokus tajam dan logo terbaca"
          ],
          [
            "Koreksi dasar",
            "Terang, white balance, dan kemiringan"
          ],
          [
            "Pembersihan",
            "Debu kecil dan noda latar"
          ],
          [
            "Ekspor",
            "Rasio, ukuran, dan nama berkas"
          ]
        ]
      },
      "subSections": [
        {
          "heading": "Siapa yang bertanggung jawab atas seleksi dan editing?",
          "paragraphs": [
            "<strong>Siswa:</strong> memilih foto awal, mengedit, dan mencatat alasannya.",
            "<strong>Pembimbing studio:</strong> memberi revisi dan menentukan foto yang boleh tayang.",
            "<strong>Guru pembimbing:</strong> mencocokkan kegiatan dengan tujuan belajar dan format laporan sekolah.",
            "Program DKV memakai Photoshop, Illustrator, dan Canva Pro. Aplikasi yang kamu pakai mengikuti tugas dari mentor."
          ]
        }
      ],
      "schemaDescription": "Seleksi dan editing dinilai dari alasan memilih, kerapian, kesesuaian warna, dan penjelasan perubahan."
    },
    {
      "id": "portofolio-foto-pkl",
      "heading": "Apa yang perlu dikonfirmasi tentang portofolio foto?",
      "paragraphs": [
        "Konfirmasikan foto yang boleh dibagikan, cara mencantumkan peranmu, batas penyebutan nama klien, serta format berkas yang dapat dibawa pulang setelah masa PKL selesai.",
        "Portofolio kecil sudah cukup bila ceritanya jelas. Pilih karya yang menunjukkan proses, bukan sekadar jumlah."
      ],
      "items": [
        "Satu foto utama dengan latar bersih.",
        "Satu foto detail logo atau bahan.",
        "Satu perbandingan sebelum dan sesudah editing.",
        "Satu paragraf tentang brief, peran, dan kendala."
      ],
      "subSections": [
        {
          "heading": "Menindaklanjuti portofolio melalui kanal resmi",
          "paragraphs": [
            "Lihat <a href=\"https://magang.web.id/portofolio/\">contoh proyek di halaman portofolio</a> untuk memahami susunan brief dan hasil. Beberapa angkanya berupa simulasi.",
            "Suasana kerja harian bisa kamu lihat di <a href=\"https://magang.web.id/aktivitas-magang/\">galeri aktivitas magang</a>. Bandingkan dengan tugas yang ingin kamu pelajari.",
            "Izin tayang sebaiknya tertulis. Pesan singkat dari pembimbing dapat disimpan bersama laporan."
          ]
        },
        {
          "heading": "Bukti yang bisa diperiksa sebelum mendaftar",
          "paragraphs": [
            "Halaman <a href=\"https://magang.web.id/program/dkv/\">program PKL DKV</a> mencantumkan tugas foto, video, mockup, dan katalog. Alat studionya juga disebutkan di sana.",
            "Kuota dan periode bisa berubah. Tunggu konfirmasi admin sebelum mengurus surat atau tempat tinggal."
          ]
        }
      ],
      "tip": "Tulis peranmu dengan jujur. Contohnya, “Saya mengatur reflektor dan mengedit warna”, bukan “Saya mengerjakan seluruh katalog”.",
      "schemaDescription": "Konfirmasikan izin berbagi foto, peran, nama klien, dan format berkas portofolio."
    }
  ],
  "faqId": "faq-pkl-fotografi-produk",
  "faqHeading": "FAQ PKL fotografi produk",
  "faqIntro": "Pertanyaan yang sering muncul dari siswa DKV dan Multimedia sebelum memilih PKL di studio foto.",
  "faqs": [
    [
      "Apakah harus punya kamera sendiri untuk PKL fotografi produk?",
      "Program DKV mencantumkan kamera dan studio lighting sebagai alat kerja. Jadi, jangan membeli kamera dulu sebelum bertanya kepada admin. Jika sudah punya, tanyakan apakah perangkat pribadi boleh dipakai. Laptop juga sebaiknya dikonfirmasi lebih dulu. Admin dapat menjelaskan alat yang tersedia pada periode PKL kamu."
    ],
    [
      "Apakah pemula boleh ikut PKL fotografi studio?",
      "Boleh. Peserta DKV tidak harus sudah mahir. Mentor membimbing dari dasar, termasuk komposisi foto produk dan editing sederhana. Kamu tetap perlu mau belajar dan menerima revisi. Siapkan tiga sampai lima karya sebagai bahan perkenalan. Foto tugas sekolah atau proyek pribadi sudah cukup untuk memulai."
    ],
    [
      "Apa beda foto katalog dan foto media sosial?",
      "Foto katalog menampilkan produk dengan latar bersih dan bentuk yang jelas. Rasio yang umum dipakai adalah 16:9 atau 4:3. Foto media sosial lebih bebas memakai properti dan suasana. Untuk feed, contoh brief kami memakai rasio 4:5. Tentukan kebutuhan itu sebelum memotret agar produk tidak terpotong."
    ],
    [
      "Berapa lama PKL fotografi produk berlangsung?",
      "Durasinya mengikuti ketentuan sekolah dan kesepakatan dengan perusahaan. Dua minggu pertama berisi pengenalan studio, software, dan alur produksi. Minggu ketiga sampai kelima berisi praktik konten. Tahap akhir dipakai untuk menyusun portofolio dan evaluasi. Tulis tanggal mulai dan selesai saat mendaftar agar jadwalnya bisa dicocokkan."
    ],
    [
      "Apakah PKL fotografi produk di magang.web.id berbayar?",
      "Pendaftaran program ini gratis. Kamu tetap menyiapkan biaya pribadi, misalnya transportasi, makan, dan tempat tinggal. Kegiatan umumnya berlangsung Senin sampai Jumat, pukul 08.00–16.00 WIB. Peserta yang menyelesaikan periode dengan baik menerima penilaian dan sertifikat. Format penilaiannya mengikuti kebutuhan dari sekolah kamu."
    ]
  ],
  "closingSection": {
    "id": "langkah-berikutnya",
    "heading": "Langkah berikutnya sebelum memilih PKL foto produk",
    "paragraphs": [
      "Pilih PKL foto produk setelah membaca program, menyiapkan karya, mencatat pertanyaan tentang brief dan portofolio, lalu meminta konfirmasi periode kepada admin magang.web.id.",
      "Mulailah dari <a href=\"https://magang.web.id/program/dkv/\">halaman program DKV</a>. Cocokkan tugasnya dengan tujuan belajar dari sekolah.",
      "Jika sudah cocok, <a href=\"https://magang.web.id/daftar/\">isi formulir pendaftaran</a>. Tulis sekolah, jurusan, periode, dan minatmu pada foto produk.",
      "Masih ragu soal alat atau portofolio? <a href=\"https://wa.me/6283153086173\" target=\"_blank\" rel=\"noopener\">Tanyakan PKL foto produk lewat WhatsApp</a>."
    ],
    "schemaDescription": "Baca program, siapkan karya, catat pertanyaan, lalu minta konfirmasi periode."
  },
  "related": [
    [
      "Program PKL DKV di Malang",
      "/program/dkv/"
    ],
    [
      "Simulasi proyek foto produk dan mockup",
      "/portofolio/identitas-visual-acara/"
    ],
    [
      "Galeri aktivitas magang",
      "/aktivitas-magang/"
    ]
  ],
  "aboutName": "Tempat PKL fotografi produk",
  "itemList": {
    "name": "Hal yang diperiksa sebelum memilih PKL fotografi produk",
    "items": [
      "Brief foto produk",
      "Lighting dan komposisi",
      "Kesesuaian warna produk",
      "Seleksi dan editing",
      "Izin portofolio foto"
    ]
  },
  "citations": [
    "https://magang.web.id/program/dkv/",
    "https://www.adobe.com/creativecloud/photography/discover/product-photography"
  ],
  "relatedLinks": [
    "https://magang.web.id/program/dkv/",
    "https://magang.web.id/portofolio/",
    "https://magang.web.id/aktivitas-magang/"
  ]
},
{
  "slug": "tempat-kerja-praktik-informatika",
  "category": "Kerja Praktik Mahasiswa",
  "title": "Tempat Kerja Praktik Informatika lewat Proyek Sistem Web",
  "metaTitle": "Tempat Kerja Praktik Informatika lewat Proyek Sistem Web",
  "description": "Tempat kerja praktik Informatika di Malang dengan proyek website, SEO teknis, dan otomasi data. Cek contoh proyek serta laporannya, lalu daftar.",
  "thumbnail": "/blog/tempat-kerja-praktik-informatika.webp",
  "thumbnailAlt": "Dua mahasiswa di tempat kerja praktik Informatika melihat rancangan formulir web bersama pembimbing di depan dua monitor",
  "publishedAt": "26 Desember 2026",
  "datePublished": "2026-12-26T08:06:00+07:00",
  "dateModified": "2026-12-26T08:06:00+07:00",
  "readTime": "7 menit baca",
  "lead": "Tempat kerja praktik Informatika di magang.web.id berada di Malang. Mahasiswa mengerjakan fitur website, SEO teknis, data pencarian, dan otomasi katalog perusahaan.",
  "summaryBullets": [
    "Tugas utama: fitur website, SEO teknis, analisis data, dan otomasi sederhana.",
    "Contoh proyek: landing page katalog, form order, dan dashboard data pencarian.",
    "Tools: TypeScript atau JavaScript, Astro, Next.js, PHP, Python, dan Git.",
    "Hasil: dokumentasi teknis dan metrik sebelum serta sesudah perbaikan.",
    "Cocok untuk mahasiswa Teknik Informatika dan Sistem Informasi."
  ],
  "sections": [
    {
      "id": "tugas-kerja-praktik-informatika",
      "heading": "Apa saja tugas mahasiswa di tempat kerja praktik Informatika?",
      "paragraphs": [
        "Tugas kerja praktik Informatika di magang.web.id meliputi menyempurnakan fitur website, memperbaiki SEO teknis, membaca data pencarian, membuat otomasi katalog, dan menulis dokumentasi untuk tim internal.",
        "Mahasiswa masuk Divisi Digital Marketing pada sisi web dan data. Rinciannya ada di <a href=\"https://magang.web.id/program/informatika/\">program magang Informatika</a>.",
        "Kerja praktik sering disingkat KP. Sebagian kampus menyebutnya magang atau praktik kerja lapangan."
      ],
      "table": {
        "headers": [
          "Tugas",
          "Yang kamu kerjakan",
          "Bukti untuk laporan"
        ],
        "rows": [
          [
            "Fitur website",
            "Menambah atau merapikan bagian halaman",
            "Catatan perubahan kode"
          ],
          [
            "SEO teknis",
            "Memeriksa sitemap, canonical, dan schema",
            "Daftar temuan dan perbaikan"
          ],
          [
            "Analisis data",
            "Membaca Search Console dan Analytics",
            "Tabel prioritas halaman"
          ],
          [
            "Otomasi",
            "Membuat skrip untuk data katalog",
            "Skrip dan cara pakainya"
          ],
          [
            "Dokumentasi",
            "Menulis panduan teknis untuk tim",
            "Dokumen serah terima"
          ]
        ]
      },
      "subSections": [
        {
          "heading": "Fitur website, SEO teknis, data, dan otomasi",
          "paragraphs": [
            "Fitur website bisa berupa formulir, daftar produk, atau tombol permintaan harga. Kamu mulai dari kebutuhan pengguna, bukan dari kode.",
            "SEO teknis membantu mesin pencari membaca halaman. Contohnya adalah data terstruktur JSON-LD, yaitu label isi halaman untuk mesin.",
            "Pekerjaan data dimulai dari ekspor kueri pencarian. Setelah itu, kamu membersihkan baris ganda dan mencari halaman yang perlu diperbaiki.",
            "Otomasi memangkas pekerjaan berulang. Misalnya, skrip Python merapikan daftar produk yang tadinya disusun satu per satu."
          ]
        }
      ],
      "schemaDescription": "Tugas kerja praktik Informatika meliputi fitur website, SEO teknis, analisis data, otomasi katalog, dan dokumentasi."
    },
    {
      "id": "contoh-proyek-informatika",
      "heading": "Contoh proyek kerja praktik Informatika di perusahaan",
      "paragraphs": [
        "Contoh proyek kerja praktik Informatika adalah landing page katalog dengan form order, dashboard data pencarian, audit SEO teknis, serta kalkulator estimasi paket souvenir berbasis web.",
        "Pilih satu proyek utama yang selesai dalam periode kampus. Ruang lingkup kecil lebih mudah diuji dan dijelaskan saat sidang."
      ],
      "items": [
        "<strong>Landing page dan form order:</strong> membuat katalog seminar kit yang nyaman dibuka di ponsel. Lihat <a href=\"https://magang.web.id/portofolio/prototipe-form-pendaftaran/\">contoh briefnya</a>.",
        "<strong>Dashboard data pencarian:</strong> merangkum halaman yang sering tampil tetapi jarang diklik. Lihat <a href=\"https://magang.web.id/portofolio/dashboard-data-peminjaman/\">contoh dashboard analitik</a>.",
        "<strong>Audit SEO teknis:</strong> memeriksa canonical, data terstruktur, dan kecepatan halaman.",
        "<strong>Kalkulator paket:</strong> menghitung estimasi souvenir berdasarkan jumlah dan pilihan barang."
      ],
      "image": {
        "src": "/galeri/pkl-jurusan-dkv-desain-grafis-malang.webp",
        "alt": "Mahasiswa magang Informatika dan DKV mengerjakan proyek web serta desain visual di Malang",
        "width": 1254,
        "height": 1254
      },
      "subSections": [
        {
          "heading": "Ruang lingkup mahasiswa dan review pembimbing",
          "paragraphs": [
            "Batas kerja perlu ditulis sebelum kamu menyentuh kode. Cara ini mencegah proyek melebar di tengah periode.",
            "<strong>Mahasiswa:</strong> menganalisis kebutuhan, membuat rancangan, menulis kode, menguji, dan mendokumentasikan hasil.",
            "<strong>Pembimbing perusahaan:</strong> menetapkan prioritas, memberi akses, memeriksa hasil, dan menyetujui perubahan yang tayang.",
            "<strong>Dosen pembimbing:</strong> memastikan topik, metode, dan laporan sesuai pedoman program studi."
          ]
        },
        {
          "heading": "Contoh skenario uji form order",
          "paragraphs": [
            "Kosongkan kolom jumlah order, lalu kirim formulir. Hasil yang diharapkan adalah pesan bahwa kolom itu wajib diisi.",
            "Buka halaman pada lebar layar 375 piksel. Daftar produk harus tetap rapi tanpa geser ke samping."
          ]
        }
      ],
      "schemaDescription": "Contoh proyek meliputi landing page katalog, dashboard data pencarian, audit SEO teknis, dan kalkulator paket."
    },
    {
      "id": "tools-kerja-praktik",
      "heading": "Tools apa saja yang dipakai saat kerja praktik Informatika?",
      "paragraphs": [
        "Tools kerja praktik Informatika di magang.web.id mencakup TypeScript atau JavaScript, Astro, Next.js, PHP, Python, Git, Google Search Console, Google Analytics, dan asisten kode AI.",
        "Kamu tidak perlu menguasai semuanya. Tools akan mengikuti proyek yang disepakati bersama pembimbing."
      ],
      "table": {
        "headers": [
          "Tools",
          "Dipakai untuk"
        ],
        "rows": [
          [
            "TypeScript atau JavaScript",
            "Interaksi halaman dan logika form"
          ],
          [
            "Astro, Next.js, atau PHP",
            "Membangun halaman website"
          ],
          [
            "Python atau spreadsheet",
            "Merapikan dan mengolah data"
          ],
          [
            "Search Console dan Analytics",
            "Membaca performa halaman"
          ],
          [
            "Git",
            "Menyimpan riwayat perubahan kode"
          ]
        ]
      },
      "subSections": [
        {
          "heading": "Bahan belajar sebelum mulai",
          "paragraphs": [
            "Ulangi dasar HTML, CSS, dan JavaScript lebih dulu. <a href=\"https://developer.mozilla.org/en-US/docs/Learn_web_development\" target=\"_blank\" rel=\"noopener\">MDN Learn web development</a> menyediakan modul berurutan, termasuk formulir web dan pengujian.",
            "Asisten AI boleh membantu menulis kode. Namun, kamu tetap harus bisa menjelaskan setiap baris yang dipakai."
          ]
        }
      ],
      "schemaDescription": "Tools meliputi TypeScript atau JavaScript, Astro, Next.js, PHP, Python, Git, Search Console, dan Analytics."
    },
    {
      "id": "laporan-kerja-praktik",
      "heading": "Bagaimana mengubah proyek menjadi laporan kerja praktik?",
      "paragraphs": [
        "Proyek menjadi laporan kerja praktik dengan menulis masalah awal, kebutuhan pengguna, rancangan, proses pembuatan, hasil pengujian, perbandingan sebelum dan sesudah, serta batasan yang tersisa.",
        "Simpan bukti sejak minggu pertama. Kondisi awal sulit direkam lagi setelah halaman diperbaiki."
      ],
      "orderedItems": [
        "Rekam kondisi awal melalui tangkapan layar atau angka yang diizinkan.",
        "Tulis kebutuhan pengguna dan batas proyek.",
        "Buat rancangan alur, tampilan, atau struktur data.",
        "Jelaskan bagian kode yang kamu kerjakan sendiri.",
        "Susun tabel uji berisi langkah, harapan, dan hasil.",
        "Tutup dengan kendala, batasan, dan saran lanjutan."
      ],
      "subSections": [
        {
          "heading": "Contoh judul laporan kerja praktik Informatika",
          "paragraphs": ["Judul perlu menyebut sistem, teknologi, dan objeknya. Contohnya, “Pengembangan Landing Page Katalog Souvenir Berbasis Astro”.", "Untuk topik data, coba “Perancangan Dashboard Data Pencarian untuk Prioritas Perbaikan Halaman”.", "Pilihan lain adalah “Otomasi Pengolahan Data Produk Menggunakan Python”. Sesuaikan judul dengan pekerjaan yang benar-benar kamu lakukan."]
        },
        {
          "heading": "Data yang tidak boleh masuk laporan",
          "paragraphs": [
            "Jangan mencantumkan kata sandi, kunci API, data pelanggan, atau harga internal. Gunakan data simulasi dan samarkan bagian sensitif.",
            "Mintalah izin sebelum melampirkan kode atau grafik performa. Simpan persetujuannya bersama berkas laporan."
          ]
        }
      ],
      "schemaDescription": "Laporan disusun dari masalah awal, kebutuhan, rancangan, proses, pengujian, hasil, dan batasan."
    },
    {
      "id": "persiapan-kerja-praktik",
      "heading": "Apa yang perlu disiapkan sebelum mengajukan kerja praktik?",
      "paragraphs": [
        "Sebelum mengajukan kerja praktik, siapkan CV ringkas, satu atau dua proyek kuliah, target SKS, tenggat laporan kampus, periode kegiatan, dan gambaran topik yang diminati.",
        "Proyek kuliah tidak harus besar. Pembimbing perlu melihat cara kamu memecahkan masalah dan menjelaskan alurnya."
      ],
      "items": [
        "Rapikan repositori dan tulis cara menjalankan proyek.",
        "Siapkan penjelasan dua menit tentang peranmu dalam tim.",
        "Tanyakan format proposal dan surat pengantar kepada prodi.",
        "Catat jadwal kuliah atau ujian yang masih berjalan."
      ],
      "subSections": [
        {
          "heading": "Pilih divisi dari hasil yang ingin dibawa pulang",
          "paragraphs": [
            "Pilih jalur web bila targetmu berupa fitur atau halaman. Pilih jalur data bila laporanmu membahas analisis dan dashboard.",
            "Masih membandingkan bidang? Baca halaman <a href=\"https://magang.web.id/tempat-magang-malang/\">tempat magang di Malang</a> sebelum menulis proposal."
          ]
        }
      ],
      "tip": "Tulis satu kalimat masalah sebelum memilih teknologi. Contohnya, calon pembeli kesulitan membandingkan paket melalui ponsel.",
      "schemaDescription": "Persiapan mencakup CV, proyek kuliah, target SKS, tenggat laporan, periode, dan topik."
    }
  ],
  "faqId": "faq-kerja-praktik-informatika",
  "faqHeading": "FAQ kerja praktik Informatika",
  "faqIntro": "Pertanyaan yang sering muncul dari mahasiswa Informatika dan Sistem Informasi sebelum mengajukan KP.",
  "faqs": [
    [
      "Apakah mahasiswa Sistem Informasi bisa ikut kerja praktik di sini?",
      "Bisa. Program Informatika terbuka untuk mahasiswa Teknik Informatika, Sistem Informasi, dan bidang komputasi terkait. Mahasiswa Sistem Informasi dapat memilih topik analisis kebutuhan, dashboard, atau otomasi data. Bawa pedoman prodi saat berdiskusi. Pembimbing akan membantu mencocokkan topik dengan pekerjaan yang tersedia di perusahaan."
    ],
    [
      "Apakah proyek kerja praktiknya nyata atau hanya simulasi?",
      "Proyeknya nyata. Mahasiswa ikut mengoptimasi website milik perusahaan yang sudah berjalan. Beberapa angka di halaman portofolio memang berupa contoh simulasi. Angka itu dipakai untuk menjelaskan bentuk hasil kerja. Gunakan data dari proyekmu sendiri saat menulis laporan. Pastikan pembimbing mengizinkan data tersebut ditampilkan."
    ],
    [
      "Apakah harus sudah menguasai Astro atau Next.js?",
      "Tidak harus. Dasar HTML, CSS, dan JavaScript sudah cukup untuk memulai. Fase awal berisi pengenalan arsitektur website dan SEO teknis. Kamu lalu belajar tools yang sesuai dengan proyek. Sampaikan kemampuanmu dengan jujur saat mendaftar. Informasi itu membantu pembimbing menentukan tugas pertama yang masuk akal."
    ],
    [
      "Berapa lama kerja praktik Informatika berlangsung?",
      "Durasinya mengikuti ketentuan kampus dan kesepakatan dengan perusahaan. Alur program dibagi menjadi empat fase. Fase laporan dimulai sekitar minggu kedelapan dan dapat disesuaikan. Tuliskan tanggal mulai, tanggal selesai, dan target jam dalam formulir. Tunggu konfirmasi tertulis sebelum mengurus tempat tinggal atau perjalanan ke Malang."
    ],
    [
      "Apakah kerja praktik di magang.web.id dipungut biaya?",
      "Tidak ada biaya pendaftaran untuk program ini. Kamu tetap menyiapkan biaya pribadi seperti transportasi, makan, dan tempat tinggal. Kegiatan umumnya berjalan Senin sampai Jumat, pukul 08.00–16.00 WIB. Kegiatan dilakukan langsung di Malang. Peserta yang menyelesaikan periode dengan baik menerima penilaian dan sertifikat."
    ]
  ],
  "closingSection": {
    "id": "cara-mengajukan-kp",
    "heading": "Cara mengajukan kerja praktik Informatika di Malang",
    "paragraphs": [
      "Ajukan kerja praktik Informatika di Malang dengan mempelajari program, menyiapkan topik, mengisi formulir, lalu menunggu konfirmasi periode serta pembimbing dari admin magang.web.id.",
      "Baca dulu <a href=\"https://magang.web.id/program/informatika/\">detail program Informatika</a>. Cocokkan fase kegiatannya dengan proposal dan tenggat laporan kampus.",
      "Sesudah itu, <a href=\"https://magang.web.id/daftar/\">isi formulir pendaftaran</a>. Cantumkan kampus, prodi, periode, dan topik yang kamu minati.",
      "Ingin membahas topik lebih dulu? <a href=\"https://wa.me/6283153086173\" target=\"_blank\" rel=\"noopener\">Diskusikan rencana kerja praktik lewat WhatsApp</a>."
    ],
    "schemaDescription": "Pelajari program, siapkan topik, isi formulir, lalu tunggu konfirmasi periode dan pembimbing."
  },
  "related": [
    [
      "Program magang Informatika di Malang",
      "/program/informatika/"
    ],
    [
      "Contoh proyek landing page dan form order",
      "/portofolio/prototipe-form-pendaftaran/"
    ],
    [
      "Tempat magang di Malang",
      "/tempat-magang-malang/"
    ]
  ],
  "aboutName": "Tempat kerja praktik Informatika",
  "itemList": {
    "name": "Tugas kerja praktik Informatika di perusahaan",
    "items": [
      "Menyempurnakan fitur website",
      "Memperbaiki SEO teknis",
      "Menganalisis data pencarian",
      "Membuat otomasi data katalog",
      "Menulis dokumentasi teknis"
    ]
  },
  "citations": [
    "https://magang.web.id/program/informatika/",
    "https://developer.mozilla.org/en-US/docs/Learn_web_development"
  ],
  "relatedLinks": [
    "https://magang.web.id/program/informatika/",
    "https://magang.web.id/portofolio/prototipe-form-pendaftaran/",
    "https://magang.web.id/tempat-magang-malang/"
  ]
},
{
  "slug": "tugas-pkl-jurusan-mplb",
  "category": "PKL SMK",
  "title": "Tugas PKL Jurusan MPLB dan Persiapan Penempatan Operasional",
  "metaTitle": "Tugas PKL Jurusan MPLB dan Persiapan Penempatan Operasional",
  "description": "Tugas PKL jurusan MPLB meliputi rekap pesanan, arsip dokumen, cek QC, dan pengemasan. Lihat contoh kerja serta laporannya, lalu daftar sekarang.",
  "thumbnail": "/blog/tugas-pkl-jurusan-mplb.webp",
  "thumbnailAlt": "Siswi mengerjakan tugas PKL jurusan MPLB dengan memeriksa kotak kemasan bersama pembimbing yang memegang tabel rekap",
  "publishedAt": "25 Desember 2026",
  "datePublished": "2026-12-25T09:15:00+07:00",
  "dateModified": "2026-12-25T09:15:00+07:00",
  "readTime": "7 menit baca",
  "lead": "Tugas PKL jurusan MPLB di perusahaan meliputi rekap pesanan, arsip dokumen, pengecekan QC, dan pengemasan. Hasilnya menjadi bukti kerja untuk laporan PKL.",
  "summaryBullets": [
    "Tugas utama: rekap pesanan, arsip dokumen, cek QC, dan bantu pengemasan.",
    "Tools: Excel atau Google Sheets, Word atau Docs, Google Drive, dan checklist QC.",
    "Hasil: template rekap order, struktur arsip, dan laporan operasional.",
    "Modal awal: teliti, rapi mencatat, dan paham dasar spreadsheet.",
    "Cocok untuk siswa MPLB, OTKP, dan Perkantoran."
  ],
  "sections": [
    {
      "id": "tugas-harian-mplb",
      "heading": "Apa saja tugas PKL jurusan MPLB sehari-hari?",
      "paragraphs": [
        "Tugas PKL jurusan MPLB sehari-hari meliputi mencatat pesanan, mengarsipkan surat jalan dan penawaran, memeriksa kelengkapan barang, membantu pengemasan, serta merekap stok bahan bersama tim produksi.",
        "Di <a href=\"https://magang.web.id/program/perkantoran/\">program PKL Perkantoran magang.web.id</a>, siswa masuk Divisi Produksi dan Administrasi Operasional. Barang yang diurus adalah souvenir pesanan kantor.",
        "MPLB adalah singkatan Manajemen Perkantoran dan Layanan Bisnis. Sekolahmu mungkin masih memakai nama OTKP atau Perkantoran."
      ],
      "table": {
        "headers": [
          "Tugas",
          "Yang kamu kerjakan",
          "Bukti untuk laporan"
        ],
        "rows": [
          [
            "Rekap pesanan",
            "Catat jenis barang, jumlah, dan tenggat kirim",
            "Tabel rekap order"
          ],
          [
            "Arsip dokumen",
            "Simpan penawaran, surat jalan, dan bukti terima",
            "Struktur folder arsip"
          ],
          [
            "Cek QC",
            "Cocokkan jumlah dan kondisi barang",
            "Checklist yang terisi"
          ],
          [
            "Pengemasan",
            "Bantu pelabelan dan susunan isi paket",
            "Foto proses yang diizinkan"
          ],
          [
            "Rekap mingguan",
            "Ringkas stok bahan dan status order",
            "Laporan operasional"
          ]
        ]
      },
      "subSections": [
        {
          "heading": "Rekap pesanan, arsip dokumen, cek QC, dan pengemasan",
          "paragraphs": [
            "Rekap pesanan dimulai dari data yang masuk. Kamu menulis spesifikasi, jumlah, dan tanggal kirim ke spreadsheet.",
            "Arsip dokumen berarti menyimpan berkas dengan nama yang seragam. Dengan begitu, orang lain bisa menemukannya tanpa bertanya.",
            "QC adalah singkatan <em>quality control</em> atau pengecekan mutu. Kamu mencocokkan barang dengan daftar sebelum dikemas.",
            "Pengemasan menutup alur kerja. Label yang salah bisa membuat paket terkirim ke alamat keliru."
          ]
        },
        {
          "heading": "Alur kegiatan dalam satu hari",
          "paragraphs": [
            "Hari dimulai dengan briefing pagi. Setelah itu, kamu mengerjakan tugas sesuai status pesanan yang sedang berjalan.",
            "Sore harinya, kamu mengirim laporan harian. Gambaran lengkapnya ada di halaman <a href=\"https://magang.web.id/aktivitas-magang/\">aktivitas magang</a>."
          ]
        }
      ],
      "schemaDescription": "Tugas harian PKL MPLB meliputi rekap pesanan, arsip dokumen, cek QC, pengemasan, dan rekap mingguan."
    },
    {
      "id": "contoh-pekerjaan-mplb",
      "heading": "Contoh pekerjaan PKL MPLB di perusahaan",
      "paragraphs": [
        "Contoh pekerjaan PKL MPLB adalah menyusun tabel pelacakan status pesanan souvenir, mulai dari persiapan bahan, produksi, pengecekan mutu, pengemasan, hingga barang dikirim ke pemesan.",
        "Contohnya bisa dilihat pada <a href=\"https://magang.web.id/portofolio/rekap-arsip-digital/\">proyek rekap order dan QC packaging</a>. Potongan datanya berupa simulasi, bukan data klien."
      ],
      "items": [
        "<strong>Register order:</strong> memberi kode, jenis barang, jumlah, dan status pada setiap pesanan.",
        "<strong>Penamaan arsip:</strong> menyeragamkan nama berkas invoice dan surat jalan bulanan.",
        "<strong>Checklist QC:</strong> memeriksa paket seminar kit sebelum kotaknya ditutup.",
        "<strong>Rekap stok:</strong> mencatat bahan masuk, terpakai, dan tersisa."
      ],
      "subSections": [
        {
          "heading": "Bagian yang dikerjakan siswa dan data yang harus dijaga",
          "paragraphs": [
            "Pembagian kerja perlu jelas sejak hari pertama. Kamu membantu mencatat, sedangkan keputusan penting tetap di tangan pembimbing.",
            "<strong>Siswa:</strong> mengisi rekap, merapikan arsip, mengecek jumlah barang, dan menempel label.",
            "<strong>Pembimbing:</strong> menyetujui harga, isi penawaran, perubahan pesanan, dan jadwal kirim.",
            "<strong>Data yang dijaga:</strong> nama klien, nomor kontak, alamat, harga, dan nilai invoice.",
            "Jangan memotret layar yang berisi data tersebut. Untuk laporan, gantilah dengan nama dan angka contoh."
          ]
        },
        {
          "heading": "Contoh isi satu baris rekap",
          "paragraphs": [
            "Satu baris rekap bisa berisi “ORD-201, Seminar Kit, 150 pcs, QC dan Packaging”. Contoh ini hanya simulasi.",
            "Dari baris itu, tim langsung tahu barang apa yang dikerjakan dan sudah sampai tahap mana."
          ]
        }
      ],
      "schemaDescription": "Contoh pekerjaan PKL MPLB mencakup register order, penamaan arsip, checklist QC, dan rekap stok."
    },
    {
      "id": "tools-pkl-mplb",
      "heading": "Tools apa saja yang dipakai saat PKL MPLB?",
      "paragraphs": [
        "Tools PKL MPLB di magang.web.id meliputi Microsoft Excel atau Google Sheets, Word atau Google Docs, Google Drive, checklist QC produksi, serta sistem resi pengiriman.",
        "Kamu tidak harus mahir semuanya sejak awal. Mulailah dari spreadsheet, karena alat ini paling sering dipakai."
      ],
      "image": {
        "src": "/galeri/pkl-jurusan-perkantoran-administrasi-order.webp",
        "alt": "Siswi PKL jurusan Perkantoran mengelola administrasi order dan invoice di Malang",
        "width": 1086,
        "height": 1448
      },
      "table": {
        "headers": [
          "Tools",
          "Dipakai untuk"
        ],
        "rows": [
          [
            "Excel atau Google Sheets",
            "Rekap order, stok, dan status produksi"
          ],
          [
            "Word atau Google Docs",
            "Menyusun surat dan dokumen penawaran"
          ],
          [
            "Google Drive",
            "Menyimpan arsip digital per bulan"
          ],
          [
            "Checklist QC",
            "Mencatat hasil pengecekan barang"
          ],
          [
            "Sistem resi",
            "Mencatat pengiriman paket"
          ]
        ]
      },
      "subSections": [
        {
          "heading": "Fungsi spreadsheet yang perlu dilatih",
          "paragraphs": [
            "Latih empat hal dulu, yaitu mengurutkan data, memakai filter, menjumlahkan kolom, dan membuat pilihan <em>dropdown</em>.",
            "Google menyediakan <a href=\"https://support.google.com/a/users/answer/9282959\" target=\"_blank\" rel=\"noopener\">panduan belajar Google Sheets</a>. Buka bagian panduan cepat, lalu coba dengan data buatanmu sendiri."
          ]
        }
      ],
      "schemaDescription": "Tools PKL MPLB meliputi Excel atau Google Sheets, Word atau Docs, Google Drive, checklist QC, dan sistem resi."
    },
    {
      "id": "laporan-pkl-mplb",
      "heading": "Bagaimana mengubah tugas harian menjadi laporan PKL MPLB?",
      "paragraphs": [
        "Tugas harian menjadi laporan PKL MPLB dengan memilih satu alur kerja, menjelaskan kondisi awal, menulis langkah, menyertakan bukti, lalu membahas hasil serta kendalanya.",
        "Tulis jurnal pada hari yang sama. Catatan kecil lebih mudah dirangkai daripada mengingat kegiatan sebulan lalu."
      ],
      "orderedItems": [
        "Pilih satu alur, misalnya rekap pesanan atau arsip surat jalan.",
        "Tulis kondisi awal dan masalah yang ditemukan.",
        "Jelaskan langkah kerjamu secara berurutan.",
        "Lampirkan template kosong atau data simulasi.",
        "Bandingkan kondisi sebelum dan sesudah dirapikan.",
        "Tutup dengan kendala, pelajaran, dan saran."
      ],
      "subSections": [
        {
          "heading": "Contoh judul laporan PKL MPLB",
          "paragraphs": [
            "Judul yang baik menyebut pekerjaan dan objeknya. Contohnya, “Pengelolaan Rekap Pesanan Souvenir Menggunakan Google Sheets”.",
            "Pilihan lain adalah “Penataan Arsip Digital Surat Jalan pada Divisi Produksi”.",
            "Untuk tema mutu, coba “Prosedur Pengecekan Barang Sebelum Pengemasan Seminar Kit”."
          ]
        },
        {
          "heading": "Contoh satu catatan jurnal",
          "paragraphs": [
            "“Saya mencocokkan jumlah barang dengan daftar pesanan. Ada dua label tertukar, lalu saya melapor kepada pembimbing.”",
            "“Label diganti sebelum paket ditutup. Besok saya menambahkan kolom pengecekan label.”",
            "Catatan itu hanya contoh. Tulis kegiatan yang benar-benar kamu lakukan."
          ]
        }
      ],
      "schemaDescription": "Laporan PKL MPLB disusun dari satu alur kerja, kondisi awal, langkah, bukti, hasil, dan saran."
    },
    {
      "id": "persiapan-pkl-mplb",
      "heading": "Apa yang perlu disiapkan sebelum PKL MPLB dimulai?",
      "paragraphs": [
        "Sebelum PKL MPLB dimulai, siapkan kemampuan dasar spreadsheet, kebiasaan mencatat dengan teliti, target kompetensi sekolah, format jurnal, dan kesiapan bekerja bersama tim produksi.",
        "Daftar ini membantu kesiapanmu. Ini bukan syarat resmi penerimaan peserta PKL."
      ],
      "items": [
        "Buat tabel berisi sepuluh pesanan contoh, lalu urutkan berdasarkan tanggal.",
        "Latih menulis pesan singkat yang jelas dan sopan.",
        "Rapikan satu folder di laptop dengan nama berkas yang seragam.",
        "Bawa daftar kompetensi dan periode PKL dari sekolah."
      ],
      "subSections": [
        {
          "heading": "Cek kesiapanmu dalam tiga pertanyaan",
          "paragraphs": [
            "Apakah kamu betah memeriksa angka dua kali? Ketelitian lebih penting daripada mengetik cepat.",
            "Apakah kamu berani bertanya saat data kurang jelas? Menebak jumlah pesanan bisa merugikan tim.",
            "Apakah kamu siap berpindah dari meja ke area produksi? Pekerjaan operasional tidak selalu di depan komputer."
          ]
        }
      ],
      "tip": "Buat satu tabel rekap contoh sebelum mulai. Tunjukkan kepada pembimbing agar tugas pertamamu sesuai dengan kemampuan.",
      "schemaDescription": "Persiapan PKL MPLB mencakup latihan spreadsheet, ketelitian mencatat, komunikasi, dan format jurnal."
    }
  ],
  "faqId": "faq-tugas-pkl-jurusan-mplb",
  "faqHeading": "FAQ tugas PKL jurusan MPLB",
  "faqIntro": "Pertanyaan yang sering muncul sebelum siswa MPLB, OTKP, atau Perkantoran memilih tempat PKL.",
  "faqs": [
    [
      "Apakah PKL jurusan MPLB cuma mengetik dan fotokopi?",
      "Tidak. Di magang.web.id, fokusnya adalah mencatat pesanan dan mengarsipkan dokumen. Kamu juga membantu pengecekan mutu serta merekap kegiatan operasional. Data tersebut dipakai dalam pekerjaan perusahaan sehari-hari. Karena itu, ketelitian sangat penting. Pembimbing akan memeriksa hasilmu sebelum dipakai oleh divisi lain."
    ],
    [
      "Apakah siswa OTKP bisa mengikuti program yang sama?",
      "Bisa. OTKP adalah nama jurusan yang dipakai sebelum MPLB di banyak sekolah. Materi kerjanya masih berdekatan, seperti surat, arsip, dan administrasi. Tulis nama jurusan sesuai surat dari sekolah. Sertakan juga daftar kompetensi yang harus dicapai. Admin akan membantu mencocokkannya dengan divisi yang tersedia."
    ],
    [
      "Apakah harus jago Excel sebelum PKL MPLB?",
      "Tidak harus jago. Kamu cukup mengenal cara mengisi tabel, mengurutkan data, dan memakai filter. Fase awal program berisi pengenalan alur pesanan serta format pencatatan. Setelah itu, kamu mulai merekap data dengan bimbingan. Latihan kecil sebelum masuk akan membuat hari pertamamu lebih ringan."
    ],
    [
      "Apakah data pesanan boleh dimasukkan ke laporan PKL?",
      "Data asli tidak boleh dimasukkan tanpa izin. Nama klien, alamat, harga, dan nomor kontak termasuk informasi perusahaan. Gunakan template kosong atau data simulasi sebagai gantinya. Tanyakan kepada pembimbing sebelum mengambil foto atau tangkapan layar. Cara ini tetap menunjukkan proses kerjamu dengan jelas kepada guru."
    ],
    [
      "Apakah PKL MPLB di magang.web.id dipungut biaya?",
      "Program ini tidak memungut biaya pendaftaran. Siapkan sendiri biaya pribadi, seperti transportasi, makan, dan tempat tinggal. Kegiatan umumnya berlangsung Senin sampai Jumat, pukul 08.00–16.00 WIB. Tanyakan periode yang masih tersedia sebelum sekolah menerbitkan surat pengantar. Bicarakan juga rencananya dengan orang tua."
    ]
  ],
  "closingSection": {
    "id": "daftar-pkl-mplb",
    "heading": "Cara daftar PKL jurusan MPLB di Malang",
    "paragraphs": [
      "Daftar PKL jurusan MPLB di Malang dengan mempelajari halaman program, mencocokkan kompetensi sekolah, mengisi formulir pendaftaran, lalu menunggu konfirmasi penempatan dari admin magang.web.id.",
      "Mulailah dari <a href=\"https://magang.web.id/program/perkantoran/\">program PKL MPLB di Malang</a>. Bandingkan juga dengan <a href=\"https://magang.web.id/program/\">program jurusan lain</a>.",
      "Kalau sudah cocok, <a href=\"https://magang.web.id/daftar/\">isi formulir pendaftaran PKL</a>. Tulis asal sekolah, jumlah siswa, dan periode PKL.",
      "Masih ragu soal penempatan? <a href=\"https://wa.me/6283153086173\" target=\"_blank\" rel=\"noopener\">Tanya admin tentang PKL MPLB lewat WhatsApp</a>."
    ],
    "schemaDescription": "Pelajari program Perkantoran, cocokkan kompetensi sekolah, isi formulir, lalu tunggu konfirmasi penempatan."
  },
  "related": [
    [
      "Program PKL Perkantoran di Malang",
      "/program/perkantoran/"
    ],
    [
      "Contoh proyek rekap order",
      "/portofolio/rekap-arsip-digital/"
    ],
    [
      "Formulir pendaftaran PKL",
      "/daftar/"
    ]
  ],
  "aboutName": "Tugas PKL jurusan MPLB",
  "itemList": {
    "name": "Tugas PKL jurusan MPLB di perusahaan",
    "items": [
      "Merekap data pesanan",
      "Mengarsipkan dokumen",
      "Memeriksa mutu barang",
      "Membantu pengemasan dan pelabelan",
      "Menyusun rekap mingguan"
    ]
  },
  "citations": [
    "https://magang.web.id/program/perkantoran/",
    "https://support.google.com/a/users/answer/9282959"
  ],
  "relatedLinks": [
    "https://magang.web.id/program/perkantoran/",
    "https://magang.web.id/program/",
    "https://magang.web.id/daftar/"
  ]
},
{
  "slug": "tugas-pkl-jurusan-bdp",
  "category": "PKL SMK",
  "title": "Tugas PKL Jurusan BDP dan Persiapan Penempatan Pemasaran",
  "metaTitle": "Tugas PKL Jurusan BDP dan Persiapan Penempatan Pemasaran",
  "description": "Tugas PKL jurusan BDP meliputi riset kata kunci, menulis artikel, dan menyusun kalender konten. Lihat contoh proyek dan laporannya, lalu daftar.",
  "thumbnail": "/blog/tugas-pkl-jurusan-bdp.webp",
  "thumbnailAlt": "Siswi mengerjakan tugas PKL jurusan BDP dengan memilih foto produk dan kalender konten bersama pembimbing",
  "publishedAt": "25 Desember 2026",
  "datePublished": "2026-12-25T08:15:00+07:00",
  "dateModified": "2026-12-25T08:15:00+07:00",
  "readTime": "7 menit baca",
  "lead": "Tugas PKL jurusan BDP di perusahaan meliputi riset kata kunci, penulisan artikel, deskripsi katalog, dan kalender konten. Hasilnya menjadi bahan laporan PKL.",
  "summaryBullets": [
    "Tugas utama: riset kata kunci, tulis artikel, isi katalog, dan susun kalender konten.",
    "Tools: Google Trends, Keyword Planner, Search Console, WordPress, dan Google Sheets.",
    "Hasil: artikel, kalender konten, naskah promosi, dan laporan evaluasi.",
    "Modal awal: satu contoh tulisan promosi dan kemauan melakukan riset.",
    "Tidak perlu pengalaman jualan atau live sebelum mendaftar."
  ],
  "sections": [
    {
      "id": "tugas-harian-bdp",
      "heading": "Apa saja tugas PKL jurusan BDP sehari-hari?",
      "paragraphs": [
        "Tugas PKL jurusan BDP sehari-hari meliputi mencari kata kunci, menulis artikel dan deskripsi produk, menyusun kalender konten, serta membaca hasil promosi bersama pembimbing.",
        "Di <a href=\"https://magang.web.id/program/bdp/\">program PKL BDP magang.web.id</a>, siswa masuk Divisi Digital Marketing. Produk yang dipromosikan adalah souvenir dan seminar kit.",
        "BDP adalah singkatan Bisnis Daring dan Pemasaran. Sekolahmu mungkin memakai nama Pemasaran atau Bisnis Digital."
      ],
      "table": {
        "headers": [
          "Tugas",
          "Yang kamu kerjakan",
          "Bukti untuk laporan"
        ],
        "rows": [
          [
            "Riset pasar",
            "Kumpulkan kata kunci dan pertanyaan pembeli",
            "Tabel kata kunci"
          ],
          [
            "Artikel dan katalog",
            "Tulis draf, lalu perbaiki sesuai masukan",
            "Draf dan versi akhir"
          ],
          [
            "Kalender konten",
            "Atur topik, format, dan tanggal unggah",
            "Kalender mingguan"
          ],
          [
            "Evaluasi promosi",
            "Catat klik, interaksi, dan pertanyaan masuk",
            "Rekap hasil"
          ]
        ]
      },
      "subSections": [
        {
          "heading": "Riset kata kunci, artikel, katalog, dan kalender konten",
          "paragraphs": [
            "Kata kunci adalah kata yang diketik orang di mesin pencari. Contohnya, “souvenir seminar” atau “seminar kit kantor”.",
            "Dari daftar itu, kamu memilih satu topik artikel. Isinya harus menjawab pertanyaan calon pembeli.",
            "Deskripsi katalog lebih singkat. Kamu menulis bahan, ukuran, kegunaan, dan pilihan logo sesuai data produk.",
            "Kalender konten mengatur kapan materi terbit. Kamu menyusunnya bersama tim DKV yang menyiapkan foto dan video.",
            "Urutan ini hanya gambaran. Tugas harianmu mengikuti kebutuhan divisi dan arahan pembimbing."
          ]
        },
        {
          "heading": "Alur kegiatan dalam satu hari",
          "paragraphs": [
            "Hari dimulai dengan briefing pagi. Setelah itu, kamu mengerjakan proyek dan menerima masukan revisi.",
            "Sebelum pulang, kamu mengirim laporan harian. Alur lengkapnya ada di halaman <a href=\"https://magang.web.id/aktivitas-magang/\">aktivitas magang</a>."
          ]
        }
      ],
      "schemaDescription": "Tugas harian PKL BDP meliputi riset kata kunci, artikel, katalog, kalender konten, dan evaluasi promosi."
    },
    {
      "id": "contoh-proyek-bdp",
      "heading": "Contoh proyek PKL BDP di perusahaan",
      "paragraphs": [
        "Contoh proyek PKL BDP adalah menyusun rencana konten satu bulan untuk katalog souvenir, mulai dari riset pembeli, pemilihan topik, hingga naskah ajakan konsultasi.",
        "Contohnya bisa dilihat pada <a href=\"https://magang.web.id/portofolio/kalender-konten-katalog/\">proyek strategi konten dan katalog souvenir</a>. Di sana ada brief, proses, dan potongan kalender konten."
      ],
      "items": [
        "<strong>Riset kata kunci:</strong> mencari 20 atau lebih kata kunci untuk kategori merchandise kantor.",
        "<strong>Artikel panduan:</strong> menulis cara memilih souvenir untuk acara.",
        "<strong>Skrip penawaran:</strong> menyusun kalimat promosi sesuai anggaran calon klien.",
        "<strong>Rencana iklan:</strong> merancang kampanye media sosial untuk satu kategori produk."
      ],
      "subSections": [
        {
          "heading": "Bagian yang dikerjakan siswa dan bagian yang disetujui pembimbing",
          "paragraphs": [
            "Pembagian kerja perlu jelas sejak awal. Kamu bebas mencoba ide, tetapi materi publik tetap diperiksa.",
            "<strong>Siswa:</strong> mengumpulkan data, menulis draf, menyusun kalender, dan mencatat hasil.",
            "<strong>Pembimbing:</strong> menyetujui harga, klaim produk, anggaran iklan, dan jadwal terbit.",
            "<strong>Bersama:</strong> membahas revisi serta memilih ide yang layak dilanjutkan."
          ]
        },
        {
          "heading": "Pembagian tugas sesuai kesiapan",
          "paragraphs": [
            "<strong>Baru belajar:</strong> mulai dari mengumpulkan kata kunci dan merapikan data produk.",
            "<strong>Sudah bisa menulis:</strong> lanjut ke deskripsi katalog dan artikel pendek.",
            "<strong>Sudah paham konten:</strong> coba menyusun kalender dan rencana kampanye.",
            "Sampaikan posisimu dengan jujur. Pembimbing akan lebih mudah memilih tugas pertama."
          ]
        }
      ],
      "schemaDescription": "Proyek PKL BDP mencakup riset kata kunci, artikel panduan, skrip penawaran, dan rencana kampanye."
    },
    {
      "id": "tools-pkl-bdp",
      "heading": "Tools apa saja yang dipakai saat PKL BDP?",
      "paragraphs": [
        "Tools PKL BDP di magang.web.id meliputi Google Trends, Keyword Planner, Search Console, WordPress, Google Sheets, WhatsApp Business, serta pengenalan dasar iklan Meta dan TikTok.",
        "Kamu tidak harus menguasai semuanya sebelum masuk. Kenali dulu fungsi setiap alat."
      ],
      "image": {
        "src": "/galeri/kursus-seo-riset-kata-kunci-pkl-bdp.webp",
        "alt": "Kelas riset kata kunci untuk peserta PKL BDP dengan pemateri di depan layar presentasi",
        "width": 1600,
        "height": 914
      },
      "table": {
        "headers": [
          "Tools",
          "Dipakai untuk"
        ],
        "rows": [
          [
            "Google Trends",
            "Membandingkan minat pencarian antartopik"
          ],
          [
            "Keyword Planner",
            "Mencari ide kata kunci"
          ],
          [
            "Search Console",
            "Melihat klik dan tayangan dari pencarian Google"
          ],
          [
            "WordPress",
            "Menulis dan merapikan artikel"
          ],
          [
            "Google Sheets",
            "Menyimpan riset dan kalender konten"
          ],
          [
            "WhatsApp Business",
            "Mengenal katalog dan pesan calon pelanggan"
          ]
        ]
      },
      "subSections": [
        {
          "heading": "Mengenal SEO untuk siswa BDP",
          "paragraphs": [
            "SEO adalah cara membuat halaman lebih mudah ditemukan dan dipahami di mesin pencari. Fokusnya tetap membantu pembaca.",
            "Kamu bisa membaca <a href=\"https://developers.google.com/search/docs/fundamentals/seo-starter-guide\" target=\"_blank\" rel=\"noopener\">panduan awal SEO dari Google</a>. Catat tiga istilah baru, lalu bahas bersama pembimbing."
          ]
        }
      ],
      "schemaDescription": "Tools PKL BDP meliputi Google Trends, Keyword Planner, Search Console, WordPress, Sheets, dan WhatsApp Business."
    },
    {
      "id": "laporan-pkl-bdp",
      "heading": "Bagaimana mengubah tugas harian menjadi laporan PKL BDP?",
      "paragraphs": [
        "Tugas harian menjadi laporan PKL BDP dengan memilih satu proyek, menjelaskan tujuan, menulis langkah kerja, menyertakan bukti, lalu membahas hasil dan kendalanya.",
        "Tulis jurnal pada hari yang sama. Simpan juga versi awal supaya proses revisimu terlihat."
      ],
      "orderedItems": [
        "Tulis tujuan promosi dan calon pembelinya.",
        "Catat sumber data serta tanggal riset.",
        "Simpan draf awal, masukan, dan versi akhir.",
        "Rekap hasil yang boleh dibagikan.",
        "Jelaskan kendala dan cara mengatasinya.",
        "Tutup dengan pelajaran serta saran perbaikan."
      ],
      "subSections": [
        {
          "heading": "Contoh judul laporan PKL BDP",
          "paragraphs": [
            "Judul yang baik menyebut pekerjaan dan objeknya. Contohnya, “Riset Kata Kunci untuk Artikel Produk Souvenir Kantor”.",
            "Pilihan lain adalah “Penyusunan Kalender Konten Katalog Seminar Kit Selama Satu Bulan”.",
            "Untuk penulisan produk, coba “Penulisan Deskripsi Katalog Merchandise pada Website Perusahaan”."
          ]
        },
        {
          "heading": "Contoh satu catatan jurnal",
          "paragraphs": [
            "“Saya mengelompokkan kata kunci seminar kit berdasarkan pertanyaan pembeli. Pembimbing meminta saya menghapus topik yang sama.”",
            "“Saya memilih topik cara memesan. Besok saya menulis kerangka artikelnya.”",
            "Catatan itu hanya contoh. Tulis kegiatan yang benar-benar kamu lakukan."
          ]
        },
        {
          "heading": "Data yang perlu izin",
          "paragraphs": [
            "Jangan memasukkan nomor pelanggan, isi chat, atau anggaran iklan tanpa izin. Samarkan data tersebut sebelum laporan dikumpulkan."
          ]
        }
      ],
      "schemaDescription": "Laporan PKL BDP disusun dari tujuan promosi, sumber data, draf, revisi, hasil, dan pelajaran."
    },
    {
      "id": "persiapan-pkl-bdp",
      "heading": "Apa yang perlu disiapkan sebelum PKL BDP dimulai?",
      "paragraphs": [
        "Sebelum PKL BDP dimulai, siapkan contoh tulisan promosi, pemahaman dasar media sosial, target kompetensi sekolah, format jurnal, dan daftar kemampuan yang ingin dipelajari.",
        "Daftar ini membantu kesiapanmu. Ini bukan syarat resmi penerimaan peserta PKL."
      ],
      "items": [
        "Tulis satu deskripsi produk dengan bahasamu sendiri.",
        "Buat rencana tiga konten untuk satu produk.",
        "Latih membuat tabel sederhana di Google Sheets.",
        "Bawa daftar kompetensi dan periode PKL dari sekolah.",
        "Pilih satu kemampuan utama, misalnya menulis atau riset."
      ],
      "subSections": [
        {
          "heading": "Latihan singkat sebelum hari pertama",
          "paragraphs": [
            "Pilih satu barang di rumah. Tulis siapa pembelinya, masalahnya, dan alasan barang itu berguna.",
            "Setelah itu, buat deskripsi tiga kalimat. Minta teman menandai bagian yang membingungkan."
          ]
        }
      ],
      "tip": "Bawa satu tulisan yang belum sempurna. Dari sana, pembimbing bisa melihat bagian yang perlu kamu latih lebih dulu.",
      "schemaDescription": "Persiapan PKL BDP mencakup contoh tulisan promosi, latihan konten, tabel sederhana, dan format jurnal."
    }
  ],
  "faqId": "faq-tugas-pkl-jurusan-bdp",
  "faqHeading": "FAQ tugas PKL jurusan BDP",
  "faqIntro": "Pertanyaan yang sering muncul sebelum siswa BDP atau Pemasaran memilih tempat PKL.",
  "faqs": [
    [
      "Apakah siswa BDP harus punya pengalaman jualan sebelum PKL?",
      "Tidak perlu. Kamu juga tidak harus pernah berjualan sambil live. Di magang.web.id, peserta dibimbing mulai dari riset kata kunci dasar. Setelah itu, kamu belajar menulis artikel dan menyusun rencana promosi. Bawa satu contoh tulisan supaya pembimbing bisa menentukan tugas awal yang cocok."
    ],
    [
      "Apakah tugas PKL BDP hanya membuat konten media sosial?",
      "Tidak. Media sosial hanya salah satu bagian dari pekerjaan. Kamu juga bisa meneliti kata kunci, menulis artikel, dan mengisi deskripsi katalog. Ada pula latihan menyusun skrip penawaran serta membaca hasil promosi. Pembagiannya mengikuti kebutuhan divisi, kemampuanmu, dan arahan pembimbing selama PKL."
    ],
    [
      "Apa beda tugas PKL BDP dan DKV di bagian konten?",
      "Siswa BDP lebih banyak mengurus riset, pesan promosi, naskah, dan jadwal konten. Siswa DKV menyiapkan foto, video, serta desainnya. Keduanya bekerja sama dalam satu kalender konten. Contohnya, siswa BDP menulis naskah produk. Siswa DKV lalu mengubah naskah itu menjadi video pendek."
    ],
    [
      "Apakah siswa PKL BDP belajar memasang iklan?",
      "Ya, pengenalan iklan termasuk dalam program BDP. Kamu belajar menyusun strategi kampanye untuk produk souvenir atau corporate gift. Anggaran dan penayangan iklan tetap memerlukan persetujuan pembimbing. Mulailah dari menentukan calon pembeli, pesan utama, dan tujuan kampanye. Catat alasan setiap pilihan untuk laporanmu."
    ],
    [
      "Apakah PKL BDP di magang.web.id dipungut biaya?",
      "Program ini tidak memungut biaya pendaftaran. Siapkan sendiri biaya pribadi seperti transportasi, makan, dan tempat tinggal. Jam kegiatan umumnya Senin sampai Jumat, pukul 08.00–16.00 WIB. Tanyakan periode yang tersedia sebelum sekolah membuat surat pengantar. Bicarakan juga rencananya dengan orang tua."
    ]
  ],
  "closingSection": {
    "id": "daftar-pkl-bdp",
    "heading": "Cara daftar PKL jurusan BDP di Malang",
    "paragraphs": [
      "Daftar PKL jurusan BDP di Malang dengan mempelajari halaman program, mencocokkan target sekolah, mengisi formulir pendaftaran, lalu menunggu konfirmasi penempatan dari admin magang.web.id.",
      "Mulailah dari <a href=\"https://magang.web.id/program/bdp/\">program PKL BDP di Malang</a>. Cocokkan contoh tugasnya dengan kompetensi dari sekolah.",
      "Kalau sudah cocok, <a href=\"https://magang.web.id/daftar/\">isi formulir pendaftaran PKL</a>. Tulis asal sekolah, jumlah siswa, dan periode PKL.",
      "Mau membahas target belajar? <a href=\"https://wa.me/6283153086173\" target=\"_blank\" rel=\"noopener\">Tanya admin tentang PKL BDP lewat WhatsApp</a>."
    ],
    "schemaDescription": "Pelajari program BDP, cocokkan target sekolah, isi formulir, lalu tunggu konfirmasi penempatan."
  },
  "related": [
    [
      "Program PKL BDP di Malang",
      "/program/bdp/"
    ],
    [
      "Contoh proyek kalender konten",
      "/portofolio/kalender-konten-katalog/"
    ],
    [
      "Formulir pendaftaran PKL",
      "/daftar/"
    ]
  ],
  "aboutName": "Tugas PKL jurusan BDP",
  "itemList": {
    "name": "Tugas PKL jurusan BDP di perusahaan",
    "items": [
      "Meneliti kata kunci dan calon pembeli",
      "Menulis artikel",
      "Menulis deskripsi katalog",
      "Menyusun kalender konten",
      "Mengevaluasi hasil promosi"
    ]
  },
  "citations": [
    "https://magang.web.id/program/bdp/",
    "https://developers.google.com/search/docs/fundamentals/seo-starter-guide"
  ],
  "relatedLinks": [
    "https://magang.web.id/program/bdp/",
    "https://magang.web.id/aktivitas-magang/",
    "https://magang.web.id/daftar/"
  ]
},
{
  "slug": "tugas-pkl-jurusan-tkj",
  "category": "PKL SMK",
  "title": "Tugas PKL Jurusan TKJ dan Persiapan bagi Siswa TJKT Pemula",
  "metaTitle": "Tugas PKL Jurusan TKJ dan Persiapan bagi Siswa TJKT Pemula",
  "description": "Tugas PKL jurusan TKJ meliputi merawat komputer, memetakan jaringan, dan backup data. Lihat contoh proyek serta laporannya, lalu daftar PKL.",
  "thumbnail": "/blog/tugas-pkl-jurusan-tkj.webp",
  "thumbnailAlt": "Siswa mengerjakan tugas PKL jurusan TKJ dengan menulis dokumentasi di laptop di tempat PKL Malang",
  "publishedAt": "24 Desember 2026",
  "datePublished": "2026-12-24T09:15:00+07:00",
  "dateModified": "2026-12-24T09:15:00+07:00",
  "readTime": "7 menit baca",
  "lead": "Tugas PKL jurusan TKJ di perusahaan meliputi perawatan komputer, pemetaan jaringan kantor, dan inventaris perangkat. Hasilnya berupa log, diagram, dan bahan laporan PKL.",
  "summaryBullets": [
    "Tugas utama: cek komputer, petakan jaringan, catat perangkat, dan bantu backup.",
    "Tools: router MikroTik, Windows, Linux dasar, cPanel, DNS, dan Google Sheets.",
    "Hasil: diagram topologi, daftar inventaris, dan log perawatan.",
    "Modal awal: catatan praktikum jaringan dan rasa ingin tahu.",
    "Aturan penting: ubah konfigurasi hanya dengan izin pembimbing."
  ],
  "sections": [
    {
      "id": "tugas-harian-tkj",
      "heading": "Apa saja tugas PKL jurusan TKJ sehari-hari?",
      "paragraphs": [
        "Tugas PKL jurusan TKJ sehari-hari meliputi mengecek komputer kerja, mendokumentasikan jaringan kantor, mencatat inventaris perangkat, serta membantu backup data dan pengelolaan hosting website.",
        "Di <a href=\"https://magang.web.id/program/tkj/\">program PKL TKJ magang.web.id</a>, siswa mendukung Divisi Digital Marketing. Siswa juga membantu perangkat studio dan ruang produksi.",
        "TKJ adalah singkatan Teknik Komputer dan Jaringan. Sekolahmu mungkin memakai nama TJKT, yaitu Teknik Jaringan Komputer dan Telekomunikasi."
      ],
      "table": {
        "headers": [
          "Tugas",
          "Yang kamu kerjakan",
          "Bukti untuk laporan"
        ],
        "rows": [
          [
            "Perawatan komputer",
            "Cek penyimpanan, update, dan kondisi fisik",
            "Log perawatan"
          ],
          [
            "Jaringan kantor",
            "Catat router, access point, dan alamat IP",
            "Diagram topologi"
          ],
          [
            "Inventaris perangkat",
            "Data lokasi, fungsi, dan riwayat perbaikan",
            "Tabel inventaris"
          ],
          [
            "Backup dan hosting",
            "Bantu jadwal backup serta cek domain",
            "Lembar cek backup"
          ]
        ]
      },
      "subSections": [
        {
          "heading": "Perawatan komputer, jaringan kantor, dan inventaris perangkat",
          "paragraphs": [
            "Perawatan dimulai dari hal sederhana. Kamu mengecek ruang penyimpanan, update sistem, kabel, dan suhu komputer.",
            "Untuk jaringan, kamu mencatat perangkat yang saling terhubung. Contohnya router, access point, komputer, dan printer label.",
            "Inventaris adalah daftar perangkat beserta lokasinya. Dari daftar ini, tim tahu komputer mana yang sering bermasalah.",
            "Misalnya, printer label tidak merespons. Kamu mengecek kabel, koneksi, lalu antrean cetak sebelum melapor.",
            "Urutan ini hanya contoh. Tugas harianmu mengikuti kebutuhan kantor dan arahan pembimbing."
          ]
        }
      ],
      "schemaDescription": "Tugas harian PKL TKJ meliputi perawatan komputer, dokumentasi jaringan, inventaris, backup, dan hosting."
    },
    {
      "id": "contoh-proyek-tkj",
      "heading": "Contoh proyek PKL TKJ di perusahaan",
      "paragraphs": [
        "Contoh proyek PKL TKJ adalah memetakan jaringan kantor dan studio, lalu menyusun prosedur backup foto produk serta panduan mengatasi printer label yang terputus.",
        "Kamu bisa melihat <a href=\"https://magang.web.id/portofolio/topologi-jaringan-lab/\">simulasi dokumentasi jaringan dan backup aset studio</a>. Di sana ada brief, tahapan, dan contoh lembar pemeriksaan."
      ],
      "items": [
        "<strong>Peta jaringan:</strong> menggambar hubungan router, access point, komputer, dan printer.",
        "<strong>Prosedur backup:</strong> membuat jadwal penyalinan foto produk dan database website.",
        "<strong>Panduan troubleshooting:</strong> menulis langkah cek saat perangkat gagal terhubung."
      ],
      "subSections": [
        {
          "heading": "Bagian yang dikerjakan siswa dan akses yang dipegang pembimbing",
          "paragraphs": [
            "Tidak semua pekerjaan boleh dilakukan sendiri. Pembagian ini membantu kamu belajar tanpa mengganggu jaringan kantor.",
            "<strong>Siswa:</strong> mendata perangkat, menggambar topologi, menguji koneksi, dan mencatat hasil.",
            "<strong>Pembimbing:</strong> memegang password admin, mengubah konfigurasi router, dan mengatur DNS.",
            "<strong>Bersama:</strong> mencoba perubahan, memeriksa dampaknya, lalu menulis dokumentasi."
          ]
        },
        {
          "heading": "Data yang harus disamarkan",
          "paragraphs": [
            "Jangan memasukkan password, alamat IP publik, atau data pelanggan ke laporan. Ganti dengan contoh yang sudah disetujui pembimbing."
          ]
        }
      ],
      "schemaDescription": "Proyek PKL TKJ mencakup peta jaringan, prosedur backup, dan panduan troubleshooting dengan akses diawasi pembimbing."
    },
    {
      "id": "tools-pkl-tkj",
      "heading": "Tools apa saja yang dipakai saat PKL TKJ?",
      "paragraphs": [
        "Tools PKL TKJ di magang.web.id meliputi router MikroTik, Windows, Linux dasar, cPanel, DNS, alat diagnosis jaringan, dan Google Sheets untuk mencatat pekerjaan.",
        "Kamu tidak harus menguasai semuanya sebelum masuk. Pahami dulu fungsi tiap alat dan kapan alat itu dipakai."
      ],
      "table": {
        "headers": [
          "Tools",
          "Dipakai untuk"
        ],
        "rows": [
          [
            "Router MikroTik",
            "Mengenal pembagian jaringan dan bandwidth"
          ],
          [
            "Windows, Linux dasar",
            "Merawat komputer dan membaca informasi sistem"
          ],
          [
            "Ping, traceroute",
            "Mengecek apakah koneksi tersambung"
          ],
          [
            "cPanel, DNS",
            "Mengenal hosting, domain, dan backup website"
          ],
          [
            "Google Sheets",
            "Mencatat inventaris serta log perawatan"
          ]
        ]
      },
      "subSections": [
        {
          "heading": "Mengenal RouterOS untuk pemula",
          "paragraphs": [
            "RouterOS adalah sistem operasi jaringan pada perangkat MikroTik. Fungsinya mencakup routing, firewall, VPN, dan pemantauan jaringan.",
            "Kamu bisa membaca <a href=\"https://manual.mikrotik.com/docs/introduction\" target=\"_blank\" rel=\"noopener\">pengantar RouterOS dari MikroTik</a>. Catat istilah yang belum kamu pahami, lalu tanyakan kepada guru atau pembimbing."
          ]
        }
      ],
      "schemaDescription": "Tools PKL TKJ meliputi MikroTik, Windows, Linux dasar, alat diagnosis jaringan, cPanel, DNS, dan Google Sheets."
    },
    {
      "id": "laporan-pkl-tkj",
      "heading": "Bagaimana mengubah tugas harian menjadi laporan PKL TKJ?",
      "paragraphs": [
        "Tugas harian menjadi laporan PKL TKJ dengan memilih satu masalah, mencatat langkah pemeriksaan, menyertakan bukti, lalu menjelaskan hasil dan pelajaran yang kamu dapat.",
        "Tulis jurnal pada hari yang sama. Catatan kecil lebih mudah dikembangkan daripada mengingat semuanya di akhir PKL."
      ],
      "orderedItems": [
        "Tulis gejala, misalnya printer label tidak terbaca.",
        "Catat perangkat, waktu, dan kondisi awal.",
        "Urutkan langkah pengecekan yang kamu lakukan.",
        "Simpan foto atau tangkapan layar yang diizinkan.",
        "Jelaskan hasil akhir dan peran pembimbing.",
        "Tambahkan saran supaya masalah tidak terulang."
      ],
      "subSections": [
        {
          "heading": "Contoh judul laporan PKL TKJ",
          "paragraphs": [
            "Judul yang baik menyebut pekerjaan dan tempatnya. Contohnya, “Dokumentasi Topologi Jaringan Kantor dan Studio Foto Produk”.",
            "Pilihan lain adalah “Penyusunan Prosedur Backup Aset Digital di Perusahaan Souvenir”.",
            "Untuk masalah perangkat, coba “Troubleshooting Koneksi Printer Label di Area Pengemasan”."
          ]
        },
        {
          "heading": "Contoh satu catatan jurnal",
          "paragraphs": [
            "“Printer label tidak mencetak. Saya mengecek kabel, koneksi lokal, dan antrean cetak.”",
            "“Pembimbing menghapus antrean lama. Setelah uji cetak berhasil, saya mencatatnya di log.”",
            "Catatan itu hanya contoh. Tulis kejadian yang benar-benar kamu alami."
          ]
        }
      ],
      "schemaDescription": "Laporan PKL TKJ disusun dari gejala masalah, langkah pengecekan, bukti, hasil, dan saran."
    },
    {
      "id": "persiapan-pkl-tkj",
      "heading": "Apa yang perlu disiapkan siswa TJKT yang baru belajar?",
      "paragraphs": [
        "Siswa TJKT yang baru belajar perlu menyiapkan catatan praktikum jaringan, pemahaman dasar komputer, kebiasaan mencatat, dan keberanian bertanya sebelum mengubah pengaturan.",
        "Daftar ini membantu kesiapanmu. Ini bukan syarat resmi penerimaan peserta PKL."
      ],
      "items": [
        "Bedakan fungsi router, switch, dan access point.",
        "Pahami alamat IP, gateway, dan DNS secara sederhana.",
        "Latih perintah ping dan cara membaca hasilnya.",
        "Coba buat folder dan salin file di Windows serta Linux.",
        "Bawa format jurnal, target kompetensi, dan periode PKL."
      ],
      "subSections": [
        {
          "heading": "Latihan singkat sebelum hari pertama",
          "paragraphs": [
            "Gambarlah jaringan di rumah atau lab sekolah. Tulis nama perangkat, fungsi, dan jenis koneksinya.",
            "Setelah itu, minta teman membaca gambarmu. Kalau temanmu bingung, rapikan label dan garisnya."
          ]
        }
      ],
      "tip": "Belum pernah memegang MikroTik? Katakan dengan jujur saat perkenalan supaya pembimbing bisa memulai dari dasar.",
      "schemaDescription": "Persiapan PKL TJKT mencakup catatan praktikum, konsep jaringan dasar, latihan ping, dan format jurnal."
    }
  ],
  "faqId": "faq-tugas-pkl-jurusan-tkj",
  "faqHeading": "FAQ tugas PKL jurusan TKJ",
  "faqIntro": "Pertanyaan yang sering muncul sebelum siswa TKJ atau TJKT memilih tempat PKL.",
  "faqs": [
    [
      "Apakah siswa TKJ harus bisa MikroTik sebelum PKL?",
      "Tidak harus mahir. Kamu cukup mengenal konsep dasar seperti router, alamat IP, dan gateway. Sampaikan kemampuanmu saat mulai PKL. Pembimbing bisa menyesuaikan tugas awal, misalnya mendata perangkat atau menggambar topologi. Perubahan pengaturan router tetap dilakukan bersama pembimbing. Bawa catatan praktikum supaya kamu mudah mengingat istilahnya."
    ],
    [
      "Apa beda TKJ dan TJKT saat memilih tempat PKL?",
      "TKJ berarti Teknik Komputer dan Jaringan. TJKT adalah Teknik Jaringan Komputer dan Telekomunikasi. Keduanya sama-sama mempelajari komputer serta jaringan. Saat memilih tempat PKL, cocokkan tugasnya dengan kompetensi dari sekolah. Program TKJ di magang.web.id terbuka untuk siswa TKJ maupun TJKT. Tunjukkan daftar kompetensi sekolahmu kepada admin."
    ],
    [
      "Apakah tugas PKL TKJ hanya memperbaiki komputer?",
      "Tidak. Perawatan komputer hanya salah satu bagian. Kamu juga bisa mendata perangkat dan menggambar topologi jaringan. Tugas lain meliputi pengecekan printer label, backup file, serta pengenalan hosting dan domain. Pembagian tugas mengikuti kebutuhan kantor, kemampuanmu, dan arahan pembimbing. Sampaikan bagian yang ingin kamu pelajari."
    ],
    [
      "Bolehkah konfigurasi jaringan kantor ditulis di laporan PKL?",
      "Boleh jika pembimbing memberi izin dan data sensitif sudah disamarkan. Jangan menampilkan password, alamat IP publik, atau nama pengguna. Pakai contoh alamat dan label umum pada diagram. Mintalah pembimbing memeriksa laporan sebelum kamu mengirimnya ke sekolah atau mengunggahnya ke internet."
    ],
    [
      "Apakah PKL TKJ di magang.web.id dipungut biaya?",
      "Program ini tidak memungut biaya pendaftaran. Siapkan sendiri biaya pribadi seperti transportasi, makan, dan tempat tinggal. Jam kegiatan umumnya Senin sampai Jumat, pukul 08.00–16.00 WIB. Tanyakan periode yang masih tersedia kepada admin sebelum sekolah membuat surat pengantar. Bicarakan juga rencananya dengan orang tua."
    ]
  ],
  "closingSection": {
    "id": "daftar-pkl-tkj",
    "heading": "Cara daftar PKL jurusan TKJ di Malang",
    "paragraphs": [
      "Daftar PKL jurusan TKJ di Malang dengan mengecek halaman program, mencocokkan target sekolah, mengisi formulir, lalu menunggu konfirmasi penempatan dari admin magang.web.id.",
      "Pelajari dulu <a href=\"https://magang.web.id/program/tkj/\">program PKL TKJ di Malang</a>. Bandingkan juga dengan <a href=\"https://magang.web.id/program/\">pilihan program PKL lainnya</a>.",
      "Kalau sudah cocok, <a href=\"https://magang.web.id/daftar/\">isi formulir pendaftaran PKL</a>. Tulis asal sekolah, jumlah siswa, dan periode PKL.",
      "Mau membahas tugas awal? <a href=\"https://wa.me/6283153086173\" target=\"_blank\" rel=\"noopener\">Tanya admin tentang PKL TKJ lewat WhatsApp</a>."
    ],
    "schemaDescription": "Cek program TKJ, cocokkan target sekolah, isi formulir, lalu tunggu konfirmasi penempatan."
  },
  "related": [
    [
      "Program PKL TKJ di Malang",
      "/program/tkj/"
    ],
    [
      "Contoh proyek dokumentasi jaringan",
      "/portofolio/topologi-jaringan-lab/"
    ],
    [
      "Formulir pendaftaran PKL",
      "/daftar/"
    ]
  ],
  "aboutName": "Tugas PKL jurusan TKJ",
  "citations": [
    "https://magang.web.id/program/tkj/",
    "https://manual.mikrotik.com/docs/introduction"
  ],
  "itemList": {
    "name": "Tugas PKL jurusan TKJ di perusahaan",
    "items": [
      "Merawat komputer kerja",
      "Mendokumentasikan jaringan kantor",
      "Menyusun inventaris perangkat",
      "Membantu backup data",
      "Mengenal hosting dan domain website"
    ]
  }
},
{
  "slug": "tugas-pkl-jurusan-dkv",
  "category": "PKL SMK",
  "title": "Tugas PKL Jurusan DKV dari Foto Produk hingga Portofolio",
  "metaTitle": "Tugas PKL Jurusan DKV dari Foto Produk hingga Portofolio",
  "description": "Tugas PKL jurusan DKV meliputi foto produk, video pendek, mockup, dan katalog. Lihat contoh proyek dan portofolionya, lalu daftar PKL di Malang.",
  "thumbnail": "/blog/tugas-pkl-jurusan-dkv.webp",
  "thumbnailAlt": "Siswi mengerjakan tugas PKL jurusan DKV dengan memotret gift set souvenir di studio foto produk Malang",
  "publishedAt": "24 Desember 2026",
  "datePublished": "2026-12-24T08:15:00+07:00",
  "dateModified": "2026-12-24T08:15:00+07:00",
  "readTime": "7 menit baca",
  "lead": "Tugas PKL jurusan DKV di perusahaan meliputi foto produk, video pendek, mockup logo, dan katalog. Di magang.web.id, siswa DKV mengerjakannya untuk produk souvenir corporate. Hasil terbaiknya bisa kamu susun menjadi laporan dan portofolio.",
  "summaryBullets": [
    "Tugas utama: foto produk, video pendek, mockup logo, feed, dan katalog PDF.",
    "Tools: Photoshop, Illustrator, CorelDRAW, Figma, CapCut, Premiere Pro, dan Canva.",
    "Hasil: kumpulan foto, video pendek, desain mockup, dan katalog promosi.",
    "Modal awal: 3–5 karya terbaik dari sekolah atau proyek pribadi.",
    "Kunci portofolio: simpan brief, versi awal, revisi, dan hasil akhir."
  ],
  "sections": [
    {
      "id": "tugas-harian-dkv",
      "heading": "Apa saja tugas PKL jurusan DKV sehari-hari?",
      "paragraphs": [
        "Tugas PKL jurusan DKV sehari-hari meliputi memotret produk, mengedit video pendek, membuat mockup logo, serta menyusun desain feed, banner, dan katalog penawaran perusahaan.",
        "Di <a href=\"https://magang.web.id/program/dkv/\">program PKL DKV magang.web.id</a>, siswa masuk Divisi DKV/Multimedia. Tempatnya di CV. Saudagar Kaya Abadi, Cemorokandang, Malang.",
        "Objek yang kamu garap adalah tumbler, notebook, pouch, dan box kemasan. Program ini juga cocok untuk siswa PKL Multimedia dan Desain Grafis."
      ],
      "table": {
        "headers": [
          "Tugas",
          "Yang kamu kerjakan",
          "Bukti untuk laporan"
        ],
        "rows": [
          [
            "Foto produk",
            "Mengatur lighting, komposisi, dan warna",
            "Foto mentah dan hasil edit"
          ],
          [
            "Video pendek",
            "Membuat storyboard, merekam, dan mengedit",
            "Storyboard dan tautan video"
          ],
          [
            "Mockup logo",
            "Menempatkan logo klien pada gambar produk",
            "Versi awal dan versi disetujui"
          ],
          [
            "Feed dan katalog",
            "Menyusun foto, teks, dan warna dengan konsisten",
            "File PDF atau tangkapan layar"
          ]
        ]
      },
      "subSections": [
        {
          "heading": "Foto produk, video pendek, mockup, dan katalog",
          "paragraphs": [
            "Empat tugas ini saling terhubung. Foto yang rapi bisa dipakai lagi untuk mockup, feed, dan katalog.",
            "Misalnya, kamu memotret satu gift set pagi hari. Setelah itu, kamu memilih foto terbaik dan merapikan warnanya.",
            "Foto tersebut lalu masuk ke halaman katalog. Potongan video saat box dibuka bisa menjadi bahan Reels.",
            "Urutan ini hanya contoh. Tugas harianmu tetap mengikuti kebutuhan proyek dan arahan pembimbing."
          ]
        }
      ],
      "schemaDescription": "Tugas harian PKL DKV meliputi foto produk, video pendek, mockup logo, feed, banner, dan katalog penawaran."
    },
    {
      "id": "contoh-proyek-dkv",
      "heading": "Contoh proyek PKL DKV di perusahaan",
      "paragraphs": [
        "Contoh proyek PKL DKV adalah produksi visual satu paket souvenir, mulai dari foto studio, mockup logo instansi, sampai video pendek untuk media sosial perusahaan.",
        "Kamu bisa membuka <a href=\"https://magang.web.id/portofolio/identitas-visual-acara/\">simulasi proyek foto produk, mockup, dan Reels</a>. Di sana ada brief, tahapan, dan daftar hasilnya.",
        "Simulasi itu meminta 6 foto produk, 2 variasi mockup, dan 1 video pendek. Videonya berdurasi 30 detik."
      ],
      "items": [
        "<strong>Katalog gift set:</strong> memotret paket souvenir, lalu mengolahnya menjadi katalog siap kirim.",
        "<strong>Video unboxing:</strong> merekam proses buka box serta detail sablon atau grafir.",
        "<strong>Mockup logo klien:</strong> menempatkan logo sesuai area cetak pada produk."
      ],
      "subSections": [
        {
          "heading": "Alur revisi dari brief sampai disetujui",
          "paragraphs": [
            "Brief adalah catatan kebutuhan desain. Isinya bisa berupa produk, tujuan, ukuran, warna, dan tenggat.",
            "Baca brief dulu, lalu tanyakan bagian yang belum jelas. Setelah itu, buat versi awal untuk diperiksa pembimbing.",
            "Catat setiap masukan dengan singkat. Contohnya, “logo terlalu dekat dengan tepi” lebih berguna daripada “desain diperbaiki”.",
            "Simpan tiap versi dengan nama berbeda. Kamu jadi mudah menjelaskan perubahan dari draf pertama sampai versi yang disetujui.",
            "Logo klien tidak boleh diubah sembarangan. Cek bentuk, warna, dan area cetaknya bersama pembimbing atau tim produksi."
          ]
        }
      ],
      "schemaDescription": "Proyek PKL DKV mencakup katalog gift set, video unboxing, dan mockup logo klien dengan alur revisi."
    },
    {
      "id": "tools-pkl-dkv",
      "heading": "Tools apa saja yang dipakai saat PKL DKV?",
      "paragraphs": [
        "Tools PKL DKV di magang.web.id meliputi Photoshop, Illustrator, CorelDRAW, Figma, CapCut, Premiere Pro, Canva Pro, serta kamera dan lampu studio sesuai tugas peserta.",
        "Kamu tidak harus menguasai semuanya sebelum masuk. Pilih satu aplikasi desain dan satu aplikasi video untuk dilatih lebih dulu."
      ],
      "table": {
        "headers": [
          "Tools",
          "Dipakai untuk"
        ],
        "rows": [
          [
            "Photoshop",
            "Mengedit foto dan membuat mockup"
          ],
          [
            "Illustrator, CorelDRAW",
            "Mengolah logo dan desain siap cetak"
          ],
          [
            "Figma, Canva Pro",
            "Menyusun feed, banner, dan katalog"
          ],
          [
            "CapCut, Premiere Pro",
            "Memotong dan merangkai video pendek"
          ],
          [
            "Kamera, lampu studio",
            "Mengambil foto serta video produk"
          ]
        ]
      },
      "subSections": [
        {
          "heading": "Ukuran gambar yang perlu kamu kenali",
          "paragraphs": [
            "Setiap media punya rasio gambar sendiri. Contoh proyek magang.web.id memakai 16:9 untuk website, 4:5 untuk feed, dan 9:16 untuk Reels.",
            "Karena itu, sisakan ruang kosong saat memotret. Satu foto jadi lebih mudah dipotong untuk beberapa kebutuhan."
          ]
        }
      ],
      "schemaDescription": "Tools PKL DKV meliputi Photoshop, Illustrator, CorelDRAW, Figma, Canva Pro, CapCut, Premiere Pro, kamera, dan lampu studio."
    },
    {
      "id": "laporan-portofolio-dkv",
      "heading": "Bagaimana mengubah karya PKL menjadi laporan dan portofolio?",
      "paragraphs": [
        "Karya PKL menjadi laporan dan portofolio dengan memilih satu proyek utama, lalu menjelaskan brief, peranmu, proses revisi, hasil akhir, dan pelajaran yang didapat.",
        "Laporan dan portofolio punya fungsi berbeda. Laporan menjelaskan proses kepada sekolah, sedangkan portofolio menunjukkan kemampuanmu kepada orang lain."
      ],
      "orderedItems": [
        "Pilih satu proyek yang paling kamu pahami.",
        "Tulis brief dengan bahasamu sendiri.",
        "Tampilkan foto mentah, draf, dan hasil akhir secara berurutan.",
        "Jelaskan bagian yang kamu kerjakan sendiri.",
        "Catat satu masukan penting dan perubahan yang kamu buat.",
        "Minta izin pembimbing sebelum mengunggah karya atau logo klien."
      ],
      "subSections": [
        {
          "heading": "Contoh judul laporan PKL DKV",
          "paragraphs": [
            "Kamu bisa mengembangkan judul “Proses Foto Produk Gift Set untuk Katalog Penawaran Perusahaan”.",
            "Pilihan lain adalah “Perancangan Mockup Logo pada Souvenir Corporate”. Untuk video, coba “Produksi Video Pendek Unboxing sebagai Media Promosi”.",
            "Sesuaikan judul dengan pekerjaan yang benar-benar kamu lakukan. Ikuti juga format laporan dari sekolahmu."
          ]
        },
        {
          "heading": "Susunan portofolio PKL DKV yang mudah dibaca",
          "paragraphs": [
            "Mulai dari karya terkuat, bukan karya terlama. Beri keterangan pendek tentang tujuan, peran, dan tools yang dipakai.",
            "Tiga proyek yang dijelaskan dengan baik lebih mudah dibaca daripada puluhan gambar tanpa konteks. Contoh susunannya ada di <a href=\"https://magang.web.id/portofolio/\">halaman portofolio proyek peserta</a>."
          ]
        }
      ],
      "schemaDescription": "Laporan dan portofolio PKL DKV disusun dari brief, peran siswa, proses revisi, hasil akhir, dan izin publikasi."
    },
    {
      "id": "persiapan-pkl-dkv",
      "heading": "Karya apa yang perlu disiapkan sebelum PKL DKV dimulai?",
      "paragraphs": [
        "Sebelum PKL DKV dimulai, siapkan 3–5 karya desain, foto, atau video terbaik dari tugas sekolah maupun proyek pribadi untuk ditunjukkan kepada mentor.",
        "Karyamu tidak harus sempurna. Mentor perlu melihat minat, kemampuan awal, dan caramu menjelaskan pilihan desain."
      ],
      "items": [
        "Satu foto benda dengan cahaya yang jelas dan latar rapi.",
        "Satu desain feed, poster, atau halaman katalog.",
        "Satu video pendek yang kamu rekam atau edit sendiri.",
        "Catatan aplikasi yang sudah bisa dan ingin kamu pelajari.",
        "Periode PKL, format penilaian, dan surat dari sekolah."
      ],
      "tip": "Belum punya karya foto? Coba potret botol minum di dekat jendela, lalu bandingkan hasil dari tiga sudut berbeda.",
      "schemaDescription": "Persiapan PKL DKV mencakup 3–5 karya terbaik, catatan kemampuan, dan dokumen dari sekolah."
    }
  ],
  "faqId": "faq-tugas-pkl-jurusan-dkv",
  "faqHeading": "FAQ tugas PKL jurusan DKV",
  "faqIntro": "Pertanyaan yang sering muncul sebelum siswa DKV atau Multimedia memilih tempat PKL.",
  "faqs": [
    [
      "Apakah siswa PKL DKV harus punya kamera sendiri?",
      "Memiliki kamera sendiri bukan satu-satunya cara untuk mulai belajar. Kamu bisa melatih komposisi dan cahaya memakai ponsel. Kamera dan pencahayaan studio termasuk materi yang dipelajari dalam program DKV. Tanyakan kepada admin sebelum masuk jika kamu ingin memastikan perangkat apa saja yang perlu dibawa."
    ],
    [
      "Apakah tugas PKL DKV hanya mengedit foto?",
      "Tidak. Kamu juga bisa merekam produk, mengedit video pendek, dan membuat mockup logo. Tugas lainnya adalah merancang feed, banner website, serta katalog penawaran. Pembagian tugas mengikuti proyek yang sedang berjalan. Sampaikan minatmu sejak awal supaya pembimbing dapat mempertimbangkannya saat menyusun rencana belajar."
    ],
    [
      "Apakah siswa Multimedia bisa ikut program PKL DKV?",
      "Bisa. Program ini ditujukan untuk siswa SMK atau mahasiswa DKV, Multimedia, dan Desain Grafis. Tugasnya mencakup foto, video, serta desain visual. Beri tahu admin kompetensi yang diminta sekolahmu. Dengan begitu, pembimbing bisa membantu mencocokkan kegiatan harian dengan jurnal dan penilaian PKL."
    ],
    [
      "Bolehkah karya PKL DKV dimasukkan ke portofolio?",
      "Boleh jika pembimbing sudah memberi izin untuk karya tersebut. Tanyakan bagian mana yang boleh ditampilkan. Logo, harga, dan data klien mungkin perlu ditutup. Tulis juga peranmu dengan jujur jika proyek dikerjakan bersama tim. Simpan draf dan catatan revisi karena keduanya membantu menjelaskan proses berpikirmu."
    ],
    [
      "Apakah PKL DKV di magang.web.id berbayar?",
      "Program PKL dan magang di magang.web.id tidak memungut biaya pendaftaran. Siapkan sendiri kebutuhan pribadi seperti transportasi, makan, dan tempat tinggal. Bicarakan rencana ini dengan orang tua dan sekolah. Untuk ketentuan serta periode terbaru, tanyakan kepada admin sebelum sekolah menerbitkan surat pengantar."
    ]
  ],
  "closingSection": {
    "id": "daftar-pkl-dkv",
    "heading": "Cara daftar PKL jurusan DKV di Malang",
    "paragraphs": [
      "Daftar PKL jurusan DKV di Malang dengan mengecek halaman program, menyiapkan contoh karya, mengisi formulir, lalu menunggu konfirmasi penempatan dari admin magang.web.id.",
      "Buka dulu <a href=\"https://magang.web.id/program/dkv/\">halaman program PKL DKV di Malang</a>. Cocokkan tugas dan tools-nya dengan kebutuhan jurusanmu.",
      "Kalau sudah cocok, <a href=\"https://magang.web.id/daftar/\">isi formulir pendaftaran PKL</a>. Sebutkan asal sekolah, jumlah siswa, dan periode PKL.",
      "Masih ragu soal tugasnya? <a href=\"https://wa.me/6283153086173\" target=\"_blank\" rel=\"noopener\">Tanya admin tentang PKL DKV lewat WhatsApp</a>."
    ],
    "schemaDescription": "Cek halaman program DKV, siapkan contoh karya, isi formulir, lalu tunggu konfirmasi penempatan."
  },
  "related": [
    [
      "Program PKL DKV di Malang",
      "/program/dkv/"
    ],
    [
      "Contoh proyek foto produk dan mockup",
      "/portofolio/identitas-visual-acara/"
    ],
    [
      "Formulir pendaftaran PKL",
      "/daftar/"
    ]
  ],
  "aboutName": "Tugas PKL jurusan DKV",
  "citations": [
    "https://magang.web.id/program/dkv/",
    "https://magang.web.id/portofolio/identitas-visual-acara/"
  ],
  "itemList": {
    "name": "Tugas PKL jurusan DKV di perusahaan",
    "items": [
      "Memotret produk",
      "Merekam dan mengedit video pendek",
      "Membuat mockup logo pada produk",
      "Merancang feed dan banner",
      "Menyusun katalog penawaran"
    ]
  }
},
{
  "slug": "tugas-pkl-jurusan-rpl",
  "category": "PKL SMK",
  "title": "Tugas PKL Jurusan RPL di Perusahaan dan Contoh Proyek Nyata",
  "metaTitle": "Tugas PKL Jurusan RPL di Perusahaan dan Contoh Proyek Nyata",
  "description": "Tugas PKL jurusan RPL meliputi bikin landing page, update katalog, uji form, dan audit kecepatan web. Lihat contoh proyeknya, lalu daftar PKL.",
  "thumbnail": "/blog/tugas-pkl-jurusan-rpl.webp",
  "thumbnailAlt": "Siswa mengerjakan tugas PKL jurusan RPL dengan menulis kode website di laptop di tempat magang Malang",
  "publishedAt": "24 Desember 2026",
  "datePublished": "2026-12-24T07:30:00+07:00",
  "dateModified": "2026-12-24T07:30:00+07:00",
  "readTime": "7 menit baca",
  "lead": "Tugas PKL jurusan RPL di perusahaan umumnya berkisar pada website: membuat landing page, memperbarui katalog produk, menguji formulir, memperbaiki tampilan di HP, dan mencatat perbaikan bug. Di magang.web.id, siswa RPL dan PPLG mengerjakannya untuk website souvenir corporate yang benar-benar dipakai, sehingga hasilnya bisa jadi bahan laporan dan portofolio.",
  "summaryBullets": [
    "Tugas utama: landing page, katalog produk, uji formulir, dan audit kecepatan halaman.",
    "Tools: HTML5, CSS3, Astro, WordPress, JavaScript, Git, GitHub, dan Chrome DevTools.",
    "Hasil: minimal 1–2 landing page atau fitur katalog, laporan pengujian, dan portofolio kode.",
    "Modal awal: dasar HTML dan CSS serta satu proyek web sekolah untuk ditunjukkan.",
    "Kunci laporan rapi: catat tugas, simpan tangkapan layar, dan tulis hasilnya setiap hari."
  ],
  "sections": [
    {
      "id": "tugas-harian-rpl",
      "heading": "Apa saja tugas PKL jurusan RPL sehari-hari?",
      "paragraphs": [
        "Tugas PKL jurusan RPL sehari-hari meliputi membuat layout halaman, memperbarui katalog produk, menguji formulir dan tombol WhatsApp, serta memeriksa kecepatan website bersama pembimbing.",
        "Siswa RPL di <a href=\"https://magang.web.id/program/rpl/\">program PKL RPL magang.web.id</a> masuk Divisi Digital Marketing bagian website. Produk yang ditampilkan antara lain tumbler, tote bag, seminar kit, dan gift box. Jadi, kode yang kamu tulis punya fungsi jelas: membantu calon pembeli menemukan produk dan meminta penawaran."
      ],
      "table": {
        "headers": [
          "Tugas",
          "Yang kamu kerjakan",
          "Bukti untuk laporan"
        ],
        "rows": [
          [
            "Landing page",
            "Menyusun layout penawaran dengan HTML, CSS, dan framework web",
            "Tangkapan layar versi HP dan desktop"
          ],
          [
            "Katalog produk",
            "Memperbarui nama, foto, dan spesifikasi dengan heading yang rapi",
            "Halaman sebelum dan sesudah diperbarui"
          ],
          [
            "Uji formulir",
            "Mencoba kolom kosong, data salah, dan tombol WhatsApp",
            "Tabel hasil pengujian"
          ],
          [
            "Audit kecepatan",
            "Memeriksa skor, mengompres gambar, dan mencatat perbaikan",
            "Perbandingan hasil PageSpeed Insights"
          ]
        ]
      },
      "subSections": [
        {
          "heading": "Gambaran satu hari kerja siswa RPL",
          "paragraphs": [
            "Misalnya, pagi hari kamu menerima tugas merapikan halaman seminar kit. Kamu mengecek tampilannya di HP, menemukan foto yang terpotong, lalu memperbaiki CSS. Setelah itu, kamu mengirim hasilnya ke pembimbing dan mencatat perubahan. Urutan ini hanya contoh karena tugas mengikuti kebutuhan proyek.",
            "Jam operasional umum adalah Senin sampai Jumat pukul 08.00–16.00 WIB. Jadwal peserta tetap dikonfirmasi saat penempatan."
          ]
        }
      ],
      "schemaDescription": "Tugas harian PKL RPL meliputi landing page, katalog produk, uji formulir, dan audit kecepatan website."
    },
    {
      "id": "contoh-proyek-rpl",
      "heading": "Contoh proyek PKL RPL di perusahaan",
      "paragraphs": [
        "Contoh proyek PKL RPL adalah landing page paket seminar kit, pembaruan halaman produk, dan pengujian formulir penawaran yang terhubung ke WhatsApp perusahaan.",
        "Salah satu contoh yang bisa kamu lihat adalah <a href=\"https://magang.web.id/portofolio/prototipe-form-pendaftaran/\">landing page katalog seminar kit dan form order</a>. Halaman ini membantu calon klien memilih paket, mengisi jumlah order, dan meminta harga dari HP."
      ],
      "items": [
        "<strong>Landing page:</strong> satu halaman untuk satu penawaran. Baca juga <a href=\"https://magang.web.id/blog/pkl-pengembangan-landing-page/\">cara kerja proyek landing page dan katalog</a>.",
        "<strong>Optimasi halaman produk:</strong> merapikan heading, meta tag, dan ukuran gambar.",
        "<strong>Pengujian website:</strong> mencari bug formulir dan tampilan. Contohnya ada di <a href=\"https://magang.web.id/blog/pkl-pengujian-website/\">panduan PKL pengujian website</a>."
      ],
      "subSections": [
        {
          "heading": "Bagian siswa dan bagian pembimbing",
          "paragraphs": [
            "Siswa menulis kode, menguji halaman, dan menjelaskan perubahan yang dibuat. Pembimbing menentukan prioritas, memeriksa hasil, dan memutuskan kapan perubahan ditayangkan. Harga dan data produk juga berasal dari perusahaan. Dengan pembagian ini, kamu bisa belajar dari proyek nyata tanpa menanggung keputusan sendirian."
          ]
        }
      ],
      "schemaDescription": "Proyek PKL RPL mencakup landing page seminar kit, optimasi halaman produk, dan pengujian formulir penawaran."
    },
    {
      "id": "tools-pkl-rpl",
      "heading": "Tools apa saja yang dipakai saat PKL RPL?",
      "paragraphs": [
        "Tools PKL RPL di magang.web.id meliputi HTML5, CSS3, Astro, WordPress, JavaScript, Git, GitHub, Chrome DevTools, dan PageSpeed Insights sesuai tugas masing-masing peserta.",
        "Kamu tidak perlu menghafal semuanya sebelum masuk. Kenali dulu fungsi dasarnya, lalu latih tools yang paling dekat dengan tugas pertamamu. Untuk latihan dari dasar, buka <a href=\"https://developer.mozilla.org/en-US/docs/Learn_web_development\" target=\"_blank\" rel=\"noopener\">materi belajar web dari MDN</a>, lalu coba buat satu halaman katalog sederhana."
      ],
      "table": {
        "headers": [
          "Tools",
          "Dipakai untuk"
        ],
        "rows": [
          [
            "HTML5 dan CSS3",
            "Menyusun isi dan tampilan halaman"
          ],
          [
            "JavaScript",
            "Menambah interaksi, misalnya validasi formulir"
          ],
          [
            "Astro atau WordPress",
            "Membangun dan mengelola halaman website"
          ],
          [
            "Git dan GitHub",
            "Menyimpan riwayat perubahan kode"
          ],
          [
            "Chrome DevTools",
            "Mengecek tampilan HP dan mencari kesalahan"
          ],
          [
            "PageSpeed Insights",
            "Memeriksa kecepatan halaman"
          ]
        ]
      },
      "schemaDescription": "Tools PKL RPL meliputi HTML, CSS, JavaScript, Astro, WordPress, Git, GitHub, DevTools, dan PageSpeed Insights."
    },
    {
      "id": "laporan-pkl-rpl",
      "heading": "Bagaimana mengubah tugas harian menjadi laporan PKL RPL?",
      "paragraphs": [
        "Laporan PKL RPL disusun dari catatan harian yang memuat masalah, langkah pengerjaan, hasil, dan bukti gambar, lalu dikelompokkan menjadi satu proyek utama.",
        "Pilih satu proyek yang paling kamu pahami. Laporan tentang satu landing page yang dijelaskan lengkap lebih mudah dipertanggungjawabkan saat sidang daripada sepuluh tugas yang hanya disebutkan namanya."
      ],
      "orderedItems": [
        "Tulis masalah awal, misalnya grid produk berantakan di layar HP.",
        "Simpan tangkapan layar sebelum perbaikan.",
        "Catat bagian kode yang diubah dan alasannya.",
        "Uji ulang, lalu simpan hasil sesudah perbaikan.",
        "Minta izin pembimbing sebelum menampilkan kode atau data perusahaan."
      ],
      "subSections": [
        {
          "heading": "Contoh judul laporan PKL RPL",
          "paragraphs": [
            "Kamu bisa mengembangkan contoh ini: “Pembuatan Landing Page Katalog Seminar Kit Responsif”, “Pengujian Formulir Permintaan Penawaran pada Website Perusahaan”, atau “Optimasi Kecepatan Halaman Produk Berbasis Web”. Sesuaikan judul dengan pekerjaan yang benar-benar kamu lakukan dan format dari sekolah."
          ]
        }
      ],
      "schemaDescription": "Laporan PKL RPL disusun dari masalah, langkah pengerjaan, hasil, dan bukti gambar pada satu proyek utama."
    },
    {
      "id": "persiapan-pkl-rpl",
      "heading": "Apa yang perlu disiapkan sebelum PKL RPL dimulai?",
      "paragraphs": [
        "Sebelum PKL RPL dimulai, siapkan dasar HTML dan CSS, laptop pribadi jika ada, serta tautan repositori atau tangkapan layar proyek web sekolah.",
        "Proyek sekolahmu tidak harus sempurna. Pembimbing perlu melihat bagian yang kamu kerjakan sendiri dan cara kamu menjelaskan masalahnya. Siswa PPLG juga bisa memakai persiapan yang sama karena bidang tugasnya berdekatan."
      ],
      "items": [
        "Satu halaman web buatan sendiri, misalnya profil atau katalog sederhana.",
        "Catatan kemampuan yang sudah dikuasai dan yang masih ingin dipelajari.",
        "Periode PKL, format penilaian, dan surat dari sekolah."
      ],
      "schemaDescription": "Persiapan PKL RPL mencakup dasar HTML dan CSS, laptop jika ada, contoh proyek sekolah, dan dokumen dari sekolah."
    }
  ],
  "faqId": "faq-tugas-pkl-jurusan-rpl",
  "faqHeading": "FAQ tugas PKL jurusan RPL",
  "faqIntro": "Pertanyaan yang sering muncul sebelum siswa RPL atau PPLG memilih tempat PKL.",
  "faqs": [
    [
      "Apakah siswa PKL RPL harus sudah jago coding?",
      "Tidak harus. Dasar HTML dan CSS sudah cukup untuk memulai diskusi penempatan, sedangkan JavaScript, Git, dan framework bisa dipelajari sambil mengerjakan tugas. Tunjukkan satu proyek sekolah dan jelaskan bagian yang kamu buat sendiri. Pembimbing dapat menyesuaikan tugas awal dengan kemampuanmu, lalu menaikkan tantangannya secara bertahap."
    ],
    [
      "Apakah tugas PKL RPL hanya membuat website?",
      "Di magang.web.id, fokus siswa RPL memang website dan web app. Namun, pekerjaannya tidak hanya menulis kode. Kamu juga menguji formulir, mengecek tampilan di berbagai layar, mengompres gambar, memeriksa kecepatan, dan membuat dokumentasi. Kegiatan tersebut membantu kamu memahami proses kerja website dari permintaan sampai pemeriksaan akhir."
    ],
    [
      "Apa hasil yang bisa dibawa pulang setelah PKL RPL?",
      "Program RPL menargetkan minimal satu sampai dua landing page atau fitur katalog, laporan pengujian responsivitas dan performa, serta portofolio kode. Hasil setiap peserta dapat berbeda sesuai durasi dan proyek. Minta izin pembimbing sebelum membagikan tangkapan layar atau kode, terutama jika memuat data perusahaan maupun klien."
    ],
    [
      "Apakah PKL RPL di magang.web.id berbayar?",
      "Program PKL dan magang di magang.web.id tidak memungut biaya pendaftaran. Kebutuhan pribadi seperti transportasi, makan, dan tempat tinggal tetap perlu kamu rencanakan bersama orang tua. Untuk memastikan periode dan ketentuan terbaru, isi formulir pendaftaran atau tanyakan langsung kepada admin sebelum sekolah menerbitkan surat pengantar."
    ],
    [
      "Apakah siswa PPLG bisa mengambil tugas PKL yang sama?",
      "Bisa. Profil peserta program ini mencakup siswa SMK jurusan RPL maupun PPLG. Tugasnya sama-sama berhubungan dengan pembuatan, pembaruan, dan pengujian website. Sampaikan kompetensi yang diminta sekolah sejak awal agar pembimbing bisa membantu memilih proyek yang sesuai dengan jurnal, laporan, dan penilaian akhirmu nanti."
    ]
  ],
  "closingSection": {
    "id": "daftar-pkl-rpl",
    "heading": "Cara daftar PKL jurusan RPL di Malang",
    "paragraphs": [
      "Daftar PKL jurusan RPL di Malang dengan mengecek halaman program, menyiapkan contoh proyek, mengisi formulir, lalu menunggu konfirmasi penempatan dari magang.web.id bersama sekolah.",
      "Mulai dari <a href=\"https://magang.web.id/program/rpl/\">halaman program PKL RPL di Malang</a> untuk melihat bidang dan persiapannya. Kalau sudah cocok, <a href=\"https://magang.web.id/daftar/\">isi formulir pendaftaran PKL</a> atau <a href=\"https://wa.me/6283153086173\" target=\"_blank\" rel=\"noopener\">tanya admin soal tugas dan periode PKL RPL lewat WhatsApp</a>. Sebutkan asal sekolah, jurusan, jumlah siswa, dan periode PKL supaya jawabannya lebih tepat."
    ],
    "schemaDescription": "Cek halaman program RPL, siapkan contoh proyek, isi formulir, lalu tunggu konfirmasi penempatan."
  },
  "related": [
    [
      "Program PKL RPL di Malang",
      "/program/rpl/"
    ],
    [
      "Contoh proyek landing page dan form order",
      "/portofolio/prototipe-form-pendaftaran/"
    ],
    [
      "Formulir pendaftaran PKL",
      "/daftar/"
    ]
  ],
  "aboutName": "Tugas PKL jurusan RPL",
  "citations": [
    "https://magang.web.id/program/rpl/",
    "https://magang.web.id/portofolio/prototipe-form-pendaftaran/",
    "https://developer.mozilla.org/en-US/docs/Learn_web_development"
  ],
  "itemList": {
    "name": "Tugas PKL jurusan RPL di perusahaan",
    "items": [
      "Membuat landing page",
      "Memperbarui katalog produk",
      "Menguji formulir dan tombol WhatsApp",
      "Mengecek tampilan di HP",
      "Mengaudit kecepatan halaman"
    ]
  }
},
{
  "slug": "pkl-pengujian-website",
  "category": "PKL SMK",
  "title": "PKL Pengujian Website dan Optimasi Performa untuk Siswa RPL",
  "metaTitle": "PKL Pengujian Website dan Optimasi Performa untuk Siswa RPL",
  "description": "PKL pengujian website melatih siswa RPL menulis skenario uji, melacak bug form, dan membaca Core Web Vitals. Cek kesiapanmu lalu ajukan program.",
  "thumbnail": "/blog/pkl-pengujian-website.webp",
  "thumbnailAlt": "Siswa menguji form di ponsel dan laptop didampingi pembimbing, ilustrasi PKL pengujian website untuk siswa RPL",
  "publishedAt": "23 Desember 2026",
  "datePublished": "2026-12-23T10:00:00+07:00",
  "dateModified": "2026-12-23T10:00:00+07:00",
  "readTime": "8 menit baca",
  "lead": "PKL pengujian website layak dipilih jika programnya punya halaman nyata untuk diuji, skenario pengujian yang tertulis, dan pembimbing yang memeriksa laporan perbaikan. Di magang.web.id, peserta RPL menguji formulir pemesanan, tombol WhatsApp, dan tampilan responsif, lalu mengaudit kecepatan halaman katalog souvenir corporate.",
  "summaryBullets": [
    "Minta contoh skenario pengujian: langkah, data masukan, dan hasil yang diharapkan.",
    "Latih cara melaporkan bug form dengan langkah ulang dan tangkapan layar.",
    "Kenali tiga metrik Core Web Vitals, yaitu LCP, INP, dan CLS.",
    "Sepakati siapa yang boleh mengganti gambar hasil kompresi di halaman tayang.",
    "Pastikan laporan perbaikan boleh dipakai untuk laporan PKL dari sekolah."
  ],
  "sections": [
    {
      "id": "skenario-pengujian",
      "heading": "Apa yang perlu diketahui tentang skenario pengujian saat PKL pengujian website?",
      "paragraphs": [
        "Untuk menilai kesesuaian skenario pengujian dan bug form, periksa Core Web Vitals, sepakati target bersama pembimbing, serta konfirmasikan kebutuhan kompresi aset sebelum penempatan.",
        "Skenario pengujian adalah catatan berisi langkah yang dilakukan penguji, data yang dimasukkan, dan hasil yang seharusnya muncul. Dengan catatan ini, dua orang yang menguji halaman yang sama akan memeriksa hal yang sama pula.",
        "Skenario yang baik menguji satu hal saja. “Cek form” terlalu luas. “Kirim form dengan kolom jumlah order kosong” langsung memberi tahu apa yang harus dilakukan dan kapan hasilnya dianggap gagal."
      ],
      "table": {
        "headers": [
          "Skenario",
          "Langkah uji",
          "Hasil yang diharapkan"
        ],
        "rows": [
          [
            "Jumlah order kosong",
            "Isi semua kolom kecuali jumlah order, lalu kirim",
            "Pesan wajib diisi muncul"
          ],
          [
            "Tombol minta penawaran",
            "Klik tombol dari halaman paket",
            "Pesan WhatsApp terisi nama paket"
          ],
          [
            "Layar ponsel 375px",
            "Buka halaman lewat mode perangkat Chrome DevTools",
            "Grid produk rapi tanpa geser horizontal"
          ]
        ]
      },
      "subSections": [
        {
          "heading": "Contoh konkret skenario pengujian dan batas penerapannya",
          "paragraphs": [
            "Hasil yang diharapkan pada tabel di atas diambil dari contoh proyek <a href=\"https://magang.web.id/portofolio/prototipe-form-pendaftaran/\">landing page katalog dan form order</a> di portofolio magang.web.id. Kolom langkah uji ditambahkan sebagai ilustrasi cara menuliskannya.",
            "Batasnya perlu jelas. Siswa menguji halaman yang ditunjuk pembimbing dan memakai data contoh, bukan data klien. Uji beban atau uji keamanan pada website yang sedang tayang tidak boleh dilakukan tanpa izin tertulis."
          ]
        }
      ],
      "schemaDescription": "Skenario pengujian memuat langkah, data masukan, dan hasil yang diharapkan untuk satu kondisi pada halaman website."
    },
    {
      "id": "bug-form",
      "heading": "Bagaimana memeriksa bug form?",
      "paragraphs": [
        "Bug form diperiksa dengan mengirim formulir dalam kondisi normal, kosong, dan salah format, lalu mencatat perbedaan antara hasil yang muncul dan hasil yang diharapkan.",
        "Mulailah dari kondisi normal. Kalau pengiriman dengan data lengkap saja gagal, kondisi lain belum perlu diuji. Setelah itu, kosongkan kolom wajib satu per satu, masukkan huruf pada kolom angka, dan coba nama instansi yang panjang.",
        "Ulangi pengujian di ponsel. Papan ketik virtual bisa menutupi tombol kirim, dan masalah seperti ini tidak terlihat saat kamu hanya menguji lewat laptop."
      ],
      "subSections": [
        {
          "heading": "Checklist bukti bug form",
          "paragraphs": [
            "Satu laporan bug form sebaiknya memuat: (1) alamat halaman, (2) perangkat dan browser yang dipakai, (3) langkah ulang dari awal, (4) hasil yang diharapkan dan hasil yang muncul, serta (5) tangkapan layar. Tanpa langkah ulang, orang yang memperbaiki harus menebak penyebabnya."
          ]
        }
      ],
      "tip": "Tulis laporan bug seolah pembacanya belum pernah membuka halaman itu. Kalau temanmu bisa mengulang masalahnya hanya dari catatanmu, laporannya sudah cukup jelas.",
      "schemaDescription": "Bug form diperiksa lewat pengiriman normal, kosong, dan salah format, lalu dicatat dengan langkah ulang dan tangkapan layar."
    },
    {
      "id": "core-web-vitals",
      "heading": "Core Web Vitals dalam konteks program",
      "paragraphs": [
        "Core Web Vitals adalah tiga metrik Google untuk menilai pengalaman pengguna halaman web, yaitu kecepatan tampil konten utama, respons terhadap interaksi, dan kestabilan tata letak.",
        "Audit kecepatan halaman termasuk tugas harian yang tercantum di <a href=\"https://magang.web.id/program/rpl/\">program PKL RPL</a>. Ambang “baik” berikut berasal dari dokumentasi <a href=\"https://web.dev/articles/vitals/\" target=\"_blank\" rel=\"noopener\">Web Vitals di web.dev</a>, dinilai pada persentil ke-75 kunjungan dan dipisah antara ponsel dan desktop."
      ],
      "table": {
        "headers": [
          "Metrik",
          "Yang diukur",
          "Ambang baik"
        ],
        "rows": [
          [
            "LCP (Largest Contentful Paint)",
            "Waktu tampil konten terbesar di layar",
            "2,5 detik atau kurang"
          ],
          [
            "INP (Interaction to Next Paint)",
            "Respons halaman terhadap klik, ketukan, dan ketikan",
            "200 milidetik atau kurang"
          ],
          [
            "CLS (Cumulative Layout Shift)",
            "Pergeseran tata letak yang tidak terduga",
            "0,1 atau kurang"
          ]
        ]
      },
      "subSections": [
        {
          "heading": "Bagaimana membedakan data aktual dan contoh Core Web Vitals?",
          "paragraphs": [
            "Data lapangan berasal dari kunjungan pengguna sungguhan. Data lab berasal dari simulasi terkendali, misalnya lewat Lighthouse di Chrome DevTools. Angka lab berguna untuk membandingkan sebelum dan sesudah perbaikan, tetapi belum tentu sama dengan pengalaman pengunjung.",
            "PageSpeed Insights bisa menampilkan keduanya bila data lapangan untuk halaman itu tersedia. Saat menulis laporan, sebutkan jenis datanya, tanggal pengujian, dan perangkat yang disimulasikan. Jangan menyalin skor dari contoh orang lain."
          ]
        }
      ],
      "schemaDescription": "Core Web Vitals terdiri atas LCP, INP, dan CLS; siswa perlu membedakan data lapangan dan data lab saat melaporkannya."
    },
    {
      "id": "kompresi-aset",
      "heading": "Bagaimana menilai kompresi aset?",
      "paragraphs": [
        "Kompresi aset dinilai dari dua sisi, yaitu ukuran berkas yang mengecil dan tampilan gambar yang tetap layak dilihat pada ukuran tayang di halaman.",
        "Website katalog memuat banyak foto produk, sehingga gambar menjadi hal pertama yang patut diperiksa. Bandingkan ukuran berkas sebelum dan sesudah kompresi, lalu lihat detail logo dan tulisan kecil pada foto di layar ponsel maupun desktop.",
        "Periksa juga dimensinya. Foto selebar 3.000 piksel yang tampil pada kotak 400 piksel tetap memboroskan data meskipun sudah dikompresi."
      ],
      "subSections": [
        {
          "heading": "Pihak yang bertanggung jawab atas kompresi aset",
          "paragraphs": [
            "Pembagian yang masuk akal: peserta PKL mendata gambar yang terlalu besar dan menyiapkan versi ringannya, pemilik foto memeriksa kualitas visualnya, dan pembimbing menyetujui penggantian di halaman tayang. Tanyakan pembagian yang berlaku pada periode PKL-mu, lalu simpan berkas asli sebelum mengganti apa pun."
          ]
        }
      ],
      "schemaDescription": "Kompresi aset dinilai dari ukuran berkas dan mutu tampilan, dengan persetujuan pembimbing sebelum gambar diganti."
    },
    {
      "id": "laporan-perbaikan",
      "heading": "Apa yang harus dikonfirmasi terkait laporan perbaikan?",
      "paragraphs": [
        "Konfirmasikan format laporan perbaikan, orang yang memeriksanya, dan bagian yang boleh dibawa ke sekolah sebelum memilih program PKL pengujian website.",
        "Laporan perbaikan menghubungkan temuan dengan hasil akhirnya: masalah apa yang ditemukan, perubahan apa yang dilakukan, dan bagaimana hasil uji ulangnya. Uji ulang penting karena perbaikan pada satu bagian bisa memunculkan masalah di bagian lain.",
        "Laporan pengujian responsivitas dan optimasi performa web tercantum sebagai salah satu hasil program RPL. Tanyakan lebih awal apakah laporan itu bisa disesuaikan dengan format laporan PKL sekolahmu."
      ],
      "subSections": [
        {
          "heading": "Bagaimana menindaklanjuti laporan perbaikan melalui kanal resmi?",
          "paragraphs": [
            "Tulis pertanyaanmu saat mengisi formulir <a href=\"https://magang.web.id/daftar/\">pendaftaran PKL</a>, atau <a href=\"https://wa.me/6283153086173\" target=\"_blank\" rel=\"noopener\">tanyakan format laporan perbaikan kepada admin magang.web.id lewat WhatsApp</a>. Simpan jawabannya agar bisa diteruskan kepada guru pembimbing."
          ]
        },
        {
          "heading": "Bukti yang diperiksa sebelum menetapkan penempatan",
          "paragraphs": [
            "Cocokkan tugas, tools, dan hasil di halaman <a href=\"https://magang.web.id/program/rpl/\">Magang dan PKL RPL di Malang</a> dengan target sekolah. Lihat juga <a href=\"https://magang.web.id/portofolio/\">portofolio proyek</a> dan <a href=\"https://magang.web.id/aktivitas-magang/\">aktivitas magang</a> untuk mendapat gambaran suasana kerjanya. Divisi, jadwal, dan jenis halaman yang diuji baru pasti setelah ada konfirmasi dari magang.web.id dan sekolah."
          ]
        }
      ],
      "schemaDescription": "Laporan perbaikan memuat temuan, perubahan, dan hasil uji ulang; format dan izin pemakaiannya dikonfirmasi sebelum penempatan."
    }
  ],
  "faqId": "faq-pkl-pengujian-website",
  "faqHeading": "Pertanyaan seputar PKL pengujian website",
  "faqIntro": "Jawaban singkat untuk siswa RPL, PPLG, dan guru pembimbing yang sedang menimbang penempatan di bidang pengujian website.",
  "faqs": [
    [
      "Apakah PKL pengujian website harus bisa coding?",
      "Dasar HTML dan CSS sangat membantu karena kamu akan lebih mudah menemukan elemen yang bermasalah lewat Chrome DevTools. Kemampuan membuat aplikasi dari nol tidak menjadi inti pekerjaan pengujian. Ketelitian mencatat langkah, membandingkan hasil, dan menulis laporan yang bisa diulang orang lain justru lebih sering dipakai sehari-hari."
    ],
    [
      "Apa saja yang diuji peserta PKL RPL di magang.web.id?",
      "Halaman program RPL mencantumkan pengujian formulir pemesanan, tombol konsultasi WhatsApp, dan tampilan responsif di berbagai ukuran layar ponsel. Peserta juga melakukan audit kecepatan halaman, kompresi aset gambar, serta dokumentasi perbaikan bug. Halaman yang dikerjakan pada setiap periode menyesuaikan kebutuhan Divisi Digital Marketing dan arahan pembimbing."
    ],
    [
      "Tools apa yang dipakai untuk PKL optimasi performa website?",
      "Dua tools yang tercantum di program RPL adalah Chrome DevTools dan PageSpeed Insights. Chrome DevTools dipakai untuk mensimulasikan layar ponsel dan memeriksa elemen halaman, sedangkan PageSpeed Insights menampilkan hasil audit kecepatan. Keduanya gratis, sehingga kamu bisa berlatih pada website sekolah atau proyek pribadi sebelum PKL dimulai."
    ],
    [
      "Apakah skor PageSpeed 100 menjadi target PKL?",
      "Jangan menganggap skor tertentu sebagai target sebelum pembimbing menetapkannya. Skor lab dapat berubah antarpengujian, dan halaman katalog dengan banyak foto punya tantangan sendiri. Target yang lebih berguna adalah perbaikan yang bisa dijelaskan, misalnya gambar utama lebih ringan atau tata letak tidak lagi bergeser, disertai bukti sebelum dan sesudahnya."
    ],
    [
      "Apa yang perlu disiapkan sebelum mendaftar PKL pengujian website?",
      "Siapkan dasar HTML dan CSS, laptop pribadi jika ada, serta tautan repositori atau tangkapan layar proyek web sekolah. Tambahkan satu contoh laporan bug dari proyekmu sendiri, lengkap dengan langkah ulang dan tangkapan layar. Contoh kecil itu membantu pembimbing melihat cara berpikirmu saat membahas penempatan awal."
    ]
  ],
  "closingSection": {
    "id": "langkah-berikutnya",
    "heading": "Langkah berikutnya setelah menilai laporan perbaikan",
    "paragraphs": [
      "Pilih PKL pengujian website bila kamu senang mencari penyebab masalah dan sabar mencatat detail. Sebelum mengajukan, uji satu halaman proyek sekolahmu memakai tiga skenario di atas dan simpan hasilnya.",
      "Setelah itu, <a href=\"https://magang.web.id/program/rpl/\">pelajari program PKL RPL untuk skenario pengujian</a> dan siapkan data jurusan, periode PKL, jumlah siswa, serta target kompetensi. Kamu juga bisa <a href=\"https://wa.me/6283153086173\" target=\"_blank\" rel=\"noopener\">mendiskusikan laporan perbaikan dan penempatan dengan admin magang.web.id</a>."
    ],
    "schemaDescription": "Uji satu halaman proyek sekolah, lalu ajukan PKL pengujian website lewat halaman program RPL atau WhatsApp resmi."
  },
  "related": [
    [
      "Magang dan PKL RPL di Malang",
      "/program/rpl/"
    ],
    [
      "Portofolio proyek peserta",
      "/portofolio/"
    ],
    [
      "Aktivitas magang",
      "/aktivitas-magang/"
    ]
  ],
  "aboutName": "PKL pengujian website",
  "citations": [
    "https://magang.web.id/program/rpl/",
    "https://magang.web.id/portofolio/prototipe-form-pendaftaran/",
    "https://web.dev/articles/vitals/"
  ],
  "itemList": {
    "name": "Langkah menilai PKL pengujian website",
    "items": [
      "Baca contoh skenario pengujian",
      "Latih laporan bug form",
      "Pahami Core Web Vitals",
      "Sepakati tanggung jawab kompresi aset",
      "Konfirmasikan format laporan perbaikan"
    ]
  }
},
{
  "slug": "pkl-pengembangan-landing-page",
  "category": "PKL SMK",
  "title": "PKL Pengembangan Landing Page dan Katalog Website Perusahaan",
  "metaTitle": "PKL Pengembangan Landing Page dan Katalog Website Perusahaan",
  "description": "PKL pengembangan landing page melatih siswa RPL menyusun brief katalog, struktur produk, dan CTA formulir. Cek programnya, lalu ajukan sekarang.",
  "thumbnail": "/blog/pkl-pengembangan-landing-page.webp",
  "thumbnailAlt": "Mentor dan siswa mencocokkan produk botol dan pouch dengan rancangan halaman katalog di monitor, ilustrasi PKL pengembangan landing page",
  "publishedAt": "23 Desember 2026",
  "datePublished": "2026-12-23T10:07:00+07:00",
  "dateModified": "2026-12-23T10:07:00+07:00",
  "readTime": "7 menit baca",
  "lead": "PKL pengembangan landing page cocok untuk siswa RPL atau PPLG yang ingin mengerjakan halaman untuk kebutuhan bisnis nyata. Nilai programnya dari brief katalog: siapa pembaca halaman, produk apa yang ditampilkan, dan tindakan apa yang diharapkan. Setelah itu, periksa struktur produk, CTA formulir, cara uji responsivitas, dan aturan serah terima aset bersama pembimbing sebelum memilih program di Malang.",
  "summaryBullets": [
    "Minta gambaran brief katalog: tujuan halaman, calon pembaca, dan daftar produk.",
    "Bedakan landing page yang fokus pada satu penawaran dengan katalog yang memuat banyak produk.",
    "Periksa apakah struktur produk punya kolom data yang sama untuk setiap item.",
    "Pastikan CTA formulir meminta data yang memang dibutuhkan untuk membuat penawaran.",
    "Sepakati uji responsivitas dan serah terima aset sebelum hari pertama."
  ],
  "sections": [
    {
      "id": "brief-katalog",
      "heading": "Apa yang perlu diketahui tentang brief katalog dalam PKL pengembangan landing page?",
      "paragraphs": [
        "Brief katalog adalah ringkasan kebutuhan halaman yang memuat tujuan, calon pembaca, daftar produk, dan tindakan yang diharapkan sebelum peserta PKL mulai merancang tampilan.",
        "Brief perusahaan biasanya mengarah ke salah satu dari dua keluaran website. Landing page berfokus pada satu penawaran dan satu tindakan utama. Katalog menampilkan banyak produk yang bisa dibandingkan pengunjung. Keduanya memakai kemampuan dasar yang sama, tetapi susunan informasinya berbeda.",
        "Di magang.web.id, contoh brief bisa dibaca pada <a href=\"https://magang.web.id/portofolio/prototipe-form-pendaftaran/\">proyek landing page katalog seminar kit dan form order</a>. Tim Digital Marketing membutuhkan halaman khusus paket seminar kit agar calon klien dapat melihat pilihan item, memperkirakan jumlah minimum, dan meminta penawaran dari ponsel."
      ],
      "table": {
        "headers": [
          "Aspek brief",
          "Landing page",
          "Katalog"
        ],
        "rows": [
          [
            "Tujuan",
            "Mendorong satu tindakan, misalnya meminta penawaran",
            "Membantu pengunjung membandingkan produk"
          ],
          [
            "Isi utama",
            "Satu paket atau satu promo",
            "Banyak produk dalam beberapa kategori"
          ],
          [
            "Data yang disiapkan",
            "Manfaat, isi paket, dan syarat pemesanan",
            "Nama, foto, bahan, ukuran, dan jumlah minimum"
          ],
          [
            "Ajakan utama",
            "Satu CTA yang diulang di titik penting",
            "CTA pada setiap produk"
          ]
        ]
      },
      "subSections": [
        {
          "heading": "Contoh konkret brief katalog dan batas penerapannya",
          "paragraphs": [
            "Contoh brief singkat: “Buat halaman paket seminar kit untuk panitia acara kantor. Tampilkan isi paket, jumlah minimum, dan tombol minta penawaran.” Dari kalimat itu kamu sudah tahu pembaca, isi, dan tindakan halaman.",
            "Batasnya juga perlu jelas. Harga, stok, dan klaim produk harus berasal dari perusahaan. Peserta PKL menyusun dan menampilkan data tersebut, bukan mengisinya dengan perkiraan sendiri."
          ]
        }
      ],
      "schemaDescription": "Brief katalog memuat tujuan halaman, calon pembaca, daftar produk, dan tindakan yang diharapkan sebelum perancangan dimulai."
    },
    {
      "id": "struktur-produk",
      "heading": "Bagaimana memeriksa struktur produk sebelum membuat halaman katalog?",
      "paragraphs": [
        "Struktur produk diperiksa dengan memastikan setiap item memakai kolom data yang sama, seperti nama, kategori, foto, bahan, ukuran, jumlah minimum, dan pilihan kustomisasi.",
        "PKL pembuatan website katalog sering terhambat karena data tidak seragam, bukan karena kodenya sulit. Satu tumbler ditulis dengan kapasitas, sementara tumbler lain hanya punya nama. Kartu produk akhirnya tampak timpang dan pengunjung sulit membandingkan.",
        "Susun data dalam spreadsheet lebih dulu, lalu tandai kolom yang masih kosong. Setelah data lengkap, pindahkan ke heading, daftar spesifikasi, dan kartu produk. Cara ini membuat perubahan data lebih mudah dilacak daripada langsung mengetik di halaman."
      ],
      "subSections": [
        {
          "heading": "Checklist bukti struktur produk",
          "paragraphs": [
            "Siapkan: (1) spreadsheet dengan nama kolom yang konsisten, (2) daftar kategori produk, (3) nama berkas foto yang mengikuti satu pola, (4) catatan data yang belum dikonfirmasi, dan (5) sketsa kartu produk. Lima bukti ini bisa kamu buat dari proyek sekolah untuk bahan diskusi dengan pembimbing."
          ]
        }
      ],
      "image": {
        "src": "/galeri/pkl-jurusan-dkv-foto-produk-studio.webp",
        "alt": "Peserta PKL memotret produk gift box di mini studio sebagai bahan foto halaman katalog",
        "width": 1600,
        "height": 914
      },
      "schemaDescription": "Struktur produk yang baik memakai kolom data seragam untuk setiap item sehingga kartu katalog mudah dibandingkan."
    },
    {
      "id": "cta-formulir",
      "heading": "CTA formulir dalam konteks program PKL pengembangan landing page",
      "paragraphs": [
        "CTA formulir adalah ajakan yang membawa pengunjung mengisi data kebutuhan, sehingga tim perusahaan dapat menyiapkan penawaran tanpa bertanya ulang tentang informasi dasar.",
        "CTA formulir PKL penting karena bagian inilah yang menghubungkan tampilan dengan kebutuhan bisnis. Halaman yang rapi belum selesai bila tombolnya tidak jelas atau data pengunjung tidak terkirim. Pada contoh proyek seminar kit, data yang diuji meliputi nama instansi, jumlah order, dan jenis paket.",
        "Setiap kolom perlu punya alasan. Panduan <a href=\"https://developer.mozilla.org/en-US/docs/Learn_web_development\" target=\"_blank\" rel=\"noopener\">MDN Web Docs, Learn web development</a> bisa dipakai untuk mempelajari label, jenis input, dan validasi formulir HTML. Mulailah dari kolom minimum, lalu tambah hanya jika tim benar-benar memakainya."
      ],
      "items": [
        "Nama instansi: membantu tim mengenali calon klien.",
        "Jenis paket: menunjukkan produk yang diminati.",
        "Jumlah order: menjadi dasar penyusunan penawaran.",
        "Tanggal kebutuhan: contoh kolom tambahan yang perlu disepakati dengan tim."
      ],
      "subSections": [
        {
          "heading": "Bagaimana membedakan data aktual dan contoh CTA formulir?",
          "paragraphs": [
            "Data aktual adalah kolom dan alur yang disetujui pembimbing untuk halaman yang akan tayang. Contoh dalam artikel ini hanya latihan membaca kebutuhan bisnis. Saat menguji formulir, gunakan data rekaan yang jelas tertulis sebagai data uji, bukan nama atau kontak klien."
          ]
        }
      ],
      "schemaDescription": "CTA formulir mengumpulkan data kebutuhan yang diperlukan tim untuk menyiapkan penawaran kepada calon klien."
    },
    {
      "id": "uji-responsivitas",
      "heading": "Bagaimana menilai uji responsivitas pada halaman katalog?",
      "paragraphs": [
        "Uji responsivitas dinilai dari keterbacaan teks, kerapian grid produk, kemudahan mengisi formulir, dan fungsi tombol saat halaman dibuka pada beberapa lebar layar.",
        "Uji responsivitas PKL sebaiknya memakai skenario yang sama untuk semua halaman. Contoh proyek di portofolio memakai layar 375px sebagai salah satu acuan, dengan hasil yang diharapkan grid produk rapi tanpa geser horizontal.",
        "Catat hasil dalam empat kolom: skenario, hasil yang diharapkan, hasil aktual, dan perbaikan. Sertakan tangkapan layar sebelum dan sesudah perbaikan. Catatan ini berguna untuk pembimbing sekaligus bahan laporan PKL."
      ],
      "orderedItems": [
        "Buka halaman di layar ponsel, tablet, dan desktop.",
        "Periksa nama produk yang panjang dan foto dengan rasio berbeda.",
        "Kirim formulir kosong, lalu pastikan pesan wajib diisi muncul.",
        "Klik tombol minta penawaran dan cek nama paket di pesan WhatsApp.",
        "Ulangi pengujian setelah perbaikan selesai."
      ],
      "subSections": [
        {
          "heading": "Pihak yang bertanggung jawab atas uji responsivitas",
          "paragraphs": [
            "Peserta PKL menjalankan skenario dan mencatat temuan. Pembimbing lapangan menentukan prioritas perbaikan serta menyetujui hasilnya. Bila masalah berasal dari foto atau isi produk, libatkan rekan yang menyiapkan konten. Guru pembimbing dapat memakai catatan uji sebagai bukti kegiatan."
          ]
        }
      ],
      "schemaDescription": "Uji responsivitas menilai teks, grid produk, formulir, dan tombol pada beberapa lebar layar dengan skenario yang sama."
    },
    {
      "id": "serah-terima-aset",
      "heading": "Apa yang harus dikonfirmasi terkait serah terima aset?",
      "paragraphs": [
        "Serah terima aset perlu mengonfirmasi berkas yang diserahkan, lokasi penyimpanan, pihak penerima, hak akses, dan bagian pekerjaan yang boleh masuk portofolio peserta PKL.",
        "Aset proyek bukan hanya kode. Foto produk, spreadsheet data, berkas desain, hasil uji, dan catatan perubahan ikut menentukan apakah halaman bisa dirawat setelah masa PKL berakhir.",
        "Buat satu dokumen serah terima PKL berisi daftar berkas, tautan repositori atau folder, status pekerjaan, dan hal yang belum selesai. Jangan menyimpan kata sandi di dokumen tersebut. Pengalihan akses dilakukan pemilik akun atau pembimbing."
      ],
      "subSections": [
        {
          "heading": "Bagaimana menindaklanjuti serah terima aset melalui kanal resmi?",
          "paragraphs": [
            "Sampaikan pertanyaanmu saat mengisi <a href=\"https://magang.web.id/daftar/\">formulir pendaftaran</a> atau <a href=\"https://wa.me/6283153086173\" target=\"_blank\" rel=\"noopener\">tanyakan aturan serah terima aset kepada admin magang.web.id lewat WhatsApp</a>. Simpan jawaban tertulisnya dan teruskan kepada guru pembimbing."
          ]
        },
        {
          "heading": "Bukti yang diperiksa sebelum memilih program",
          "paragraphs": [
            "Rujuk halaman <a href=\"https://magang.web.id/program/rpl/\">Magang dan PKL RPL di Malang</a> untuk tugas harian, tools, dan hasil program. Halaman itu mencantumkan minimal 1–2 landing page atau fitur katalog siap pakai sebagai hasil. Pembagian proyek, jadwal, dan izin portofolio tetap perlu dikonfirmasi untuk periode PKL-mu."
          ]
        }
      ],
      "schemaDescription": "Serah terima aset mengonfirmasi berkas, lokasi penyimpanan, penerima, hak akses, dan izin portofolio."
    }
  ],
  "faqId": "faq-pkl-pengembangan-landing-page",
  "faqHeading": "Pertanyaan seputar PKL pengembangan landing page",
  "faqIntro": "Jawaban berikut membantu siswa RPL, PPLG, dan guru pembimbing menyiapkan diskusi penempatan.",
  "faqs": [
    [
      "Apa bedanya PKL landing page dan PKL pembuatan website katalog?",
      "PKL landing page berfokus pada satu penawaran dengan satu tindakan utama, misalnya meminta penawaran. PKL pembuatan website katalog mengelola banyak produk yang perlu dikelompokkan dan dibandingkan. Dasar kemampuannya sama, yaitu HTML, CSS, dan formulir, tetapi katalog menuntut struktur data yang lebih rapi serta konsisten."
    ],
    [
      "Apa yang perlu disiapkan sebelum mendaftar PKL pengembangan landing page?",
      "Siapkan dasar HTML dan CSS, laptop pribadi jika ada, serta tautan repositori atau tangkapan layar proyek web sekolah. Tambahkan sketsa kartu produk atau contoh spreadsheet katalog bila memungkinkan. Bahan tersebut membantu pembimbing memahami titik awal kemampuanmu dan membahas tugas yang paling sesuai pada awal penempatan."
    ],
    [
      "Siapa yang menentukan isi dan harga produk di halaman katalog?",
      "Isi dan harga produk ditentukan perusahaan melalui pembimbing atau tim yang bertanggung jawab. Peserta PKL menyusun data tersebut ke dalam halaman, menandai informasi yang belum lengkap, lalu meminta konfirmasi. Jangan mengisi harga, stok, spesifikasi, atau testimoni berdasarkan perkiraan karena halaman itu dapat dibaca calon klien."
    ],
    [
      "Apakah landing page buatan peserta PKL langsung ditayangkan?",
      "Tidak selalu. Halaman perlu melewati pemeriksaan pembimbing, termasuk kelengkapan data, tampilan ponsel, fungsi formulir, dan persetujuan perusahaan. Sebagian pekerjaan bisa berupa pembaruan fitur, bukan halaman baru. Tanyakan alur persetujuan sejak awal supaya target laporan PKL tidak bergantung hanya pada status tayang sebuah halaman."
    ],
    [
      "Bolehkah hasil katalog PKL dimasukkan ke portofolio pribadi?",
      "Boleh jika perusahaan memberi izin. Sepakati bagian yang dapat ditampilkan, misalnya tangkapan layar, potongan kode, atau catatan pengujian. Hapus data klien dan informasi internal sebelum membagikannya. Jelaskan juga peranmu secara jujur, terutama ketika halaman dikerjakan bersama mentor, peserta lain, atau tim konten perusahaan."
    ]
  ],
  "closingSection": {
    "id": "langkah-berikutnya",
    "heading": "Langkah berikutnya setelah menilai serah terima aset",
    "paragraphs": [
      "Bawa brief contoh, struktur produk, rancangan CTA formulir, catatan uji, dan pertanyaan serah terima aset saat membahas PKL pengembangan landing page dengan calon pembimbing.",
      "Tuliskan jurusan, periode PKL, jumlah siswa, dan target kompetensi dari sekolah. <a href=\"https://magang.web.id/program/rpl/\">Pelajari program PKL RPL untuk proyek landing page dan katalog</a>, lihat <a href=\"https://magang.web.id/portofolio/\">contoh portofolio proyek</a>, lalu <a href=\"https://wa.me/6283153086173\" target=\"_blank\" rel=\"noopener\">diskusikan kebutuhan penempatanmu dengan admin magang.web.id</a>."
    ],
    "schemaDescription": "Bawa brief contoh, struktur produk, rancangan formulir, dan pertanyaan serah terima aset saat mengajukan PKL."
  },
  "related": [
    [
      "Magang dan PKL RPL di Malang",
      "/program/rpl/"
    ],
    [
      "Landing page katalog dan form order",
      "/portofolio/prototipe-form-pendaftaran/"
    ],
    [
      "Portofolio proyek magang",
      "/portofolio/"
    ]
  ],
  "aboutName": "PKL pengembangan landing page",
  "citations": [
    "https://magang.web.id/program/rpl/",
    "https://magang.web.id/portofolio/prototipe-form-pendaftaran/",
    "https://developer.mozilla.org/en-US/docs/Learn_web_development"
  ],
  "itemList": {
    "name": "Langkah menilai PKL pengembangan landing page",
    "items": [
      "Baca brief katalog",
      "Periksa struktur produk",
      "Tinjau CTA formulir",
      "Sepakati uji responsivitas",
      "Konfirmasikan serah terima aset"
    ]
  }
},
{
  "slug": "pkl-frontend-developer",
  "category": "PKL SMK",
  "title": "PKL Frontend Developer untuk Proyek Website Bisnis di Malang",
  "metaTitle": "PKL Frontend Developer untuk Proyek Website Bisnis di Malang",
  "description": "PKL frontend developer di Malang melatih HTML CSS JavaScript, layout responsif, dan uji ponsel. Cek kesiapanmu, lalu ajukan program RPL di sini.",
  "thumbnail": "/blog/pkl-frontend-developer.webp",
  "thumbnailAlt": "Pembimbing menunjuk layout website di laptop sementara siswa memeriksa tampilan versi ponsel, ilustrasi PKL frontend developer di Malang",
  "publishedAt": "22 Desember 2026",
  "datePublished": "2026-12-22T10:00:00+07:00",
  "dateModified": "2026-12-22T10:00:00+07:00",
  "readTime": "7 menit baca",
  "lead": "PKL frontend developer cocok untuk siswa RPL atau PPLG yang sudah menguasai dasar HTML, CSS, dan JavaScript. Sebelum memilih program di Malang, periksa komponen antarmuka yang akan dikerjakan, sepakati target layout responsif bersama pembimbing, dan pastikan ada kebutuhan uji pada ponsel serta review kode. Di magang.web.id, peserta RPL ditempatkan di Divisi Digital Marketing lini Website untuk merawat halaman katalog souvenir dan merchandise corporate.",
  "summaryBullets": [
    "Pastikan dasar HTML, CSS, dan JavaScript sudah cukup untuk membaca dan mengubah halaman sederhana.",
    "Tanyakan target layout responsif dan ukuran layar yang menjadi acuan pengujian.",
    "Minta gambaran komponen antarmuka yang akan dikerjakan, misalnya formulir atau grid katalog.",
    "Sepakati siapa yang melakukan uji pada ponsel dan bagaimana hasilnya dicatat.",
    "Konfirmasikan alur review kode sebelum perubahan dipakai di halaman yang tayang."
  ],
  "sections": [
    {
      "id": "html-css-javascript",
      "heading": "Apa yang perlu diketahui tentang HTML CSS JavaScript untuk PKL frontend developer?",
      "paragraphs": [
        "Untuk menilai kesesuaian HTML CSS JavaScript dan layout responsif, periksa komponen antarmuka, sepakati target bersama pembimbing, serta konfirmasikan kebutuhan uji pada ponsel sebelum penempatan.",
        "HTML, CSS, dan JavaScript adalah tiga kompetensi dasar pekerjaan frontend. Menurut <a href=\"https://developer.mozilla.org/en-US/docs/Learn_web_development\" target=\"_blank\" rel=\"noopener\">MDN Web Docs, Learn web development</a>, HTML menyusun struktur dan makna konten, CSS mengatur tampilan dan tata letak, sedangkan JavaScript menambahkan interaksi seperti validasi formulir atau menu yang bisa dibuka tutup.",
        "Dalam PKL frontend developer di magang.web.id, ketiga kompetensi itu dipakai untuk merawat website katalog souvenir corporate. Tugas harian di halaman <a href=\"https://magang.web.id/program/rpl/\">program PKL RPL</a> mencakup merancang dan memotong layout landing page, memperbarui halaman katalog dengan struktur semantik yang ramah SEO, serta menguji formulir pemesanan."
      ],
      "subSections": [
        {
          "heading": "Contoh konkret HTML CSS JavaScript dan batas penerapannya",
          "paragraphs": [
            "Contoh HTML: menyusun heading H1 sampai H3 dan daftar spesifikasi paket seminar kit. Contoh CSS: membuat grid produk yang tetap rapi di layar sempit. Contoh JavaScript: menampilkan pesan wajib diisi ketika jumlah order kosong. Batasnya jelas: siswa PKL mengerjakan bagian yang disepakati pembimbing, bukan mengubah seluruh sistem website tanpa persetujuan."
          ]
        }
      ],
      "image": {
        "src": "/galeri/pkl-magang-jurusan-rpl-coding-website.webp",
        "alt": "Peserta PKL frontend developer jurusan RPL sedang coding website di CV. Saudagar Kaya Abadi Malang",
        "width": 1086,
        "height": 1448
      },
      "schemaDescription": "HTML menyusun struktur, CSS mengatur tampilan, dan JavaScript menambah interaksi; ketiganya dipakai untuk merawat website katalog."
    },
    {
      "id": "layout-responsif",
      "heading": "Bagaimana memeriksa layout responsif sebelum PKL frontend developer?",
      "paragraphs": [
        "Layout responsif adalah tata letak halaman yang menyesuaikan diri dengan lebar layar, sehingga konten tetap terbaca tanpa geser horizontal di ponsel, tablet, maupun desktop.",
        "Calon peserta perlu tahu ukuran layar yang menjadi acuan pengujian. Pada contoh <a href=\"https://magang.web.id/portofolio/prototipe-form-pendaftaran/\">proyek landing page katalog dan form order</a>, salah satu skenario uji adalah akses layar 375px dengan hasil yang diharapkan grid produk rapi tanpa geser horizontal.",
        "Sebelum mengajukan PKL, coba buka satu proyek sekolahmu di mode perangkat Chrome DevTools. Catat bagian yang rusak di layar sempit, lalu bawa catatan itu saat diskusi penempatan. Catatan seperti ini menunjukkan cara berpikir frontend yang lebih jelas daripada daftar kemampuan."
      ],
      "subSections": [
        {
          "heading": "Checklist bukti layout responsif",
          "paragraphs": [
            "Siapkan: (1) tangkapan layar versi ponsel dan desktop dari proyek yang sama, (2) daftar ukuran layar yang diuji, (3) catatan elemen yang perlu diperbaiki, seperti gambar melebar atau tombol terlalu kecil, dan (4) tautan repositori atau berkas proyek. Bukti ini membantu pembimbing menilai titik awal kemampuanmu."
          ]
        }
      ],
      "schemaDescription": "Layout responsif menyesuaikan tata letak dengan lebar layar; buktikan dengan tangkapan layar ponsel dan desktop serta catatan perbaikan."
    },
    {
      "id": "komponen-antarmuka",
      "heading": "Komponen antarmuka dalam konteks program PKL frontend developer",
      "paragraphs": [
        "Komponen antarmuka adalah bagian halaman yang bisa dipakai ulang, seperti header, kartu produk, tombol konsultasi, dan formulir, yang menentukan pengalaman pengunjung website bisnis.",
        "Komponen antarmuka penting untuk penempatan karena pekerjaan PKL frontend developer di website bisnis jarang dimulai dari halaman kosong. Peserta biasanya memperbarui komponen yang sudah ada, misalnya kartu produk tumbler, tote bag, seminar kit, atau gift box, lalu memastikan perubahan tidak merusak halaman lain.",
        "Tools yang tercantum di program RPL meliputi HTML5 dan CSS3, Astro, WordPress atau JavaScript, Git dan GitHub, Chrome DevTools, serta PageSpeed Insights. Kenali minimal nama dan fungsi tools tersebut sebelum hari pertama."
      ],
      "subSections": [
        {
          "heading": "Bagaimana membedakan data aktual dan contoh komponen antarmuka?",
          "paragraphs": [
            "Data aktual adalah komponen, tugas, dan tools yang tertulis di halaman program resmi atau disampaikan pembimbing. Contoh dalam artikel ini hanya gambaran cara membaca pekerjaan frontend. Jenis komponen yang benar-benar dikerjakan tetap mengikuti kebutuhan proyek pada periode PKL-mu."
          ]
        }
      ],
      "schemaDescription": "Komponen antarmuka seperti kartu produk dan formulir menentukan pengalaman pengunjung dan menjadi fokus pekerjaan frontend."
    },
    {
      "id": "uji-pada-ponsel",
      "heading": "Bagaimana menilai uji pada ponsel dalam PKL frontend developer?",
      "paragraphs": [
        "Uji pada ponsel adalah pemeriksaan tampilan dan fungsi halaman di layar ponsel, termasuk formulir, tombol WhatsApp, dan kecepatan muat, sebelum perubahan dianggap selesai.",
        "Website katalog corporate banyak dibuka calon klien dari ponsel, sehingga uji pada ponsel termasuk tugas harian peserta RPL. Contoh skenario di portofolio magang.web.id meliputi pesan wajib diisi saat jumlah order kosong dan pesan WhatsApp otomatis terisi nama paket ketika tombol minta penawaran diklik.",
        "Hasil uji sebaiknya ditulis dalam tabel sederhana berisi skenario, hasil yang diharapkan, dan hasil aktual. Format ini mudah diperiksa pembimbing dan bisa dipakai lagi untuk laporan PKL."
      ],
      "table": {
        "headers": [
          "Skenario uji",
          "Yang diperiksa"
        ],
        "rows": [
          [
            "Akses layar ponsel",
            "Grid dan teks rapi tanpa geser horizontal"
          ],
          [
            "Formulir dikirim kosong",
            "Pesan wajib diisi muncul"
          ],
          [
            "Tombol konsultasi diklik",
            "Tautan WhatsApp terbuka dengan pesan yang sesuai"
          ],
          [
            "Halaman dibuka pertama kali",
            "Kecepatan muat dicek dengan PageSpeed Insights"
          ]
        ]
      },
      "subSections": [
        {
          "heading": "Pihak yang bertanggung jawab atas uji pada ponsel",
          "paragraphs": [
            "Peserta PKL menjalankan skenario uji dan mencatat hasilnya. Pembimbing lapangan di Divisi Digital Marketing menentukan skenario prioritas dan memeriksa catatan. Guru pembimbing sekolah dapat meminta hasil uji sebagai bukti kegiatan dalam laporan PKL."
          ]
        }
      ],
      "schemaDescription": "Uji pada ponsel memeriksa tampilan, formulir, tombol WhatsApp, dan kecepatan muat sebelum perubahan dianggap selesai."
    },
    {
      "id": "review-kode",
      "heading": "Apa yang harus dikonfirmasi terkait review kode PKL frontend developer?",
      "paragraphs": [
        "Review kode adalah pemeriksaan perubahan kode oleh pembimbing sebelum dipakai di halaman yang tayang, untuk memastikan kode rapi, tidak merusak fitur lain, dan mudah dirawat.",
        "Sebelum memilih program, tanyakan bagaimana review kode dilakukan, misalnya lewat Git dan GitHub atau lewat pemeriksaan langsung bersama pembimbing. Review kode membuat peserta belajar dari koreksi nyata, bukan hanya menyelesaikan tugas. Hasil program RPL juga menyebut portofolio kode yang rapi untuk kebutuhan sidang PKL dan melamar kerja."
      ],
      "subSections": [
        {
          "heading": "Bagaimana menindaklanjuti review kode melalui kanal resmi?",
          "paragraphs": [
            "Ajukan pertanyaan tentang review kode saat mengisi formulir di halaman <a href=\"https://magang.web.id/daftar/\">pendaftaran PKL</a>. Kamu juga bisa <a href=\"https://wa.me/6283153086173\" target=\"_blank\" rel=\"noopener\">menanyakan alur review kode PKL RPL kepada admin magang.web.id lewat WhatsApp</a>. Simpan jawaban tertulis agar bisa diteruskan ke guru pembimbing sekolah."
          ]
        },
        {
          "heading": "Bukti yang diperiksa sebelum menetapkan penempatan",
          "paragraphs": [
            "Rujuk halaman <a href=\"https://magang.web.id/program/rpl/\">Magang dan PKL RPL di Malang</a> sebagai sumber resmi untuk tugas, tools, dan hasil program. Jangan menganggap divisi, jadwal, atau jenis proyek sudah pasti sebelum ada konfirmasi tertulis dari magang.web.id dan sekolah."
          ]
        }
      ],
      "schemaDescription": "Review kode memeriksa perubahan sebelum tayang; konfirmasikan alurnya melalui formulir pendaftaran atau WhatsApp resmi."
    }
  ],
  "faqId": "faq-pkl-frontend-developer",
  "faqHeading": "Pertanyaan seputar PKL frontend developer di Malang",
  "faqIntro": "Pertanyaan berikut sering muncul dari siswa RPL, PPLG, dan guru pembimbing yang menilai kesiapan PKL di bidang frontend.",
  "faqs": [
    [
      "Apakah PKL frontend developer wajib sudah mahir JavaScript?",
      "Tidak harus mahir. Peserta PKL frontend developer sebaiknya sudah memahami dasar HTML dan CSS, lalu bisa membaca JavaScript sederhana seperti validasi formulir. Kemampuan JavaScript akan berkembang lewat tugas nyata dan review kode. Bawa contoh proyek sekolah agar pembimbing dapat menilai titik awal kemampuanmu secara jujur."
    ],
    [
      "Apa saja tugas harian PKL frontend developer di magang.web.id?",
      "Tugas harian peserta RPL mencakup merancang dan memotong layout landing page, memperbarui halaman katalog produk dengan struktur semantik ramah SEO, menguji formulir pemesanan serta tombol WhatsApp di ponsel, dan mengaudit kecepatan halaman. Rincian tugas pada setiap periode tetap menyesuaikan kebutuhan proyek Divisi Digital Marketing saat itu."
    ],
    [
      "Tools apa yang perlu dikenal sebelum PKL frontend developer?",
      "Program RPL di magang.web.id mencantumkan HTML5 dan CSS3, Astro, WordPress atau JavaScript, Git dan GitHub, Chrome DevTools, serta PageSpeed Insights. Siswa tidak harus menguasai semuanya sebelum mulai. Namun, mengenal fungsi dasar setiap tools membuat diskusi penempatan dan minggu pertama PKL berjalan lebih lancar."
    ],
    [
      "Bagaimana cara membuktikan kemampuan layout responsif saat mendaftar?",
      "Siapkan tangkapan layar satu proyek dalam versi ponsel dan desktop, daftar ukuran layar yang sudah diuji, serta catatan bagian yang masih perlu diperbaiki. Sertakan tautan repositori bila ada. Bukti tersebut lebih mudah dinilai pembimbing dibanding pernyataan umum bahwa siswa sudah bisa membuat website responsif."
    ],
    [
      "Apakah hasil PKL frontend developer bisa dipakai untuk portofolio?",
      "Bisa, selama penggunaannya disepakati dengan pembimbing. Hasil yang tercantum di program RPL meliputi halaman landing page atau fitur katalog siap pakai, laporan pengujian responsivitas dan performa, serta portofolio kode yang rapi. Tanyakan bagian mana yang boleh ditampilkan publik sebelum memasukkannya ke portofolio pribadi atau laporan sekolah."
    ]
  ],
  "closingSection": {
    "id": "langkah-berikutnya",
    "heading": "Langkah berikutnya setelah menilai review kode",
    "paragraphs": [
      "Setelah dasar HTML CSS JavaScript, layout responsif, komponen antarmuka, uji pada ponsel, dan review kode jelas, PKL frontend developer siap diajukan sesuai kebutuhan sekolahmu.",
      "Ajukan kebutuhan spesifik: jurusan, periode PKL, jumlah siswa, dan target kompetensi dari sekolah. <a href=\"https://magang.web.id/program/rpl/\">Pelajari pilihan program PKL RPL untuk HTML CSS JavaScript</a>, bandingkan dengan <a href=\"https://magang.web.id/program/\">program magang lainnya</a>, lalu <a href=\"https://wa.me/6283153086173\" target=\"_blank\" rel=\"noopener\">diskusikan review kode dan penempatan dengan admin magang.web.id</a>."
    ],
    "schemaDescription": "Setelah kompetensi dan alur review kode jelas, ajukan PKL frontend developer lewat halaman program RPL atau WhatsApp resmi."
  },
  "related": [
    [
      "Magang dan PKL RPL di Malang",
      "/program/rpl/"
    ],
    [
      "Portofolio landing page katalog dan form order",
      "/portofolio/prototipe-form-pendaftaran/"
    ],
    [
      "Pilihan program magang",
      "/program/"
    ]
  ],
  "aboutName": "PKL frontend developer",
  "citations": [
    "https://magang.web.id/program/rpl/",
    "https://magang.web.id/portofolio/prototipe-form-pendaftaran/",
    "https://developer.mozilla.org/en-US/docs/Learn_web_development"
  ],
  "itemList": {
    "name": "Langkah menilai PKL frontend developer",
    "items": [
      "Periksa dasar HTML CSS JavaScript",
      "Uji layout responsif proyek sekolah",
      "Kenali komponen antarmuka yang dikerjakan",
      "Sepakati uji pada ponsel",
      "Konfirmasikan alur review kode"
    ]
  }
},
{
  "slug": "pkl-wordpress-malang",
  "category": "Panduan PKL",
  "title": "PKL WordPress Malang dan GitHub untuk Website Siswa RPL PPLG",
  "metaTitle": "PKL WordPress Malang dan GitHub untuk Website Siswa RPL PPLG",
  "description": "PKL WordPress Malang untuk siswa RPL perlu alur CMS, akses GitHub, dan dokumentasi yang jelas. Cek program RPL dan ajukan PKL lewat formulir.",
  "thumbnail": "/blog/pkl-wordpress-malang.webp",
  "thumbnailAlt": "Siswa RPL dan mentor membahas tampilan katalog CMS dan grafik cabang repositori di dua monitor, ilustrasi PKL WordPress Malang dan GitHub",
  "publishedAt": "22 Desember 2026",
  "datePublished": "2026-12-22T09:00:00+07:00",
  "dateModified": "2026-12-22T09:00:00+07:00",
  "readTime": "7 menit baca",
  "lead": "PKL WordPress Malang layak dipilih jika alur CMS, repositori versi, akses akun, dan dokumentasi perubahan sudah jelas sejak awal. Untuk menilai kesesuaian alur CMS dan repositori versi, periksa akses dan izin, sepakati target bersama pembimbing, serta konfirmasikan kebutuhan dokumentasi perubahan sebelum penempatan. Di Divisi Digital Marketing CV. Saudagar Kaya Abadi, peserta RPL bekerja pada lini website dengan perangkat seperti Astro, WordPress, JavaScript, serta Git dan GitHub, sehingga pilihan stack tetap dibicarakan bersama mentor.",
  "summaryBullets": [
    "Pahami alur CMS: siapa yang membuat draf, meninjau, dan menerbitkan halaman.",
    "Minta gambaran repositori versi, termasuk cabang kerja dan aturan pesan commit.",
    "Pastikan akses akun peserta PKL bersifat terbatas dan dicatat oleh mentor.",
    "Biasakan dokumentasi perubahan agar laporan PKL punya bukti kerja yang jelas.",
    "Sepakati stack bersama mentor sebelum menulis target di laporan sekolah."
  ],
  "sections": [
    {
      "id": "alur-cms",
      "heading": "Apa yang perlu diketahui tentang alur CMS saat PKL WordPress Malang?",
      "paragraphs": [
        "Alur CMS adalah urutan kerja konten di website, mulai dari draf, peninjauan, sampai terbit, sehingga peserta PKL tahu batas tugas dan siapa yang menyetujui perubahan.",
        "CMS (Content Management System) adalah sistem pengelola konten seperti WordPress yang memungkinkan halaman diperbarui tanpa menulis ulang seluruh kode. Dalam PKL WordPress Malang, siswa RPL atau PPLG biasanya tidak langsung menerbitkan halaman. Siswa menyusun draf, mentor meninjau, lalu halaman diterbitkan setelah isi dan tampilannya dicek.",
        "Di lini website Divisi Digital Marketing, contoh tugas yang tercantum di halaman <a href=\"https://magang.web.id/program/rpl/\">program PKL RPL</a> meliputi pembaruan halaman katalog produk dengan struktur heading yang rapi, pengujian formulir pemesanan, dan pengecekan tampilan responsif di ponsel. Tugas seperti ini cocok untuk belajar alur CMS karena setiap perubahan punya hasil yang bisa dilihat."
      ],
      "subSections": [
        {
          "heading": "Contoh konkret alur CMS dan batas penerapannya",
          "paragraphs": [
            "Contoh alur sederhana: siswa membuat draf halaman katalog tote bag, menambahkan gambar dengan teks alternatif, lalu meminta mentor meninjau. Mentor memeriksa judul, tautan, dan tampilan di ponsel sebelum halaman terbit. Contoh ini hanya ilustrasi. Alur aktual, termasuk siapa yang boleh menerbitkan, mengikuti arahan mentor di divisi."
          ]
        }
      ],
      "schemaDescription": "Alur CMS adalah urutan kerja konten dari draf, peninjauan, sampai terbit yang menentukan batas tugas peserta PKL."
    },
    {
      "id": "repositori-versi",
      "heading": "Bagaimana memeriksa repositori versi untuk PKL GitHub siswa SMK?",
      "paragraphs": [
        "Repositori versi adalah tempat menyimpan riwayat kode website, biasanya di Git dan GitHub, sehingga setiap perubahan peserta PKL tercatat, bisa ditinjau, dan bisa dibatalkan.",
        "Git adalah sistem kontrol versi yang mencatat perubahan berkas, sedangkan GitHub adalah layanan untuk menyimpan repositori Git secara daring dan bekerja bersama tim. Menurut <a href=\"https://docs.github.com/en\" target=\"_blank\" rel=\"noopener\">dokumentasi resmi GitHub</a>, alur kerja tim umumnya memakai branch (cabang kerja) dan pull request agar perubahan ditinjau sebelum digabungkan ke cabang utama.",
        "Untuk siswa PKL, hal yang perlu ditanyakan adalah apakah proyek website memakai repositori, apakah peserta bekerja di cabang sendiri, dan bagaimana format pesan commit yang diminta. Jawaban ini menentukan seberapa banyak bukti kerja yang bisa dimasukkan ke laporan PKL."
      ],
      "subSections": [
        {
          "heading": "Checklist bukti repositori versi",
          "paragraphs": [
            "Siapkan daftar berikut bersama mentor: (1) nama repositori atau proyek yang boleh disebut di laporan, (2) cabang kerja peserta, (3) contoh pesan commit yang disepakati, (4) cara meminta peninjauan perubahan, dan (5) bagian kode yang boleh ditampilkan di portofolio tanpa membuka data internal."
          ]
        }
      ],
      "schemaDescription": "Repositori versi di Git dan GitHub menyimpan riwayat kode sehingga perubahan peserta PKL tercatat dan bisa ditinjau."
    },
    {
      "id": "akses-izin",
      "heading": "Akses dan izin PKL dalam konteks program website",
      "paragraphs": [
        "Akses dan izin PKL menentukan akun, peran, dan bagian website yang boleh diubah peserta, sehingga pekerjaan siswa aman dan tidak mengganggu halaman yang dipakai pelanggan.",
        "WordPress mengenal beberapa peran pengguna, misalnya Contributor yang hanya bisa menulis draf dan Editor yang bisa menerbitkan. GitHub juga membedakan izin baca, tulis, dan admin pada repositori. Peserta PKL sebaiknya mendapat akses paling terbatas yang tetap cukup untuk menyelesaikan tugas.",
        "Akses akun juga terkait tanggung jawab. Jangan membagikan kata sandi ke teman, jangan memakai akun mentor, dan laporkan bila akses tidak lagi dibutuhkan setelah PKL selesai."
      ],
      "subSections": [
        {
          "heading": "Bagaimana membedakan data aktual dan contoh akses dan izin?",
          "paragraphs": [
            "Data aktual adalah peran dan izin yang benar-benar diberikan mentor pada akun peserta. Nama peran di artikel ini hanya contoh cara membaca izin. Tulis di laporan PKL peran yang sungguh dipakai, bukan peran yang diasumsikan, agar penilaian guru pembimbing sesuai kenyataan."
          ]
        }
      ],
      "schemaDescription": "Akses dan izin menentukan akun, peran, dan bagian website yang boleh diubah peserta PKL."
    },
    {
      "id": "dokumentasi-perubahan",
      "heading": "Bagaimana menilai dokumentasi perubahan PKL?",
      "paragraphs": [
        "Dokumentasi perubahan PKL adalah catatan singkat tentang apa yang diubah, alasannya, dan hasil ujinya, sehingga mentor mudah meninjau dan siswa punya bukti untuk laporan.",
        "Bentuk dokumentasi bisa berupa pesan commit yang jelas, catatan di logbook harian, atau tabel skenario uji. Contohnya ada di halaman <a href=\"https://magang.web.id/portofolio/\">portofolio peserta</a>, misalnya proyek landing page katalog seminar kit yang mencatat skenario uji formulir dan perbandingan kecepatan muat halaman.",
        "Dokumentasi yang baik menyebut halaman yang diubah, tanggal, alat yang dipakai, dan hasil pengecekan. Format ini membantu ketika siswa harus mempresentasikan pekerjaan di depan guru atau penguji sekolah."
      ],
      "subSections": [
        {
          "heading": "Pihak yang bertanggung jawab atas dokumentasi perubahan",
          "paragraphs": [
            "Peserta PKL menulis catatan perubahan setiap selesai mengerjakan tugas. Mentor divisi meninjau catatan dan memberi masukan teknis. Guru pembimbing sekolah memakai catatan tersebut sebagai bahan penilaian sesuai format laporan sekolah."
          ]
        }
      ],
      "schemaDescription": "Dokumentasi perubahan mencatat apa yang diubah, alasan, dan hasil uji sebagai bukti kerja PKL."
    },
    {
      "id": "pilihan-stack",
      "heading": "Apa yang harus dikonfirmasi terkait pilihan stack bersama mentor PKL?",
      "paragraphs": [
        "Pilihan stack bersama mentor PKL adalah kesepakatan perangkat dan teknologi yang dipakai selama penempatan, misalnya WordPress, Astro, JavaScript, dan GitHub, sesuai proyek yang sedang berjalan.",
        "Halaman program RPL mencantumkan perangkat seperti HTML5 dan CSS3, Astro, WordPress, JavaScript, Git dan GitHub, Chrome DevTools, serta PageSpeed Insights. Daftar ini bukan janji bahwa setiap peserta memakai semua perangkat. Penggunaan aktual mengikuti proyek yang tersedia pada periode PKL.",
        "Konfirmasikan tiga hal: perangkat utama yang akan dipakai, perangkat yang perlu dipelajari sebelum datang, dan target hasil yang realistis. Halaman program menyebut target seperti satu sampai dua halaman landing page atau fitur katalog produk siap pakai."
      ],
      "subSections": [
        {
          "heading": "Bagaimana menindaklanjuti pilihan stack bersama mentor melalui kanal resmi?",
          "paragraphs": [
            "Ajukan pertanyaan stack lewat formulir di halaman <a href=\"https://magang.web.id/daftar/\">pendaftaran PKL</a>, lalu sebutkan jurusan, periode, dan perangkat yang sudah dikuasai. Kamu juga bisa <a href=\"https://wa.me/6283153086173\" target=\"_blank\" rel=\"noopener\">bertanya soal pilihan stack PKL RPL ke admin magang.web.id</a>. Simpan jawaban tertulis untuk dilampirkan ke laporan sekolah."
          ]
        },
        {
          "heading": "Bukti yang diperiksa sebelum memilih program PKL RPL",
          "paragraphs": [
            "Rujuk halaman <a href=\"https://magang.web.id/program/rpl/\">Magang dan PKL RPL di Malang</a> sebagai sumber resmi. Jangan menganggap perangkat, proyek, atau penempatan divisi sudah pasti sebelum ada konfirmasi tertulis dari tim, karena kebutuhan proyek bisa berubah antarperiode."
          ]
        }
      ],
      "schemaDescription": "Pilihan stack disepakati bersama mentor sesuai proyek yang berjalan, bukan diasumsikan dari daftar perangkat."
    }
  ],
  "faqId": "faq-pkl-wordpress-malang",
  "faqHeading": "Pertanyaan seputar PKL WordPress Malang dan GitHub",
  "faqIntro": "Pertanyaan berikut sering muncul dari siswa RPL, PPLG, dan guru pembimbing yang menyiapkan PKL di bidang pengembangan website.",
  "faqs": [
    [
      "Apakah siswa PKL harus sudah mahir WordPress sebelum mendaftar?",
      "Tidak harus mahir. Halaman program RPL menyarankan siswa menyiapkan dasar HTML dan CSS serta contoh proyek web sekolah untuk diskusi penempatan awal. Pemahaman dasar tentang cara kerja CMS akan membantu, tetapi keterampilan WordPress yang lebih spesifik dipelajari bersama mentor sesuai proyek yang sedang berjalan pada periode PKL."
    ],
    [
      "Apakah peserta PKL RPL pasti memakai GitHub?",
      "Belum tentu. Git dan GitHub tercantum sebagai salah satu perangkat di program RPL, tetapi penggunaan aktual mengikuti proyek yang tersedia. Tanyakan langsung saat pendaftaran apakah proyek memakai repositori, lalu minta konfirmasi tertulis. Jika memakai GitHub, sepakati cabang kerja dan format pesan commit sejak minggu pertama."
    ],
    [
      "Apa bedanya WordPress dan GitHub dalam PKL pengembangan website?",
      "WordPress adalah CMS untuk mengelola isi dan halaman website lewat dasbor, sedangkan GitHub adalah layanan penyimpanan repositori Git untuk mencatat riwayat kode. Dalam satu proyek, WordPress dipakai untuk konten dan GitHub untuk kode tema atau situs statis. Siswa perlu tahu bagian mana yang diubah lewat dasbor dan bagian mana lewat kode."
    ],
    [
      "Bagaimana cara memasukkan pekerjaan WordPress dan GitHub ke laporan PKL?",
      "Gunakan dokumentasi perubahan sebagai bahan utama, misalnya logbook harian, pesan commit, tangkapan layar sebelum dan sesudah, serta tabel skenario uji. Minta izin mentor sebelum menampilkan kode atau data internal. Susun laporan sesuai format sekolah dan tunjukkan bagian yang dinilai pembimbing lapangan sejak awal kegiatan."
    ],
    [
      "Apakah siswa dari luar Malang bisa mengikuti PKL WordPress di Malang?",
      "Siswa dari luar Malang dapat mengajukan PKL selama sekolah memberi izin dan kuota pada periode tersebut tersedia. Kegiatan berlangsung di kantor Malang, sehingga tempat tinggal dan transportasi perlu diatur bersama sekolah dan orang tua. Kirim pengajuan lewat formulir pendaftaran agar tim dapat memeriksa ketersediaan mentor dan proyek."
    ]
  ],
  "closingSection": {
    "id": "langkah-berikutnya",
    "heading": "Langkah berikutnya setelah menilai pilihan stack bersama mentor",
    "paragraphs": [
      "Setelah alur CMS, repositori versi, akses akun, dan dokumentasi perubahan jelas, PKL WordPress Malang siap diajukan dengan target yang realistis dan bisa dibuktikan.",
      "Ajukan kebutuhan spesifikmu: jurusan, periode PKL, perangkat yang sudah dikuasai, dan format laporan sekolah. Pelajari pilihan program untuk alur CMS di halaman <a href=\"https://magang.web.id/program/rpl/\">program PKL RPL</a>, lihat contoh hasil di <a href=\"https://magang.web.id/portofolio/\">portofolio</a>, lalu <a href=\"https://magang.web.id/daftar/\">kirim pengajuan PKL lewat formulir pendaftaran</a> atau <a href=\"https://wa.me/6283153086173\" target=\"_blank\" rel=\"noopener\">diskusikan pilihan stack bersama mentor lewat admin magang.web.id</a>."
    ],
    "schemaDescription": "Setelah alur CMS, repositori, akses, dan dokumentasi jelas, ajukan PKL WordPress Malang lewat formulir resmi."
  },
  "related": [
    [
      "Program PKL RPL",
      "/program/rpl/"
    ],
    [
      "Portofolio peserta",
      "/portofolio/"
    ],
    [
      "Daftar magang dan PKL",
      "/daftar/"
    ]
  ],
  "aboutName": "PKL WordPress Malang",
  "citations": [
    "https://magang.web.id/program/rpl/",
    "https://docs.github.com/en",
    "https://magang.web.id/portofolio/"
  ],
  "itemList": {
    "name": "Langkah menilai PKL WordPress Malang dan GitHub",
    "items": [
      "Pahami alur CMS dari draf sampai terbit",
      "Periksa repositori versi dan cabang kerja",
      "Pastikan akses dan izin akun terbatas",
      "Biasakan dokumentasi perubahan",
      "Sepakati pilihan stack bersama mentor"
    ]
  }
},
{
  "slug": "magang-mahasiswa-untuk-konversi-sks",
  "category": "Magang Mahasiswa",
  "title": "Magang Mahasiswa untuk Konversi SKS Tanpa Salah Asumsi Prodi",
  "metaTitle": "Magang Mahasiswa untuk Konversi SKS Tanpa Salah Asumsi Prodi",
  "description": "Magang mahasiswa untuk konversi SKS perlu cocok dengan aturan prodi dan rubrik kampus. Siapkan dokumennya, lalu ajukan program magangmu di sini.",
  "thumbnail": "/blog/magang-mahasiswa-untuk-konversi-sks.webp",
  "thumbnailAlt": "Mahasiswa dan dosen pembimbing membahas tabel rencana kegiatan di samping prototipe robot, ilustrasi pengajuan magang mahasiswa untuk konversi SKS",
  "publishedAt": "20 Desember 2026",
  "datePublished": "2026-12-20T09:00:00+07:00",
  "dateModified": "2026-12-20T09:00:00+07:00",
  "readTime": "7 menit baca",
  "lead": "Bisa disesuaikan, tetapi tidak otomatis. Magang mahasiswa untuk konversi SKS bergantung pada aturan prodi, kesesuaian capaian pembelajaran, dan persetujuan tertulis kampus. Tempat magang membantu menyusun rencana kegiatan, jam belajar, dan bukti kerja, sedangkan keputusan jumlah SKS tetap berada di tangan program studi.",
  "summaryBullets": [
    "Minta aturan prodi tertulis tentang syarat konversi SKS sebelum memilih tempat magang.",
    "Catat jumlah SKS dan jam belajar yang diminta prodi, lalu sampaikan sejak pengajuan pertama.",
    "Petakan target capaian pembelajaran ke tugas nyata yang tersedia di tempat magang.",
    "Pahami rubrik akademik dan siapa yang mengisi setiap bagian penilaian.",
    "Anggap konversi SKS sah hanya setelah ada persetujuan tertulis dari kampus."
  ],
  "sections": [
    {
      "id": "aturan-prodi",
      "heading": "Apa yang perlu diketahui tentang aturan prodi magang mahasiswa untuk konversi SKS?",
      "paragraphs": [
        "Aturan prodi menentukan apakah magang bisa dikonversi, berapa SKS yang diakui, mata kuliah apa yang digantikan, dan dokumen apa yang wajib dikumpulkan mahasiswa.",
        "Setiap program studi menyusun pedoman magang sendiri, termasuk ketika kampus mengikuti kebijakan pembelajaran di luar program studi. Karena itu, langkah pertama magang mahasiswa untuk konversi SKS adalah meminta pedoman resmi dari koordinator magang atau ketua prodi, bukan mengandalkan cerita kakak tingkat atau pengalaman kampus lain.",
        "Hal yang perlu dicari di pedoman: syarat semester minimal, bidang yang diakui, durasi minimal, bentuk laporan, siapa pembimbing lapangan, serta mata kuliah yang dapat dikonversi. Jika salah satu poin belum tertulis, tanyakan langsung ke prodi sebelum mengirim pengajuan ke tempat magang."
      ],
      "subSections": [
        {
          "heading": "Contoh konkret aturan prodi dan batas penerapannya",
          "paragraphs": [
            "Misalnya pedoman prodi Teknik Informatika hanya mengakui magang di bidang pengembangan perangkat lunak. Mahasiswa prodi tersebut yang memilih magang konten media sosial berisiko tidak mendapat konversi penuh. Contoh ini hanya ilustrasi cara membaca batas aturan. Ketentuan aktual tetap mengikuti pedoman tertulis prodimu."
          ]
        }
      ],
      "schemaDescription": "Aturan prodi menentukan apakah magang bisa dikonversi, jumlah SKS yang diakui, dan dokumen yang wajib dikumpulkan."
    },
    {
      "id": "sks-jam-belajar",
      "heading": "Bagaimana memeriksa jumlah SKS dan jam belajar magang mahasiswa?",
      "paragraphs": [
        "Jumlah SKS dan jam belajar wajib diambil dari dokumen prodi, lalu dicocokkan dengan jadwal kegiatan harian yang benar-benar bisa disediakan tempat magang selama periode pengajuan.",
        "Setiap SKS di perguruan tinggi setara dengan sejumlah jam kegiatan, tetapi cara prodi menghitung jam magang bisa berbeda. Ada prodi yang menghitung dari hari hadir, ada yang dari logbook kegiatan, dan ada yang dari durasi minggu. Tanyakan rumus yang dipakai prodimu, lalu tuliskan angka resmi tersebut ketika mengisi formulir di halaman <a href=\"https://magang.web.id/daftar/\">pendaftaran magang</a>.",
        "Tempat magang kemudian menilai apakah jam belajar itu realistis untuk bidang dan mentor yang tersedia. Jika jam yang diminta prodi lebih panjang dari periode yang tersedia, diskusikan opsi menggeser tanggal mulai atau menambah durasi."
      ],
      "subSections": [
        {
          "heading": "Checklist bukti jumlah SKS dan jam belajar",
          "paragraphs": [
            "Sebelum mengajukan, siapkan: (1) dokumen prodi yang menyebut jumlah SKS dan jam belajar, (2) daftar mata kuliah yang akan dikonversi, (3) format logbook harian yang diminta kampus, misalnya <a href=\"https://magang.web.id/template/logbook-harian-magang.csv\">template logbook harian magang</a>, dan (4) tanggal mulai serta selesai yang disetujui dosen pembimbing."
          ]
        }
      ],
      "schemaDescription": "Jumlah SKS dan jam belajar diambil dari dokumen prodi lalu dicocokkan dengan jadwal kegiatan yang tersedia di tempat magang."
    },
    {
      "id": "target-capaian",
      "heading": "Target capaian magang mahasiswa dalam konteks program",
      "paragraphs": [
        "Target capaian magang adalah kemampuan yang harus dibuktikan mahasiswa selama magang, dan menjadi dasar prodi menilai apakah kegiatan lapangan layak menggantikan mata kuliah tertentu.",
        "Target capaian penting untuk penempatan karena tempat magang perlu memberi tugas yang menghasilkan bukti sesuai capaian tersebut. Contohnya, jika capaian prodi menuntut kemampuan merancang antarmuka, mahasiswa perlu ditempatkan pada proyek desain atau pengembangan web, bukan hanya tugas administratif.",
        "Bandingkan daftar capaian dari prodi dengan bidang yang tercantum di halaman <a href=\"https://magang.web.id/tempat-magang-malang/\">Magang Mahasiswa Malang</a>. Pilih bidang yang paling banyak menutup capaian, lalu sebutkan capaian utama dalam pesan pengajuan agar tim dapat menyusun rencana kegiatan yang sesuai."
      ],
      "subSections": [
        {
          "heading": "Bagaimana membedakan data aktual dan contoh target capaian?",
          "paragraphs": [
            "Data aktual adalah rumusan capaian yang tertulis di pedoman prodi atau rencana pembelajaran semester. Contoh dalam artikel ini hanya gambaran cara memetakan capaian ke tugas. Jangan menulis target capaian sendiri di proposal tanpa persetujuan dosen pembimbing, karena rubrik penilaian kampus mengacu pada rumusan resmi."
          ]
        }
      ],
      "schemaDescription": "Target capaian magang menjadi dasar prodi menilai apakah kegiatan lapangan layak menggantikan mata kuliah."
    },
    {
      "id": "rubrik-akademik",
      "heading": "Bagaimana menilai rubrik akademik magang mahasiswa?",
      "paragraphs": [
        "Rubrik akademik magang adalah lembar penilaian kampus yang menjelaskan aspek yang dinilai, bobot nilai, dan pihak pengisi, sehingga perlu dipahami sebelum magang dimulai.",
        "Rubrik umumnya memuat penilaian dari pembimbing lapangan, penilaian laporan, dan presentasi atau ujian magang. Minta salinan rubrik dari prodi, lalu tunjukkan bagian yang harus diisi pembimbing lapangan kepada tempat magang sejak awal. Dengan begitu, mentor tahu aspek apa yang perlu diamati selama mahasiswa bekerja.",
        "Untuk laporan akhir, gunakan susunan dari prodi. Bila prodi belum memberi format, <a href=\"https://magang.web.id/template/kerangka-laporan-magang.md\">kerangka laporan magang</a> bisa menjadi titik awal yang kemudian disesuaikan dengan rubrik kampus."
      ],
      "subSections": [
        {
          "heading": "Pihak yang bertanggung jawab atas rubrik akademik",
          "paragraphs": [
            "Prodi menyusun dan menetapkan rubrik. Dosen pembimbing menilai laporan dan memastikan capaian terpenuhi. Pembimbing lapangan di tempat magang mengisi penilaian kinerja harian sesuai bagian yang ditugaskan. Mahasiswa bertanggung jawab menyiapkan logbook dan bukti kerja agar setiap penilai punya dasar yang jelas."
          ]
        }
      ],
      "schemaDescription": "Rubrik akademik menjelaskan aspek, bobot, dan pengisi penilaian magang sehingga perlu dipahami sebelum magang dimulai."
    },
    {
      "id": "persetujuan-tertulis",
      "heading": "Apa yang harus dikonfirmasi terkait persetujuan tertulis kampus?",
      "paragraphs": [
        "Persetujuan tertulis kampus adalah dokumen resmi prodi yang menyatakan tempat, bidang, periode, dan jumlah SKS magang diakui, sehingga wajib ada sebelum magang dimulai.",
        "Tempat magang dapat memberi konfirmasi ketersediaan, surat penerimaan, dan gambaran kegiatan. Namun, tempat magang tidak bisa menjamin konversi SKS karena keputusan tersebut sepenuhnya milik kampus. Pastikan persetujuan tertulis menyebut nama tempat magang, bidang, tanggal, dan mata kuliah yang dikonversi."
      ],
      "subSections": [
        {
          "heading": "Bagaimana menindaklanjuti persetujuan tertulis kampus melalui kanal resmi?",
          "paragraphs": [
            "Kirim pengajuan lewat formulir di halaman <a href=\"https://magang.web.id/daftar/\">daftar magang</a>, lalu lampirkan aturan prodi dan target SKS. Kamu juga bisa <a href=\"https://wa.me/6283153086173\" target=\"_blank\" rel=\"noopener\">mendiskusikan kebutuhan konversi SKS dengan admin magang.web.id lewat WhatsApp</a>. Teruskan jawaban tertulis dari tempat magang ke koordinator kampus untuk diproses."
          ]
        },
        {
          "heading": "Bukti yang diperiksa sebelum menetapkan penempatan",
          "paragraphs": [
            "Rujuk halaman <a href=\"https://magang.web.id/tempat-magang-malang/\">Magang Mahasiswa Malang</a> sebagai sumber resmi dan baca <a href=\"https://magang.web.id/syarat-ketentuan/\">syarat dan ketentuan</a>. Jangan menganggap jumlah SKS, mata kuliah konversi, atau penempatan sudah pasti sebelum prodi dan tempat magang sama-sama memberi konfirmasi tertulis."
          ]
        }
      ],
      "schemaDescription": "Persetujuan tertulis kampus menyatakan tempat, bidang, periode, dan SKS magang diakui, dan wajib ada sebelum magang dimulai."
    },
    {
      "id": "pertanyaan-sebelum-mengajukan",
      "heading": "Pertanyaan sebelum mengajukan program magang konversi SKS",
      "paragraphs": [
        "Sebelum mengajukan, pastikan bidang, durasi, jam belajar, rubrik, dan persetujuan prodi sudah jelas agar tempat magang dapat menilai kecocokan program dengan target SKS.",
        "Jawab pertanyaan berikut secara tertulis: bidang apa yang diakui prodi, berapa minggu durasi minimal, berapa jam belajar yang harus tercatat, siapa pembimbing lapangan, dan dokumen apa yang harus ditandatangani tempat magang. Jawaban tersebut mempercepat diskusi karena tim dapat langsung memeriksa ketersediaan mentor dan proyek."
      ],
      "subSections": [
        {
          "heading": "Apakah program dapat disesuaikan dengan target SKS kampus?",
          "paragraphs": [
            "Program dapat disesuaikan dengan target SKS kampus selama bidang, jadwal, dan kapasitas mentor tersedia pada periode yang diajukan. Penyesuaian biasanya mencakup rencana kegiatan, durasi, dan format bukti kerja. Sampaikan angka resmi dari prodi agar penyesuaian dibahas berdasarkan data, bukan perkiraan. <a href=\"https://magang.web.id/program/\">Lihat pilihan program magang</a> sebagai bahan diskusi."
          ]
        }
      ],
      "schemaDescription": "Bidang, durasi, jam belajar, rubrik, dan persetujuan prodi perlu jelas sebelum program magang konversi SKS diajukan."
    }
  ],
  "faqId": "faq-konversi-sks-magang",
  "faqHeading": "Pertanyaan seputar magang mahasiswa untuk konversi SKS",
  "faqIntro": "Pertanyaan berikut sering diajukan mahasiswa, dosen pembimbing, dan koordinator magang ketika menyiapkan magang yang akan dikonversi ke SKS.",
  "faqs": [
    [
      "Apakah tempat magang bisa menjamin konversi SKS?",
      "Tidak. Tempat magang hanya dapat memberi konfirmasi ketersediaan, surat penerimaan, rencana kegiatan, dan penilaian pembimbing lapangan. Keputusan jumlah SKS dan mata kuliah yang dikonversi sepenuhnya berada di tangan program studi. Karena itu, persetujuan tertulis dari kampus wajib dikantongi sebelum mahasiswa menganggap konversi SKS sudah pasti berlaku."
    ],
    [
      "Berapa jumlah SKS yang bisa dikonversi dari magang?",
      "Jumlah SKS yang bisa dikonversi ditetapkan oleh pedoman masing-masing program studi dan dapat berbeda antarkampus. Artikel ini tidak menyebut angka tertentu karena angka tersebut wajib berasal dari dokumen resmi prodimu. Mintalah pedoman tertulis dari koordinator magang, lalu sampaikan angka resmi itu ketika mengajukan program ke tempat magang."
    ],
    [
      "Dokumen apa yang perlu dibawa saat mengajukan magang untuk konversi SKS?",
      "Siapkan CV, surat pengantar kampus, pedoman atau aturan prodi tentang konversi, daftar mata kuliah yang dikonversi, rubrik penilaian, dan format logbook. Portofolio disarankan bila relevan dengan bidang. Dokumen lengkap membantu tempat magang menilai apakah jam belajar, target capaian, dan tugas yang tersedia sesuai kebutuhan prodi."
    ],
    [
      "Siapa yang mengisi penilaian magang untuk konversi SKS?",
      "Penilaian biasanya dibagi antara pembimbing lapangan di tempat magang dan dosen pembimbing di kampus. Pembimbing lapangan menilai kinerja dan sikap kerja, sedangkan dosen menilai laporan dan capaian akademik. Pembagian pasti mengikuti rubrik prodi, sehingga rubrik tersebut sebaiknya diserahkan ke tempat magang sejak minggu pertama kegiatan."
    ],
    [
      "Bagaimana jika jam belajar yang diminta prodi lebih panjang dari periode magang?",
      "Diskusikan opsi menggeser tanggal mulai, memperpanjang durasi, atau menyesuaikan jadwal harian dengan tempat magang dan dosen pembimbing. Pilih opsi yang tetap memenuhi aturan prodi dan kapasitas mentor. Setelah ada kesepakatan baru, minta konfirmasi tertulis dari kedua pihak sebelum memperbarui pengajuan resmi ke kampus."
    ]
  ],
  "closingSection": {
    "id": "langkah-berikutnya",
    "heading": "Langkah berikutnya setelah menilai persetujuan tertulis kampus",
    "paragraphs": [
      "Setelah aturan prodi, jam belajar, target capaian, rubrik, dan persetujuan tertulis jelas, magang mahasiswa untuk konversi SKS siap diajukan secara resmi ke tempat magang.",
      "Ajukan kebutuhan spesifikmu: jurusan, bidang, periode, jumlah SKS, dan jam belajar resmi dari prodi. Pelajari pilihan di halaman <a href=\"https://magang.web.id/tempat-magang-malang/\">Magang Mahasiswa Malang</a>, lalu <a href=\"https://magang.web.id/daftar/\">ajukan aturan prodi lewat formulir pendaftaran</a> atau <a href=\"https://wa.me/6283153086173\" target=\"_blank\" rel=\"noopener\">diskusikan persetujuan tertulis kampus dengan admin magang.web.id</a>."
    ],
    "schemaDescription": "Setelah aturan prodi, jam belajar, capaian, rubrik, dan persetujuan tertulis jelas, ajukan magang konversi SKS lewat formulir resmi."
  },
  "related": [
    [
      "Magang Mahasiswa Malang",
      "/tempat-magang-malang/"
    ],
    [
      "Daftar magang dan PKL",
      "/daftar/"
    ],
    [
      "Kerangka laporan magang",
      "/template/kerangka-laporan-magang.md"
    ]
  ],
  "aboutName": "Magang mahasiswa untuk konversi SKS",
  "citations": [
    "https://repositori.kemendikdasmen.go.id/34870/",
    "https://magang.web.id/tempat-magang-malang/",
    "https://magang.web.id/daftar/"
  ],
  "itemList": {
    "name": "Langkah mengajukan magang mahasiswa untuk konversi SKS",
    "items": [
      "Minta aturan prodi tertulis tentang konversi SKS",
      "Catat jumlah SKS dan jam belajar resmi",
      "Petakan target capaian ke tugas magang",
      "Pahami rubrik akademik dan pengisinya",
      "Kantongi persetujuan tertulis kampus"
    ]
  }
},
{
  "slug": "pendaftaran-magang-mahasiswa-malang-2027",
  "category": "Magang Mahasiswa",
  "title": "Pendaftaran Magang Mahasiswa Malang 2027 dan Kalender Kampus",
  "metaTitle": "Pendaftaran Magang Mahasiswa Malang 2027 dan Kalender Kampus",
  "description": "Pendaftaran magang mahasiswa Malang 2027 perlu selaras dengan tenggat kampus. Siapkan CV, usulkan periode, lalu cek ketersediaan lewat formulir.",
  "thumbnail": "/blog/pendaftaran-magang-mahasiswa-malang-2027.webp",
  "thumbnailAlt": "Mahasiswa memeriksa berkas portofolio di samping kalender meja bersama pembimbing, ilustrasi persiapan pendaftaran magang mahasiswa Malang 2027",
  "publishedAt": "20 Desember 2026",
  "datePublished": "2026-12-20T08:00:00+07:00",
  "dateModified": "2026-12-20T08:00:00+07:00",
  "readTime": "7 menit baca",
  "lead": "Pendaftaran magang mahasiswa Malang 2027 paling aman dimulai dari kalender kampus. Catat tenggat prodi, pilih program yang sesuai jurusan, siapkan CV dan portofolio, usulkan rentang periode, lalu tunggu konfirmasi ketersediaan tertulis dari tempat magang sebelum menyerahkan berkas ke kampus.",
  "summaryBullets": [
    "Catat tenggat kampus: batas pengajuan, mulai magang, dan pengumpulan laporan.",
    "Pilih program magang yang sesuai jurusan dan capaian pembelajaran prodi.",
    "Siapkan CV, surat pengantar kampus, dan portofolio bila relevan.",
    "Usulkan periode magang dalam rentang tanggal yang realistis.",
    "Anggap penempatan pasti hanya setelah ada konfirmasi ketersediaan tertulis."
  ],
  "sections": [
    {
      "id": "tenggat-kampus",
      "heading": "Apa yang perlu diketahui tentang tenggat kampus untuk pendaftaran magang mahasiswa Malang 2027?",
      "paragraphs": [
        "Tenggat kampus adalah batas waktu dari prodi untuk mengajukan, memulai, dan melaporkan magang, sehingga pendaftaran ke tempat magang harus disusun mundur dari tanggal tersebut.",
        "Setiap kampus dan program studi menetapkan kalender magang sendiri. Ada prodi yang meminta pengajuan satu semester sebelumnya, ada yang hanya mensyaratkan surat penerimaan sebelum perkuliahan dimulai. Karena itu, langkah pertama pendaftaran magang mahasiswa Malang 2027 adalah meminta kalender resmi dari koordinator magang atau CDC kampus, bukan menebak dari pengalaman angkatan sebelumnya.",
        "Tuliskan minimal tiga tanggal: batas pengajuan berkas ke prodi, tanggal paling awal magang boleh dimulai, dan batas pengumpulan laporan. Dari tiga tanggal itu kamu bisa menentukan kapan harus menghubungi tempat magang agar konfirmasi diterima sebelum tenggat prodi."
      ],
      "subSections": [
        {
          "heading": "Contoh konkret tenggat kampus dan batas penerapannya",
          "paragraphs": [
            "Misalnya prodi meminta surat penerimaan paling lambat akhir Januari 2027 untuk magang yang dimulai Februari. Artinya pengajuan ke tempat magang sebaiknya dikirim beberapa minggu sebelumnya agar ada waktu untuk konfirmasi. Contoh ini hanya ilustrasi cara menghitung mundur. Tanggal aktualmu tetap mengikuti kalender resmi kampus."
          ]
        }
      ],
      "schemaDescription": "Tenggat kampus menentukan kapan pendaftaran magang dikirim, sehingga jadwal pengajuan perlu dihitung mundur dari kalender prodi."
    },
    {
      "id": "pilih-program",
      "heading": "Bagaimana memeriksa pilihan program magang mahasiswa?",
      "paragraphs": [
        "Program magang yang tepat adalah bidang yang sesuai jurusan, capaian pembelajaran prodi, dan proyek yang benar-benar tersedia di tempat magang pada periode pengajuanmu.",
        "Baca pedoman magang dari prodi, lalu bandingkan dengan bidang yang tercantum di halaman <a href=\"https://magang.web.id/tempat-magang-malang/\">Magang Mahasiswa Malang</a>. Halaman tersebut menjelaskan contoh pekerjaan mahasiswa, pilihan bidang, dan hal yang perlu dikonfirmasi sebelum mengajukan. Pilih satu bidang utama dan satu cadangan agar diskusi kuota lebih mudah."
      ],
      "subSections": [
        {
          "heading": "Checklist bukti pilih program",
          "paragraphs": [
            "Sebelum memilih, pastikan kamu memegang: (1) pedoman atau capaian pembelajaran magang dari prodi, (2) daftar mata kuliah yang relevan dengan bidang pilihan, (3) gambaran proyek di halaman <a href=\"https://magang.web.id/program/\">program magang</a>, dan (4) catatan dosen pembimbing tentang bidang yang disetujui."
          ]
        }
      ],
      "schemaDescription": "Program magang dipilih berdasarkan jurusan, capaian pembelajaran prodi, dan proyek yang tersedia pada periode pengajuan."
    },
    {
      "id": "cv-portofolio",
      "heading": "CV dan portofolio magang mahasiswa dalam konteks program",
      "paragraphs": [
        "CV dan portofolio membantu tempat magang menilai kesiapan dan menempatkan mahasiswa pada proyek yang sesuai, sehingga isinya perlu relevan dengan bidang yang diajukan.",
        "Halaman <a href=\"https://magang.web.id/daftar/\">pendaftaran magang</a> menyebutkan bahwa mahasiswa bisa menyiapkan CV, surat pengantar kampus, serta portofolio jika relevan. Untuk bidang web, desain, atau konten, pilih dua sampai tiga karya terbaik dan jelaskan peranmu di setiap karya. Untuk bidang administrasi atau pemasaran, tugas kuliah berupa laporan, riset, atau presentasi juga bisa menjadi bukti kemampuan."
      ],
      "subSections": [
        {
          "heading": "Bagaimana membedakan data aktual dan contoh CV dan portofolio?",
          "paragraphs": [
            "Data aktual adalah karya dan pengalaman yang benar-benar kamu kerjakan, lengkap dengan konteks dan kontribusimu. Contoh format dari internet hanya panduan susunan. Jangan mencantumkan keterampilan atau proyek yang belum pernah kamu kerjakan, karena tempat magang akan menyesuaikan tugas berdasarkan isi CV tersebut."
          ]
        }
      ],
      "schemaDescription": "CV dan portofolio yang relevan dengan bidang pilihan membantu tempat magang menilai kesiapan dan menentukan proyek mahasiswa."
    },
    {
      "id": "usulkan-periode",
      "heading": "Bagaimana menilai usulan periode magang mahasiswa?",
      "paragraphs": [
        "Usulan periode magang yang baik berupa rentang tanggal mulai dan selesai yang sesuai kalender kampus, durasi wajib prodi, dan jadwal kuliah yang masih berjalan.",
        "Formulir di halaman pendaftaran meminta rencana periode, misalnya rentang tanggal mulai sampai selesai. Tuliskan rentang yang realistis, termasuk ruang untuk ujian, bimbingan, atau kegiatan kampus lain. Jika kampus mewajibkan durasi tertentu untuk konversi SKS, sebutkan durasi itu sejak pesan pertama agar tim dapat menilai kecocokan jadwal."
      ],
      "subSections": [
        {
          "heading": "Pihak yang bertanggung jawab atas usulan periode",
          "paragraphs": [
            "Mahasiswa menyusun usulan periode. Dosen pembimbing atau koordinator magang memastikan periode sesuai aturan prodi. CDC atau ketua prodi menerbitkan surat pengantar. Tempat magang memeriksa kapasitas mentor dan menjawab apakah periode tersebut tersedia atau perlu disesuaikan."
          ]
        }
      ],
      "schemaDescription": "Usulan periode magang berupa rentang tanggal realistis yang sesuai kalender kampus, durasi wajib, dan jadwal kuliah."
    },
    {
      "id": "konfirmasi-ketersediaan",
      "heading": "Apa yang harus dikonfirmasi terkait ketersediaan magang mahasiswa?",
      "paragraphs": [
        "Konfirmasi ketersediaan adalah jawaban tertulis tempat magang tentang kuota, bidang, dan periode, yang wajib diterima sebelum mahasiswa menyerahkan rencana magang ke kampus.",
        "Ketersediaan setiap bidang berbeda dari bulan ke bulan, sehingga kuota tidak bisa dianggap pasti hanya dari informasi umum. Tanyakan bidang yang tersedia, tanggal mulai yang memungkinkan, dokumen yang diminta, dan prosedur surat penerimaan. Simpan jawaban tersebut sebagai lampiran untuk koordinator magang di kampus."
      ],
      "subSections": [
        {
          "heading": "Bagaimana menindaklanjuti konfirmasi ketersediaan melalui kanal resmi?",
          "paragraphs": [
            "Isi formulir di halaman <a href=\"https://magang.web.id/daftar/\">daftar magang</a>, yang akan menyiapkan pesan untuk mengecek kuota dan jadwal. Kamu juga bisa <a href=\"https://wa.me/6283153086173\" target=\"_blank\" rel=\"noopener\">menanyakan ketersediaan magang mahasiswa kepada admin magang.web.id lewat WhatsApp</a>. Gunakan hanya kanal yang tercantum di situs resmi."
          ]
        },
        {
          "heading": "Bukti yang diperiksa sebelum menetapkan penempatan",
          "paragraphs": [
            "Rujuk halaman <a href=\"https://magang.web.id/tempat-magang-malang/\">Magang Mahasiswa Malang</a> sebagai sumber resmi dan baca <a href=\"https://magang.web.id/syarat-ketentuan/\">syarat dan ketentuan</a> sebelum mengirim berkas. Jangan menganggap periode, bidang, atau surat penerimaan sudah pasti sebelum ada konfirmasi tertulis dari tempat magang."
          ]
        }
      ],
      "schemaDescription": "Konfirmasi ketersediaan berupa jawaban tertulis tentang kuota, bidang, dan periode sebelum rencana magang diserahkan ke kampus."
    }
  ],
  "faqId": "faq-pendaftaran-magang-2027",
  "faqHeading": "Pertanyaan seputar pendaftaran magang mahasiswa Malang 2027",
  "faqIntro": "Pertanyaan berikut sering diajukan mahasiswa, dosen pembimbing, dan koordinator magang saat menyiapkan pendaftaran untuk tahun 2027.",
  "faqs": [
    [
      "Kapan pendaftaran magang mahasiswa Malang 2027 sebaiknya dimulai?",
      "Mulailah setelah kamu memegang kalender magang resmi dari prodi. Hitung mundur dari batas pengajuan surat penerimaan, lalu sisihkan beberapa minggu untuk menunggu konfirmasi ketersediaan. Pengajuan yang lebih awal memberi waktu bagi tempat magang memeriksa kapasitas mentor dan bagi kamu menyiapkan bidang cadangan bila diperlukan."
    ],
    [
      "Dokumen apa yang perlu disiapkan mahasiswa saat mendaftar magang?",
      "Halaman pendaftaran magang.web.id menyebutkan CV, surat pengantar kampus, dan portofolio jika relevan. Tambahkan pedoman magang dari prodi bila ada ketentuan konversi SKS. Sebelum mengirim berkas, konfirmasikan kembali dokumen yang diminta kepada tim agar tidak ada berkas yang tertinggal atau perlu dikirim ulang di kemudian hari."
    ],
    [
      "Apakah semua bidang magang tersedia setiap bulan?",
      "Tidak selalu. Ketersediaan setiap bidang perlu dikonfirmasi langsung karena kuota dan kapasitas mentor berubah sesuai periode. Kirim tanggal mulai, target durasi, jurusan, dan bidang pilihan ketika mengecek kuota. Siapkan satu bidang cadangan agar pengajuan tetap berjalan jika bidang utama sudah penuh pada periode tersebut."
    ],
    [
      "Apakah mahasiswa wajib punya portofolio untuk mendaftar magang?",
      "Portofolio disarankan jika relevan dengan bidang yang diajukan, misalnya web, desain, atau konten. Untuk bidang lain, tugas kuliah berupa laporan atau riset bisa menunjukkan kemampuanmu. Jelaskan peran dan kontribusimu di setiap karya agar tempat magang dapat menilai kesiapan dan menyesuaikan proyek dengan kemampuan yang ingin dikembangkan."
    ],
    [
      "Bagaimana jika periode yang diusulkan tidak tersedia?",
      "Minta alternatif tanggal mulai atau bidang lain yang masih tersedia, lalu bawa jawaban tertulis tersebut ke dosen pembimbing. Selama periode baru masih memenuhi durasi dan tenggat prodi, pengajuan biasanya bisa disesuaikan. Jangan mengirim surat ke kampus sebelum periode pengganti disepakati oleh tempat magang dan pembimbing."
    ]
  ],
  "closingSection": {
    "id": "langkah-berikutnya",
    "heading": "Langkah berikutnya setelah menilai konfirmasi ketersediaan",
    "paragraphs": [
      "Setelah tenggat kampus, program, CV, periode, dan ketersediaan jelas, pendaftaran magang mahasiswa Malang 2027 siap diajukan secara resmi.",
      "Ajukan kebutuhan spesifikmu: jurusan, bidang, rentang periode, dan tenggat kampus. Pelajari pilihan di halaman <a href=\"https://magang.web.id/tempat-magang-malang/\">Magang Mahasiswa Malang</a>, baca <a href=\"https://magang.web.id/syarat-ketentuan/\">syarat dan ketentuan</a>, lalu <a href=\"https://magang.web.id/daftar/\">isi formulir pendaftaran</a> atau <a href=\"https://wa.me/6283153086173\" target=\"_blank\" rel=\"noopener\">diskusikan tenggat kampus dan ketersediaan dengan admin magang.web.id</a>."
    ],
    "schemaDescription": "Setelah tenggat, program, CV, periode, dan ketersediaan jelas, ajukan pendaftaran magang melalui formulir resmi."
  },
  "related": [
    [
      "Magang Mahasiswa Malang",
      "/tempat-magang-malang/"
    ],
    [
      "Daftar magang dan PKL",
      "/daftar/"
    ],
    [
      "Syarat dan ketentuan",
      "/syarat-ketentuan/"
    ]
  ],
  "aboutName": "Pendaftaran magang mahasiswa Malang 2027",
  "citations": [
    "https://repositori.kemendikdasmen.go.id/34870/",
    "https://magang.web.id/tempat-magang-malang/",
    "https://magang.web.id/daftar/"
  ],
  "itemList": {
    "name": "Langkah pendaftaran magang mahasiswa Malang 2027",
    "items": [
      "Catat tenggat kampus dari prodi",
      "Pilih program magang sesuai jurusan",
      "Siapkan CV dan portofolio yang relevan",
      "Usulkan periode magang yang realistis",
      "Tunggu konfirmasi ketersediaan tertulis"
    ]
  }
},
{
  "slug": "tempat-magang-mahasiswa-semester-akhir",
  "category": "Magang Mahasiswa",
  "title": "Tempat Magang Mahasiswa Semester Akhir Sesuai Jadwal Skripsi",
  "metaTitle": "Tempat Magang Mahasiswa Semester Akhir Sesuai Jadwal Skripsi",
  "description": "Tempat magang mahasiswa semester akhir perlu selaras dengan skripsi dan izin pembimbing. Cek fleksibilitasnya, lalu ajukan program magangmu.",
  "thumbnail": "/blog/tempat-magang-mahasiswa-semester-akhir.webp",
  "thumbnailAlt": "Mahasiswi dan dosen pembimbing menyusun jadwal di buku kalender, ilustrasi perencanaan tempat magang mahasiswa semester akhir bersama tugas akhir",
  "publishedAt": "19 Desember 2026",
  "datePublished": "2026-12-19T09:00:00+07:00",
  "dateModified": "2026-12-19T09:00:00+07:00",
  "readTime": "7 menit baca",
  "lead": "Bisa. Tempat magang mahasiswa semester akhir di Malang umumnya tetap menerima pengajuan, asalkan jadwal magang, target proyek, dan tenggat tugas akhir sudah dibicarakan dengan dosen pembimbing sebelum surat pengajuan dikirim ke perusahaan.",
  "summaryBullets": [
    "Petakan beban skripsi per bulan sebelum memilih periode magang.",
    "Tuliskan target akademik magang yang diminta kampus, misalnya SKS, laporan, atau data penelitian.",
    "Tanyakan fleksibilitas jadwal untuk bimbingan dan seminar secara tertulis sejak awal.",
    "Rencanakan laporan magang sejak minggu pertama agar tidak bertumpuk dengan naskah skripsi.",
    "Kantongi persetujuan pembimbing sebelum menerima konfirmasi penempatan."
  ],
  "sections": [
    {
      "id": "beban-skripsi",
      "heading": "Apa yang perlu diketahui tentang beban skripsi saat magang?",
      "paragraphs": [
        "Mahasiswa semester akhir sebaiknya menyepakati jadwal magang, target proyek, dan kewajiban tugas akhir bersama dosen sebelum mengajukan penempatan ke perusahaan.",
        "Beban skripsi pada semester akhir biasanya mencakup bimbingan rutin, revisi bab, pengambilan data, dan seminar proposal atau hasil. Semua kegiatan itu punya tenggat dari kampus. Saat mencari tempat magang mahasiswa semester akhir, mulailah dengan menuliskan tenggat tersebut per bulan, lalu bandingkan dengan periode magang yang ingin kamu ajukan. Dengan cara ini kamu tahu bulan mana yang aman untuk magang penuh dan bulan mana yang perlu ruang bimbingan."
      ],
      "subSections": [
        {
          "heading": "Contoh konkret beban skripsi dan batas penerapannya",
          "paragraphs": [
            "Misalnya kamu dijadwalkan seminar proposal pada bulan kedua magang. Artinya ada beberapa hari yang perlu dikosongkan untuk persiapan dan presentasi. Contoh ini hanya ilustrasi cara memetakan beban. Jadwal aktualmu tetap mengikuti kalender akademik kampus dan kesepakatan dengan tempat magang."
          ]
        }
      ],
      "schemaDescription": "Beban skripsi semester akhir perlu dipetakan per bulan sebelum memilih periode magang agar bimbingan dan seminar tidak bertabrakan."
    },
    {
      "id": "target-akademik",
      "heading": "Bagaimana memeriksa target akademik magang mahasiswa?",
      "paragraphs": [
        "Target akademik magang adalah capaian yang diminta kampus, seperti konversi SKS, laporan magang, atau data pendukung penelitian, yang harus jelas sebelum penempatan disepakati.",
        "Baca pedoman magang dari program studi, lalu cocokkan dengan gambaran posisi di halaman <a href=\"https://magang.web.id/tempat-magang-malang/\">Magang Mahasiswa Malang</a>. Jika topik skripsi berkaitan dengan pekerjaan di tempat magang, sampaikan sejak awal agar tim bisa menjawab apakah data atau proyek tersebut boleh dipakai untuk kepentingan akademik."
      ],
      "subSections": [
        {
          "heading": "Checklist bukti target akademik",
          "paragraphs": [
            "Sebelum mengajukan, pastikan kamu memegang: (1) pedoman magang atau capaian pembelajaran dari prodi, (2) jumlah SKS atau bobot yang dikonversi bila ada, (3) format laporan magang yang diminta kampus, dan (4) catatan dari dosen pembimbing tentang hubungan magang dengan topik tugas akhir."
          ]
        }
      ],
      "schemaDescription": "Target akademik magang seperti konversi SKS, laporan, atau data penelitian perlu jelas sebelum penempatan disepakati."
    },
    {
      "id": "fleksibilitas-jadwal",
      "heading": "Fleksibilitas yang perlu ditanyakan ke tempat magang mahasiswa semester akhir",
      "paragraphs": [
        "Fleksibilitas yang perlu ditanyakan meliputi izin bimbingan, jadwal seminar, dan penyesuaian jam kegiatan, karena kebijakan ini berbeda di setiap tempat magang dan periode.",
        "Tanyakan secara tertulis apakah kamu boleh meninggalkan kegiatan untuk bimbingan atau seminar, berapa lama pemberitahuan yang dibutuhkan, dan bagaimana tugas yang tertinggal diselesaikan. Pelajari dulu pilihan di halaman <a href=\"https://magang.web.id/program/\">program magang</a> agar pertanyaanmu spesifik dan mudah dijawab."
      ],
      "subSections": [
        {
          "heading": "Bagaimana membedakan data aktual dan contoh fleksibilitas yang perlu ditanyakan?",
          "paragraphs": [
            "Data aktual adalah jawaban tertulis dari tempat magang untuk periodemu, misalnya izin bimbingan yang disetujui mentor. Contoh dalam artikel ini hanya gambaran pertanyaan yang lazim diajukan. Jangan menganggap sebuah keringanan berlaku sebelum ada konfirmasi tertulis dari pihak tempat magang."
          ]
        }
      ],
      "schemaDescription": "Fleksibilitas seperti izin bimbingan dan jadwal seminar perlu ditanyakan tertulis karena kebijakannya berbeda di setiap tempat magang."
    },
    {
      "id": "perencanaan-laporan",
      "heading": "Bagaimana menilai perencanaan laporan magang?",
      "paragraphs": [
        "Perencanaan laporan magang yang baik dimulai sejak minggu pertama, dengan catatan kegiatan harian yang langsung dipetakan ke bab laporan sesuai format kampus.",
        "Laporan magang dan naskah skripsi sering dikerjakan pada bulan yang sama. Supaya tidak bertumpuk, siapkan kerangka laporan di awal, isi catatan kegiatan setiap hari, dan tandai dokumentasi yang relevan. Contoh kegiatan nyata peserta bisa kamu lihat di halaman <a href=\"https://magang.web.id/aktivitas-magang/\">aktivitas magang</a> sebagai gambaran isi laporan."
      ],
      "subSections": [
        {
          "heading": "Pihak yang bertanggung jawab atas perencanaan laporan",
          "paragraphs": [
            "Mahasiswa menyusun catatan dan draf laporan. Mentor di tempat magang memeriksa kebenaran isi pekerjaan dan dokumentasi. Dosen pembimbing menilai kesesuaian laporan dengan capaian akademik. Koordinator magang kampus memastikan format dan tenggat pengumpulan dipenuhi oleh semua mahasiswa."
          ]
        }
      ],
      "schemaDescription": "Perencanaan laporan magang dimulai sejak minggu pertama dengan catatan kegiatan yang dipetakan ke bab laporan."
    },
    {
      "id": "persetujuan-pembimbing",
      "heading": "Apa yang harus dikonfirmasi terkait persetujuan pembimbing?",
      "paragraphs": [
        "Persetujuan pembimbing memastikan magang tidak menghambat penyelesaian tugas akhir, sehingga periode, target, dan jadwal bimbingan perlu disetujui tertulis sebelum penempatan.",
        "Bawa rencana periode magang, daftar target akademik, dan jadwal skripsi saat menemui dosen pembimbing. Minta catatan persetujuan atau tanda tangan pada surat pengantar agar tempat magang tahu kampus sudah menyetujui rencanamu."
      ],
      "subSections": [
        {
          "heading": "Bagaimana menindaklanjuti persetujuan pembimbing melalui kanal resmi?",
          "paragraphs": [
            "Setelah persetujuan didapat, kamu atau koordinator kampus dapat <a href=\"https://wa.me/6283153086173\" target=\"_blank\" rel=\"noopener\">menanyakan ketersediaan periode magang kepada admin magang.web.id lewat WhatsApp</a>, lalu meneruskan jawabannya kepada dosen pembimbing. Gunakan hanya kanal yang tercantum di situs resmi."
          ]
        },
        {
          "heading": "Bukti yang diperiksa sebelum menetapkan penempatan",
          "paragraphs": [
            "Rujuk halaman <a href=\"https://magang.web.id/tempat-magang-malang/\">Magang Mahasiswa Malang</a> sebagai sumber resmi informasi penempatan. Jangan menganggap periode, posisi, atau keringanan jadwal sudah pasti sebelum ada konfirmasi tertulis dari tempat magang dan persetujuan dosen pembimbing."
          ]
        }
      ],
      "schemaDescription": "Persetujuan pembimbing atas periode, target, dan jadwal bimbingan perlu didapat tertulis sebelum penempatan magang dimulai."
    }
  ],
  "faqId": "faq-magang-semester-akhir",
  "faqHeading": "Pertanyaan sebelum mengajukan program magang semester akhir",
  "faqIntro": "Pertanyaan berikut sering muncul dari mahasiswa semester akhir, dosen pembimbing, dan koordinator magang di Malang.",
  "faqs": [
    [
      "Apakah perusahaan menerima mahasiswa semester akhir untuk magang?",
      "Ya, tempat magang mahasiswa semester akhir di Malang melalui magang.web.id tetap menerima pengajuan. Syaratnya, kamu menyebutkan jurusan, periode yang diinginkan, target akademik, dan kondisi tugas akhir sejak awal, lalu menunggu konfirmasi tertulis tentang kapasitas dan jadwal penempatan yang tersedia pada periode tersebut."
    ],
    [
      "Apakah magang bisa dijalani bersamaan dengan pengerjaan skripsi?",
      "Bisa, selama beban skripsi sudah dipetakan dan dosen pembimbing menyetujui periode magang. Kuncinya adalah menyepakati waktu bimbingan dan seminar sebelum mulai. Tanyakan fleksibilitas jadwal secara tertulis kepada tempat magang agar kewajiban kampus dan tanggung jawab pekerjaan tidak saling mengorbankan selama periode berjalan."
    ],
    [
      "Bolehkah data dari tempat magang dipakai untuk skripsi?",
      "Hal ini harus ditanyakan dan disetujui secara tertulis sebelum data diambil. Sampaikan topik skripsi, jenis data yang dibutuhkan, dan cara data akan ditampilkan. Tempat magang berhak membatasi data tertentu, sehingga dosen pembimbing juga perlu mengetahui batas penggunaan data tersebut sejak awal rencana penelitian disusun."
    ],
    [
      "Kapan sebaiknya mahasiswa semester akhir mulai mengajukan magang?",
      "Ajukan setelah kamu memegang kalender akademik, tenggat skripsi, dan persetujuan dosen pembimbing. Pengajuan yang lebih awal memberi waktu bagi tempat magang untuk memeriksa kapasitas mentor. Cantumkan rentang tanggal yang realistis, termasuk ruang untuk seminar atau revisi, agar jadwal tidak perlu diubah di tengah periode magang."
    ],
    [
      "Dokumen apa yang perlu disiapkan mahasiswa semester akhir?",
      "Siapkan surat pengantar dari kampus, pedoman atau capaian pembelajaran magang, rencana periode, dan catatan persetujuan dosen pembimbing. Jika magang dikonversi ke SKS, sertakan ketentuan konversinya. Dokumen yang lengkap memudahkan tempat magang memberi jawaban tertulis tentang penempatan, target proyek, dan kemungkinan fleksibilitas jadwal yang kamu butuhkan."
    ]
  ],
  "closingSection": {
    "id": "langkah-berikutnya",
    "heading": "Langkah berikutnya setelah menilai persetujuan pembimbing",
    "paragraphs": [
      "Setelah beban skripsi, target akademik, fleksibilitas jadwal, rencana laporan, dan persetujuan pembimbing jelas, kamu siap mengajukan penempatan magang secara resmi.",
      "Ajukan kebutuhan spesifikmu: jurusan, periode, target akademik, dan jadwal tugas akhir. Pelajari pilihan di halaman <a href=\"https://magang.web.id/program/\">program magang</a>, lihat <a href=\"https://magang.web.id/aktivitas-magang/\">aktivitas peserta</a>, lalu <a href=\"https://magang.web.id/daftar/\">ajukan lewat halaman pendaftaran</a> atau <a href=\"https://wa.me/6283153086173\" target=\"_blank\" rel=\"noopener\">diskusikan persetujuan pembimbing dan jadwal dengan admin magang.web.id</a>."
    ],
    "schemaDescription": "Setelah beban skripsi, target akademik, fleksibilitas, laporan, dan persetujuan pembimbing jelas, ajukan penempatan magang secara resmi."
  },
  "related": [
    [
      "Magang Mahasiswa Malang",
      "/tempat-magang-malang/"
    ],
    [
      "Program magang dan PKL",
      "/program/"
    ],
    [
      "Aktivitas peserta magang",
      "/aktivitas-magang/"
    ]
  ],
  "aboutName": "Tempat magang mahasiswa semester akhir",
  "citations": [
    "https://repositori.kemendikdasmen.go.id/34870/",
    "https://magang.web.id/tempat-magang-malang/",
    "https://magang.web.id/program/"
  ],
  "itemList": {
    "name": "Langkah mengajukan magang mahasiswa semester akhir",
    "items": [
      "Petakan beban skripsi per bulan",
      "Periksa target akademik dari prodi",
      "Tanyakan fleksibilitas jadwal secara tertulis",
      "Rencanakan laporan magang sejak awal",
      "Kantongi persetujuan dosen pembimbing"
    ]
  }
},
  {
    "slug": "magang-mahasiswa-berbasis-proyek",
    "category": "Magang Mahasiswa",
    "title": "Magang Mahasiswa Berbasis Proyek Industri untuk Pembelajaran",
    "metaTitle": "Magang Mahasiswa Berbasis Proyek Industri untuk Pembelajaran",
    "description": "Magang mahasiswa berbasis proyek industri memberi tugas dengan deliverable dan mentor jelas. Cek brief proyek lalu ajukan penempatan di sini.",
    "thumbnail": "/blog/magang-mahasiswa-berbasis-proyek.webp",
    "thumbnailAlt": "Tiga mahasiswa dan mentor industri mendiskusikan brief magang mahasiswa berbasis proyek di studio kerja",
    "publishedAt": "21 Desember 2026",
    "datePublished": "2026-12-21T09:00:00+07:00",
    "dateModified": "2026-12-21T09:00:00+07:00",
    "readTime": "7 menit baca",
    "lead": "Magang mahasiswa berbasis proyek memberi kesempatan mengerjakan tugas dengan keluaran terukur, arahan mentor, dan dokumentasi, sesuai kebutuhan perusahaan serta kesepakatan akademik.",
    "summaryBullets": [
      "Pastikan brief proyek mencantumkan keluaran terukur, bukan sekadar daftar aktivitas harian.",
      "Periksa bukti deliverable sebelum menyepakati target proyek dengan mentor.",
      "Konfirmasikan akses data dan izin penggunaan dokumentasi sejak awal penempatan.",
      "Diskusikan jadwal review mentor secara berkala, bukan hanya di akhir periode.",
      "Siapkan laporan akademik sesuai kerangka yang berlaku di kampus masing-masing."
    ],
    "sections": [
      {
        "id": "brief-proyek",
        "heading": "Apa yang perlu diketahui tentang brief proyek?",
        "paragraphs": [
          "Brief proyek adalah dokumen ringkas yang menjelaskan keluaran yang diminta, tenggat pengerjaan, dan alat kerja yang dipakai, sehingga mahasiswa tahu target yang harus dicapai sejak hari pertama magang.",
          "Di magang.web.id, brief proyek disusun oleh mentor divisi sesuai jurusan mahasiswa yang ditempatkan, misalnya pengembangan fitur website untuk RPL atau penyusunan dashboard data untuk Informatika. Lihat contoh pada halaman <a href=\"https://magang.web.id/portofolio/\">portofolio magang.web.id</a>."
        ],
        "subSections": [
          {
            "heading": "Contoh konkret brief proyek dan batas penerapannya",
            "paragraphs": [
              "Misalnya brief proyek berisi perbaikan satu fitur katalog produk dengan tenggat dua minggu. Contoh ini hanya ilustrasi; tugas aktual tetap mengikuti kesepakatan brief tertulis antara mentor dan mahasiswa pada periode magang masing-masing."
            ]
          }
        ],
        "schemaDescription": "Brief proyek adalah dokumen ringkas yang menjelaskan keluaran yang diminta, tenggat pengerjaan, dan alat kerja yang dipakai selama magang berbasis proyek."
      },
      {
        "id": "deliverable",
        "heading": "Bagaimana memeriksa deliverable?",
        "paragraphs": [
          "Deliverable diperiksa dari bentuk keluaran akhir yang diminta, format penyerahan, dan standar kualitas yang disepakati bersama mentor sebelum mahasiswa mulai mengerjakan tugas pada periode magang.",
          "Standar kualitas ini membantu dosen pembimbing menilai hasil kerja secara objektif, karena deliverable yang jelas lebih mudah dibandingkan dengan capaian pembelajaran yang disyaratkan mata kuliah magang."
        ],
        "subSections": [
          {
            "heading": "Checklist bukti deliverable",
            "paragraphs": [
              "Sebelum mengirim pengajuan, pastikan: (1) bentuk keluaran akhir dijelaskan tertulis, (2) format penyerahan file atau dokumen disepakati, (3) standar kualitas minimum dicantumkan, dan (4) tenggat penyerahan setiap tahap proyek sudah jelas."
            ]
          }
        ],
        "schemaDescription": "Deliverable diperiksa dari bentuk keluaran akhir yang diminta, format penyerahan, dan standar kualitas yang disepakati bersama mentor."
      },
      {
        "id": "akses-data-izin",
        "heading": "Akses data dan izin dalam konteks program",
        "paragraphs": [
          "Akses data dan izin mencakup batasan informasi yang boleh dipakai mahasiswa untuk laporan akademik, termasuk apakah data perlu disamarkan sebelum dicantumkan dalam dokumen kampus.",
          "Perusahaan dapat memberi akses terbatas pada data operasional yang relevan dengan brief proyek, sementara data pelanggan atau dokumen bisnis yang bersifat rahasia umumnya tidak diberikan kepada mahasiswa magang."
        ],
        "subSections": [
          {
            "heading": "Bagaimana membedakan data aktual dan contoh akses data dan izin?",
            "paragraphs": [
              "Data aktual adalah ketentuan akses yang disepakati tertulis untuk proyekmu sendiri. Contoh pada artikel ini hanya ilustrasi batasan yang lazim berlaku, bukan daftar akses pasti yang akan diperoleh setiap mahasiswa baru."
            ]
          }
        ],
        "schemaDescription": "Akses data dan izin mencakup batasan informasi yang boleh dipakai mahasiswa untuk laporan akademik, termasuk kebutuhan menyamarkan data sensitif."
      },
      {
        "id": "review-mentor",
        "heading": "Bagaimana menilai review mentor?",
        "paragraphs": [
          "Review mentor dinilai dari frekuensi pertemuan, kejelasan umpan balik terhadap progres proyek, dan kesediaan mentor membantu mahasiswa menyesuaikan target bila kendala muncul di tengah periode.",
          "Review berkala membantu mahasiswa mengetahui apakah pekerjaan yang dikerjakan masih sesuai brief, sehingga revisi besar di akhir periode dapat dihindari."
        ],
        "subSections": [
          {
            "heading": "Pihak yang bertanggung jawab atas review mentor",
            "paragraphs": [
              "Mentor divisi di CV Saudagar Kaya Abadi bertanggung jawab memberi umpan balik rutin atas pekerjaan mahasiswa. Dosen pembimbing kampus tetap menjadi pihak yang menilai laporan akademik akhir berdasarkan catatan review tersebut."
            ]
          }
        ],
        "schemaDescription": "Review mentor dinilai dari frekuensi pertemuan, kejelasan umpan balik terhadap progres proyek, dan kesediaan membantu penyesuaian target."
      },
      {
        "id": "laporan-akademik",
        "heading": "Apa yang harus dikonfirmasi terkait laporan akademik?",
        "paragraphs": [
          "Laporan akademik perlu mengikuti kerangka yang berlaku di kampus masing-masing, mencantumkan brief proyek, deliverable yang dicapai, serta catatan review mentor sepanjang periode magang.",
          "Konfirmasikan format laporan kepada dosen pembimbing sejak awal, agar dokumentasi yang dikumpulkan selama magang sudah sesuai kebutuhan penilaian akademik tanpa perlu disusun ulang di akhir periode."
        ],
        "subSections": [
          {
            "heading": "Bagaimana menindaklanjuti laporan akademik melalui kanal resmi?",
            "paragraphs": [
              "Mahasiswa dapat <a href=\"https://wa.me/6283153086173\" target=\"_blank\" rel=\"noopener\">menanyakan format dokumentasi proyek kepada admin magang.web.id lewat WhatsApp</a>, lalu meneruskan jawabannya kepada dosen pembimbing sebagai acuan laporan akademik."
            ]
          },
          {
            "heading": "Bukti yang diperiksa: Magang Mahasiswa Malang",
            "paragraphs": [
              "Baca halaman <a href=\"https://magang.web.id/tempat-magang-malang/\">Magang Mahasiswa Malang</a> untuk melihat gambaran program yang tersedia. Gunakan sumber resmi ini sebagai acuan dan jangan menjamin informasi yang belum disetujui secara tertulis."
            ]
          }
        ],
        "schemaDescription": "Laporan akademik perlu mengikuti kerangka kampus, mencantumkan brief proyek, deliverable yang dicapai, serta catatan review mentor selama magang."
      },
      {
        "id": "pertanyaan-sebelum-mengajukan",
        "heading": "Pertanyaan sebelum mengajukan program",
        "paragraphs": [
          "Dua pertanyaan berikut paling sering muncul sebelum mahasiswa memutuskan mengajukan magang berbasis proyek di magang.web.id."
        ],
        "subSections": [
          {
            "heading": "Apakah tugas magang bisa disesuaikan dengan bidang keilmuan?",
            "paragraphs": [
              "Bisa. Brief proyek disusun mentor sesuai divisi penempatan yang dipilih mahasiswa, misalnya pengembangan website untuk RPL atau riset pemasaran untuk BDP. Penyesuaian detail tugas tetap dibahas bersama mentor di awal periode."
            ]
          },
          {
            "heading": "Apakah perusahaan dapat menyesuaikan target proyek dengan kebutuhan program studi?",
            "paragraphs": [
              "Penyesuaian target proyek dapat didiskusikan apabila program studi memiliki capaian pembelajaran khusus yang perlu dipenuhi. Sampaikan kebutuhan tersebut saat mengajukan penempatan agar mentor dapat menyusun brief yang relevan."
            ]
          }
        ],
        "schemaDescription": "Pertanyaan yang paling sering muncul sebelum mahasiswa mengajukan magang berbasis proyek industri di Malang."
      }
    ],
    "faqId": "faq-magang-berbasis-proyek",
    "faqHeading": "Pertanyaan sebelum mengajukan program",
    "faqIntro": "Pertanyaan berikut sering muncul dari mahasiswa dan dosen pembimbing yang ingin mengajukan magang berbasis proyek industri.",
    "faqs": [
      [
        "Apa itu magang mahasiswa berbasis proyek industri?",
        "Magang berbasis proyek industri adalah penempatan yang memberi mahasiswa brief tugas dengan keluaran terukur, bukan sekadar observasi harian tanpa tolok ukur. Mahasiswa mengerjakan deliverable nyata di bawah arahan mentor, dengan dokumentasi yang dapat dijadikan bukti hasil belajar untuk laporan akademik kampus masing-masing."
      ],
      [
        "Bagaimana jika deliverable proyek belum selesai di akhir periode magang?",
        "Sampaikan kendala kepada mentor sesegera mungkin agar target dapat disesuaikan atau periode diperpanjang bila kapasitas divisi memungkinkan. Dokumentasikan progres yang sudah dicapai sebagai bahan laporan akademik sementara, meski deliverable akhir belum sepenuhnya rampung saat periode magang resmi berakhir sesuai kesepakatan awal."
      ],
      [
        "Apakah mahasiswa bisa memilih sendiri proyek yang dikerjakan?",
        "Brief proyek umumnya disusun mentor sesuai kebutuhan divisi, namun mahasiswa dapat menyampaikan minat atau capaian pembelajaran khusus saat pengajuan penempatan dikirim. Mentor akan mempertimbangkan masukan tersebut selama sesuai dengan kapasitas, jadwal, dan jenis pekerjaan yang tersedia di divisi terkait saat itu."
      ],
      [
        "Apakah data yang dipakai dalam proyek boleh dicantumkan di laporan akademik?",
        "Data operasional yang relevan dengan brief proyek umumnya boleh dicantumkan setelah disamarkan sesuai arahan mentor. Data pelanggan atau dokumen bisnis yang bersifat rahasia tidak boleh dicantumkan tanpa izin tertulis dari perusahaan tempat magang berlangsung, sesuai kesepakatan akses data di awal."
      ],
      [
        "Siapa yang menilai hasil akhir magang berbasis proyek?",
        "Dosen pembimbing kampus menilai laporan akademik berdasarkan deliverable dan catatan review mentor selama periode magang berlangsung. Mentor lapangan memberi masukan tertulis soal kualitas pekerjaan, namun keputusan nilai akhir tetap berada pada dosen pembimbing di kampus masing-masing mahasiswa."
      ]
    ],
    "closingSection": {
      "id": "langkah-berikutnya",
      "heading": "Langkah berikutnya setelah menilai laporan akademik",
      "paragraphs": [
        "Setelah brief proyek, deliverable, akses data dan izin, review mentor, dan laporan akademik jelas, kamu siap mengajukan magang mahasiswa berbasis proyek industri melalui kanal resmi.",
        "Pelajari <a href=\"https://magang.web.id/tempat-magang-malang/\">Magang Mahasiswa Malang</a>, lihat contoh pekerjaan pada <a href=\"https://magang.web.id/portofolio/\">halaman portofolio</a>, lalu <a href=\"https://magang.web.id/aktivitas-magang/\">pelajari aktivitas magang</a> atau diskusikan brief proyekmu lewat WhatsApp resmi."
      ],
      "schemaDescription": "Setelah brief proyek, deliverable, akses data dan izin, review mentor, dan laporan akademik jelas, kamu siap mengajukan magang berbasis proyek industri."
    },
    "related": [
      [
        "Magang Mahasiswa Malang",
        "/tempat-magang-malang/"
      ],
      [
        "Portofolio magang.web.id",
        "/portofolio/"
      ],
      [
        "Aktivitas Magang",
        "/aktivitas-magang/"
      ]
    ],
    "aboutName": "Magang mahasiswa berbasis proyek",
    "citations": [
      "https://repositori.kemendikdasmen.go.id/34870/",
      "https://magang.web.id/tempat-magang-malang/",
      "https://magang.web.id/portofolio/"
    ],
    "itemList": {
      "name": "Langkah mengajukan magang mahasiswa berbasis proyek",
      "items": [
        "Pelajari brief proyek sesuai divisi penempatan",
        "Periksa bukti deliverable pada halaman portofolio",
        "Konfirmasikan akses data dan izin dokumentasi",
        "Sepakati jadwal review mentor secara berkala",
        "Susun laporan akademik sesuai kerangka kampus"
      ]
    }
  },
  {
    "slug": "tempat-magang-mahasiswa-sesuai-jurusan",
    "category": "Magang Mahasiswa",
    "title": "Memilih Magang Mahasiswa Sesuai Jurusan dan Target Akademik",
    "metaTitle": "Memilih Magang Mahasiswa Sesuai Jurusan dan Target Akademik",
    "description": "Memilih magang mahasiswa sesuai jurusan perlu cek kecocokan prodi, lingkup proyek, dan pembimbing. Pelajari kriteria lalu ajukan penempatan.",
    "thumbnail": "/blog/tempat-magang-mahasiswa-sesuai-jurusan.webp",
    "thumbnailAlt": "Mahasiswa dan dosen pembimbing berdiskusi memilih tempat magang mahasiswa sesuai jurusan di ruang kerja modern",
    "publishedAt": "21 Desember 2026",
    "datePublished": "2026-12-21T08:00:00+07:00",
    "dateModified": "2026-12-21T08:00:00+07:00",
    "readTime": "7 menit baca",
    "lead": "Pilih magang mahasiswa sesuai jurusan berdasarkan hubungan antara bidang keilmuan, tugas proyek, pembimbing, dan capaian pembelajaran yang dapat diakui program studi.",
    "summaryBullets": [
      "Cocokkan bidang keilmuan dengan ruang lingkup proyek sebelum mengajukan penempatan.",
      "Periksa bukti ruang lingkup proyek, bukan sekadar nama divisi pada brosur program.",
      "Pastikan hasil belajar bisa dinilai dan diakui oleh program studi.",
      "Konfirmasikan pilihan pembimbing bersama koordinator kampus dan perusahaan.",
      "Tindak lanjuti pengajuan penempatan hanya lewat kanal resmi magang.web.id."
    ],
    "sections": [
      {
        "id": "kecocokan-prodi",
        "heading": "Apa yang perlu diketahui tentang kecocokan prodi?",
        "paragraphs": [
          "Kecocokan prodi dinilai dari kesesuaian antara kompetensi yang diajarkan program studi dan jenis pekerjaan yang benar-benar dikerjakan selama magang, bukan hanya nama bidang pada brosur.",
          "Di magang.web.id, penempatan tersedia untuk program RPL, DKV, BDP, TKJ, Informatika dan Perkantoran di kantor CV Saudagar Kaya Abadi, Cemorokandang, Kota Malang. Mahasiswa perlu membandingkan capaian mata kuliah magang dengan jenis tugas yang ditawarkan sebelum mengajukan penempatan."
        ],
        "subSections": [
          {
            "heading": "Contoh konkret kecocokan prodi dan batas penerapannya",
            "paragraphs": [
              "Mahasiswa RPL dapat mendiskusikan proyek pengembangan website katalog, sementara mahasiswa BDP dapat meninjau pekerjaan riset keyword dan konten pemasaran. Contoh ini hanya ilustrasi; tugas aktual tetap mengikuti kesepakatan dengan mentor pada periode yang diajukan."
            ]
          }
        ],
        "schemaDescription": "Kecocokan prodi dinilai dari kesesuaian antara kompetensi yang diajarkan program studi dan jenis pekerjaan yang benar-benar dikerjakan selama magang."
      },
      {
        "id": "ruang-lingkup-proyek",
        "heading": "Bagaimana memeriksa ruang lingkup proyek?",
        "paragraphs": [
          "Ruang lingkup proyek diperiksa dari deliverable yang diminta, alat kerja yang dipakai, dan batas tanggung jawab mahasiswa dibanding karyawan tetap pada divisi yang sama.",
          "Lihat contoh pekerjaan pada halaman <a href=\"https://magang.web.id/portofolio/\">portofolio magang.web.id</a> untuk menilai apakah jenis tugas yang pernah dikerjakan sesuai dengan ekspektasi program studi sebelum mengajukan."
        ],
        "subSections": [
          {
            "heading": "Checklist bukti ruang lingkup proyek",
            "paragraphs": [
              "Sebelum mengirim pengajuan, pastikan: (1) deliverable akhir yang diminta tertulis jelas, (2) alat atau sistem kerja yang dipakai disebutkan, (3) tenggat pengerjaan disepakati, dan (4) batas tanggung jawab mahasiswa dibanding staf tetap sudah dijelaskan mentor."
            ]
          }
        ],
        "schemaDescription": "Ruang lingkup proyek diperiksa dari deliverable yang diminta, alat kerja yang dipakai, dan batas tanggung jawab mahasiswa dibanding karyawan tetap."
      },
      {
        "id": "hasil-belajar",
        "heading": "Hasil belajar dalam konteks program",
        "paragraphs": [
          "Hasil belajar adalah capaian yang bisa ditunjukkan dan dinilai dosen pembimbing di akhir periode magang, bukan sekadar kehadiran atau daftar aktivitas harian tanpa tolok ukur.",
          "Program di magang.web.id mencantumkan contoh keluaran seperti dashboard data, form pendaftaran, kalender konten, dan dokumentasi jaringan pada halaman portofolio, yang dapat dijadikan acuan jenis hasil belajar yang lazim dicapai."
        ],
        "subSections": [
          {
            "heading": "Bagaimana membedakan data aktual dan contoh hasil belajar?",
            "paragraphs": [
              "Data aktual adalah hasil belajar yang disepakati tertulis bersama mentor untuk periode magangmu sendiri. Contoh pada artikel ini hanya ilustrasi jenis pekerjaan yang lazim dikerjakan peserta sebelumnya, bukan jaminan hasil yang sama untuk setiap peserta baru."
            ]
          }
        ],
        "schemaDescription": "Hasil belajar adalah capaian yang bisa ditunjukkan dan dinilai dosen pembimbing di akhir periode magang, bukan sekadar kehadiran tanpa tolok ukur."
      },
      {
        "id": "pilihan-pembimbing",
        "heading": "Bagaimana menilai pilihan pembimbing?",
        "paragraphs": [
          "Pilihan pembimbing dinilai dari kesediaan mentor di lapangan memberi arahan rutin dan kesediaan dosen pembimbing kampus memantau laporan kemajuan mahasiswa selama periode magang.",
          "Mentor lapangan di CV Saudagar Kaya Abadi mendampingi mahasiswa sesuai divisi penempatan, sementara dosen pembimbing kampus tetap menjadi pihak yang menilai laporan akademik akhir."
        ],
        "subSections": [
          {
            "heading": "Pihak yang bertanggung jawab atas pilihan pembimbing",
            "paragraphs": [
              "Koordinator kampus menetapkan dosen pembimbing akademik. Perusahaan menetapkan mentor lapangan sesuai divisi penempatan. Mahasiswa bertugas menjembatani komunikasi antara keduanya, terutama saat target proyek perlu disesuaikan di tengah periode magang."
            ]
          }
        ],
        "schemaDescription": "Pilihan pembimbing dinilai dari kesediaan mentor lapangan memberi arahan rutin dan kesediaan dosen pembimbing kampus memantau laporan kemajuan."
      },
      {
        "id": "pengajuan-penempatan",
        "heading": "Apa yang harus dikonfirmasi terkait pengajuan penempatan?",
        "paragraphs": [
          "Pengajuan penempatan perlu mencantumkan jurusan, target proyek yang diinginkan, periode magang, dan nama dosen pembimbing sebelum tim memberi konfirmasi tertulis soal kapasitas yang tersedia.",
          "Jangan menganggap pengiriman formulir sebagai persetujuan akhir. Simpan hasil komunikasi dan sampaikan kembali kepada dosen pembimbing sebelum membuat keputusan penempatan."
        ],
        "subSections": [
          {
            "heading": "Bagaimana menindaklanjuti pengajuan penempatan melalui kanal resmi?",
            "paragraphs": [
              "Mahasiswa dapat <a href=\"https://wa.me/6283153086173\" target=\"_blank\" rel=\"noopener\">menanyakan kapasitas dan jadwal magang kepada admin magang.web.id lewat WhatsApp</a>, lalu meneruskan jawabannya kepada dosen pembimbing. Hindari kanal yang tidak tercantum di situs resmi."
            ]
          },
          {
            "heading": "Bukti yang diperiksa: Magang Mahasiswa Malang",
            "paragraphs": [
              "Baca halaman <a href=\"https://magang.web.id/tempat-magang-malang/\">Magang Mahasiswa Malang</a> untuk melihat gambaran program yang tersedia. Gunakan sumber resmi ini sebagai acuan dan jangan menjamin informasi yang belum disetujui secara tertulis oleh tim."
            ]
          }
        ],
        "schemaDescription": "Pengajuan penempatan perlu mencantumkan jurusan, target proyek, periode magang, dan nama dosen pembimbing sebelum tim memberi konfirmasi tertulis."
      },
      {
        "id": "pertanyaan-sebelum-mengajukan",
        "heading": "Pertanyaan sebelum mengajukan program",
        "paragraphs": [
          "Dua pertanyaan berikut paling sering muncul sebelum mahasiswa memutuskan mengajukan penempatan di magang.web.id."
        ],
        "subSections": [
          {
            "heading": "Di mana tempat magang mahasiswa yang relevan dengan jurusan saya di Malang?",
            "paragraphs": [
              "CV Saudagar Kaya Abadi di Cemorokandang, Kota Malang menyediakan penempatan untuk jurusan RPL, DKV, BDP, TKJ, Informatika dan Perkantoran. Cocokkan jurusanmu dengan daftar program pada halaman resmi sebelum mengirim pengajuan."
            ]
          },
          {
            "heading": "Apa saja keterampilan yang bisa dikembangkan selama magang?",
            "paragraphs": [
              "Keterampilan yang dikembangkan mengikuti divisi penempatan, misalnya pengembangan website untuk RPL, desain visual untuk DKV, riset pemasaran untuk BDP, atau dukungan jaringan untuk TKJ. Rincian tugas tetap disepakati bersama mentor pada awal periode."
            ]
          }
        ],
        "schemaDescription": "Pertanyaan yang paling sering muncul sebelum mahasiswa mengajukan penempatan magang sesuai jurusan di Malang."
      }
    ],
    "faqId": "faq-tempat-magang-sesuai-jurusan",
    "faqHeading": "Pertanyaan sebelum mengajukan program",
    "faqIntro": "Pertanyaan berikut sering muncul dari mahasiswa dan dosen pembimbing yang ingin mengajukan magang sesuai jurusan di Malang.",
    "faqs": [
      [
        "Bagaimana cara memilih tempat magang mahasiswa sesuai jurusan?",
        "Bandingkan kompetensi yang diajarkan program studimu dengan jenis tugas yang ditawarkan perusahaan. Periksa contoh pekerjaan pada halaman portofolio, lalu konfirmasikan ruang lingkup proyek dan target hasil belajar kepada mentor sebelum mengirim pengajuan penempatan secara resmi melalui kanal yang tercantum di situs."
      ],
      [
        "Apakah mahasiswa dari jurusan berbeda bisa magang di tempat yang sama?",
        "Bisa. magang.web.id menerima penempatan untuk beberapa jurusan sekaligus seperti RPL, DKV, BDP, TKJ, Informatika dan Perkantoran. Setiap mahasiswa ditempatkan pada divisi yang sesuai bidang keilmuannya, dengan tugas, mentor, dan target proyek yang berbeda meski berada dalam satu periode magang yang sama."
      ],
      [
        "Apa yang terjadi jika ruang lingkup proyek tidak sesuai ekspektasi?",
        "Sampaikan ketidaksesuaian kepada mentor dan dosen pembimbing sesegera mungkin, idealnya di awal periode magang. Penyesuaian target proyek masih mungkin dilakukan selama kapasitas divisi memungkinkan, namun keputusan akhir tetap bergantung pada kesepakatan tertulis antara kampus, mahasiswa, dan perusahaan tempat magang berlangsung."
      ],
      [
        "Apakah hasil belajar magang dijamin sama untuk setiap mahasiswa?",
        "Tidak. Hasil belajar mengikuti kesepakatan target proyek pada periode masing-masing mahasiswa, bukan jaminan keluaran yang seragam untuk semua peserta. Contoh deliverable pada halaman portofolio hanya ilustrasi jenis pekerjaan yang lazim dikerjakan, bukan daftar hasil pasti yang akan diperoleh setiap peserta baru nanti."
      ],
      [
        "Bagaimana jika dosen pembimbing meminta penyesuaian jadwal magang?",
        "Sampaikan permintaan penyesuaian jadwal kepada admin magang.web.id melalui WhatsApp resmi sesegera mungkin setelah dosen pembimbing menyampaikannya. Cantumkan periode baru yang diinginkan beserta alasan penyesuaian, lalu tunggu konfirmasi tertulis sebelum menetapkan tanggal mulai yang baru kepada dosen pembimbing dan koordinator kampus."
      ]
    ],
    "closingSection": {
      "id": "langkah-berikutnya",
      "heading": "Langkah berikutnya setelah menilai pengajuan penempatan",
      "paragraphs": [
        "Setelah kecocokan prodi, ruang lingkup proyek, hasil belajar, pilihan pembimbing, dan pengajuan penempatan jelas, kamu siap memilih magang mahasiswa sesuai jurusan melalui kanal resmi.",
        "Pelajari <a href=\"https://magang.web.id/program/\">program magang.web.id</a> untuk melihat daftar bidang yang tersedia, lalu <a href=\"https://magang.web.id/daftar/\">ajukan lewat halaman pendaftaran</a> atau <a href=\"https://magang.web.id/tempat-magang-malang/\">pelajari dulu gambaran program di Magang Mahasiswa Malang</a>."
      ],
      "schemaDescription": "Setelah kecocokan prodi, ruang lingkup proyek, hasil belajar, pilihan pembimbing, dan pengajuan penempatan jelas, kamu siap memilih magang sesuai jurusan."
    },
    "related": [
      [
        "Program magang.web.id",
        "/program/"
      ],
      [
        "Magang Mahasiswa Malang",
        "/tempat-magang-malang/"
      ],
      [
        "Formulir pendaftaran magang",
        "/daftar/"
      ]
    ],
    "aboutName": "Magang mahasiswa sesuai jurusan",
    "citations": [
      "https://repositori.kemendikdasmen.go.id/34870/",
      "https://magang.web.id/tempat-magang-malang/",
      "https://magang.web.id/program/"
    ],
    "itemList": {
      "name": "Langkah memilih magang mahasiswa sesuai jurusan",
      "items": [
        "Cocokkan bidang keilmuan dengan ruang lingkup proyek",
        "Periksa bukti ruang lingkup proyek pada halaman portofolio",
        "Pastikan hasil belajar bisa dinilai dosen pembimbing",
        "Konfirmasikan pilihan pembimbing bersama koordinator kampus",
        "Ajukan penempatan lewat halaman pendaftaran atau WhatsApp resmi"
      ]
    }
  },
    {
      "slug": "tempat-kerja-praktik-mahasiswa-malang",
      "category": "Kerja Praktik Mahasiswa",
      "title": "Tempat Kerja Praktik Mahasiswa Malang Sesuai Proposal Kampus",
      "metaTitle": "Tempat Kerja Praktik Mahasiswa Malang Sesuai Proposal Kampus",
      "description": "Cari tempat kerja praktik mahasiswa Malang yang cocok dengan proposal akademikmu, lalu cek ruang lingkup tugas dan ajukan penempatan sekarang.",
      "thumbnail": "/blog/tempat-kerja-praktik-mahasiswa-malang.webp",
      "thumbnailAlt": "Tiga profesional muda berdiskusi sambil melihat katalog produk di meja kerja, menggambarkan suasana kerja praktik mahasiswa di tempat magang Malang",
      "publishedAt": "19 Desember 2026",
      "datePublished": "2026-12-19T08:20:00+07:00",
      "dateModified": "2026-12-19T08:20:00+07:00",
      "readTime": "7 menit baca",
      "lead": "Bisa. Banyak perusahaan di Malang menerima mahasiswa kerja praktik asalkan proposal akademik, ruang lingkup tugas, dan periode yang diajukan sesuai dengan kapasitas divisi serta jadwal yang tersedia saat pengajuan dikirim.",
      "summaryBullets": [
        "Bandingkan proposal akademik kampus dengan ruang lingkup tugas yang ditawarkan perusahaan sebelum mengajukan.",
        "Tentukan target proyek yang terukur, bukan sekadar daftar aktivitas harian tanpa tolok ukur.",
        "Lengkapi dokumen persetujuan: surat pengantar, proposal, dan konfirmasi tertulis perusahaan.",
        "Konfirmasikan periode kerja praktik lebih awal karena kapasitas pembimbing terbatas.",
        "Gunakan kerangka laporan resmi agar hasil kerja praktik mudah dinilai dosen pembimbing."
      ],
      "sections": [
        {
          "id": "perbedaan-kebutuhan-kerja-praktik",
          "heading": "Apa yang perlu diketahui tentang perbedaan kebutuhan kerja praktik?",
          "paragraphs": [
            "Kerja praktik mahasiswa berbeda dari PKL SMK karena menuntut ruang lingkup tugas setara proyek, proposal akademik resmi, dan hasil yang dapat dinilai dosen pembimbing.",
            "Di magang.web.id, kerja praktik mahasiswa berlangsung di kantor CV. Saudagar Kaya Abadi, Cemorokandang, Kota Malang. Mahasiswa ditempatkan sesuai jurusan pada pekerjaan yang punya deliverable jelas, bukan sekadar observasi, sehingga hasilnya bisa dituliskan dalam laporan kerja praktik maupun kerangka tugas akhir. Penempatan ini juga melibatkan mentor dari divisi terkait yang membimbing mahasiswa menyelesaikan pekerjaan nyata, bukan sekadar mengikuti jadwal kunjungan singkat seperti pada program pengenalan industri untuk jenjang pendidikan lain."
          ],
          "subSections": [
            {
              "heading": "Contoh konkret perbedaan kebutuhan kerja praktik dan batas penerapannya",
              "paragraphs": [
                "Misalnya mahasiswa jurusan Informatika mengerjakan perbaikan fitur pada katalog produk, sementara siswa SMK pada program yang sama biasanya hanya mengenal alur kerja dasar. Batasnya, contoh ini hanya ilustrasi perbedaan beban kerja. Tugas aktual tetap mengikuti kesepakatan proposal akademik dan kapasitas divisi pada periode yang diajukan."
              ]
            }
          ],
          "schemaDescription": "Kerja praktik mahasiswa berbeda dari PKL SMK karena menuntut ruang lingkup tugas setara proyek, proposal akademik resmi, dan hasil yang dapat dinilai dosen pembimbing."
        },
        {
          "id": "proposal-akademik",
          "heading": "Bagaimana memeriksa proposal akademik sebelum mengajukan?",
          "paragraphs": [
            "Proposal akademik diperiksa dari kesesuaian antara capaian mata kuliah magang, ruang lingkup tugas yang ditawarkan perusahaan, dan periode yang disetujui program studi.",
            "Baca halaman <a href=\"https://magang.web.id/tempat-magang-malang/\">Magang Mahasiswa Malang</a> untuk melihat gambaran posisi yang tersedia, lalu cocokkan dengan capaian pembelajaran yang diminta kampus. Proposal yang jelas memudahkan tim menjawab apakah ruang lingkup tugas yang diminta bisa dipenuhi pada periode tersebut."
          ],
          "subSections": [
            {
              "heading": "Checklist bukti proposal akademik",
              "paragraphs": [
                "Sebelum mengirim pengajuan, pastikan: (1) proposal mencantumkan capaian pembelajaran mata kuliah magang, (2) ruang lingkup tugas yang diminta sudah dicocokkan dengan posisi yang tersedia, (3) nama dosen pembimbing dan kontak kampus tercantum, dan (4) format laporan sudah disiapkan mengikuti kerangka yang berlaku."
              ]
            }
          ],
          "schemaDescription": "Proposal akademik diperiksa dari kesesuaian antara capaian mata kuliah magang, ruang lingkup tugas yang ditawarkan perusahaan, dan periode yang disetujui program studi."
        },
        {
          "id": "target-proyek",
          "heading": "Target proyek dalam konteks program kerja praktik",
          "paragraphs": [
            "Target proyek adalah hasil kerja terukur yang disepakati di awal penempatan, bukan sekadar daftar aktivitas harian yang dicatat tanpa tolok ukur capaian.",
            "Target ini dirumuskan bersama mentor di divisi terkait, misalnya menyelesaikan satu modul website, satu set dokumentasi, atau satu laporan rekap data pada akhir periode. Target yang jelas membantu dosen pembimbing menilai hasil kerja praktik secara objektif."
          ],
          "subSections": [
            {
              "heading": "Bagaimana membedakan data aktual dan contoh target proyek?",
              "paragraphs": [
                "Data aktual adalah target proyek yang disepakati tertulis bersama mentor untuk periode kerja praktikmu. Contoh di artikel ini hanya ilustrasi jenis pekerjaan yang lazim dikerjakan. Simpan kesepakatan target tertulis itu sebagai acuan saat menyusun laporan akhir, bukan contoh umum dari artikel manapun."
              ]
            }
          ],
          "schemaDescription": "Target proyek adalah hasil kerja terukur yang disepakati di awal penempatan, bukan sekadar daftar aktivitas harian yang dicatat tanpa tolok ukur capaian."
        },
        {
          "id": "dokumen-persetujuan",
          "heading": "Bagaimana menilai dokumen persetujuan kerja praktik?",
          "paragraphs": [
            "Dokumen persetujuan mencakup surat pengantar kampus, proposal yang disepakati, dan konfirmasi tertulis perusahaan sebelum mahasiswa mulai bekerja pada tanggal yang diajukan.",
            "Gunakan <a href=\"https://magang.web.id/template/kerangka-laporan-magang.md\">kerangka laporan kerja praktik</a> sebagai acuan format dokumen pendukung, lalu lengkapi dengan proposal dan surat pengantar resmi dari kampus. Dokumen yang konsisten dengan kerangka ini memudahkan tim memeriksa kelengkapan berkas sebelum memberi konfirmasi penempatan secara tertulis kepada mahasiswa dan dosen pembimbing."
          ],
          "subSections": [
            {
              "heading": "Pihak yang bertanggung jawab atas dokumen persetujuan",
              "paragraphs": [
                "Dosen pembimbing memastikan proposal sesuai capaian mata kuliah. Koordinator kerja praktik kampus menerbitkan surat pengantar resmi. Mahasiswa mengirim berkas lengkap dan meneruskan setiap jawaban tempat kerja praktik kepada kampus. Tempat kerja praktik kemudian mengonfirmasi dokumen yang diterima secara tertulis sebelum penempatan dimulai."
              ]
            }
          ],
          "schemaDescription": "Dokumen persetujuan mencakup surat pengantar kampus, proposal yang disepakati, dan konfirmasi tertulis perusahaan sebelum mahasiswa mulai bekerja pada tanggal yang diajukan."
        },
        {
          "id": "periode-kerja-praktik",
          "heading": "Apa yang harus dikonfirmasi terkait periode kerja praktik?",
          "paragraphs": [
            "Periode kerja praktik perlu dikonfirmasi lebih awal karena kapasitas pembimbing terbatas, sehingga tanggal mulai dan selesai harus disepakati sebelum berkas dikirim.",
            "Sampaikan periode yang diinginkan kampus sejak pesan pertama, termasuk kemungkinan perpanjangan bila target proyek belum selesai pada tanggal yang diajukan semula."
          ],
          "subSections": [
            {
              "heading": "Bagaimana menindaklanjuti periode kerja praktik melalui kanal resmi?",
              "paragraphs": [
                "Mahasiswa atau koordinator kampus dapat <a href=\"https://wa.me/6283153086173\" target=\"_blank\" rel=\"noopener\">menanyakan periode dan kapasitas kerja praktik kepada admin magang.web.id lewat WhatsApp</a>, lalu meneruskan jawabannya kepada dosen pembimbing. Hindari kanal yang tidak tercantum di situs resmi."
              ]
            },
            {
              "heading": "Bukti yang diperiksa sebelum menetapkan periode kerja praktik",
              "paragraphs": [
                "Baca halaman <a href=\"https://magang.web.id/tempat-magang-malang/\">Magang Mahasiswa Malang</a> yang menyarankan pengajuan mencantumkan jurusan, target proyek, dan periode sejak awal. Jangan menganggap tanggal mulai sudah pasti sebelum ada jawaban tertulis dari tempat kerja praktik."
              ]
            }
          ],
          "schemaDescription": "Periode kerja praktik perlu dikonfirmasi lebih awal karena kapasitas pembimbing terbatas, sehingga tanggal mulai dan selesai harus disepakati sebelum berkas dikirim."
        }
      ],
      "faqId": "faq-kerja-praktik-mahasiswa",
      "faqHeading": "Pertanyaan sebelum mengajukan program kerja praktik",
      "faqIntro": "Pertanyaan berikut sering muncul dari mahasiswa, dosen pembimbing, dan koordinator kerja praktik yang ingin mengajukan penempatan di Malang.",
      "faqs": [
        [
          "Apakah perusahaan menerima program kerja praktik untuk mahasiswa?",
          "Ya. Tempat kerja praktik mahasiswa di Malang pada magang.web.id menerima penempatan kerja praktik maupun magang reguler. Mahasiswa perlu mengirim proposal akademik, menyebutkan jurusan, ruang lingkup tugas yang diminati, serta periode yang diusulkan kampus sebelum tim memberi jawaban tertulis soal kapasitas dan jadwal penempatan yang tersedia."
        ],
        [
          "Apa bedanya kerja praktik mahasiswa dengan PKL siswa SMK di tempat ini?",
          "Kerja praktik mahasiswa menuntut ruang lingkup tugas setara proyek dengan deliverable terukur, sedangkan PKL SMK lebih berfokus pada pengenalan kompetensi dasar jurusan. Keduanya berlangsung di kantor yang sama, tetapi laporan, target capaian, dan pembimbing lapangan disesuaikan dengan jenjang pendidikan serta mata kuliah magang masing-masing peserta."
        ],
        [
          "Dokumen apa saja yang perlu disiapkan sebelum pengajuan kerja praktik?",
          "Siapkan proposal akademik dari kampus, surat pengantar resmi, dan dokumen pendukung seperti kerangka laporan sesuai templat yang tersedia. Cantumkan jurusan, target proyek, serta periode yang diinginkan. Dokumen lengkap mempercepat tim memeriksa kesesuaian ruang lingkup tugas sebelum memberi konfirmasi penempatan kepada mahasiswa dan dosen pembimbing."
        ],
        [
          "Berapa lama periode kerja praktik yang bisa diajukan mahasiswa?",
          "Periode tidak ditetapkan tunggal dalam artikel ini karena bergantung pada kesepakatan proposal akademik dan kapasitas pembimbing pada waktu tersebut. Cara paling aman adalah mencantumkan rentang tanggal yang diinginkan kampus saat mengajukan, lalu menunggu konfirmasi tertulis sebelum menetapkan jadwal akhir kerja praktik di lapangan."
        ],
        [
          "Bagaimana jika format proposal akademik kampus berbeda dari templat yang diminta?",
          "Sampaikan format proposal akademik kampusmu apa adanya saat menghubungi tim, lalu tanyakan bagian mana yang perlu disesuaikan dengan kerangka laporan kerja praktik di magang.web.id. Penyesuaian kecil pada struktur dokumen umumnya masih bisa diterima selama target proyek, periode, dan pembimbing tetap tercantum dengan jelas."
        ]
      ],
      "closingSection": {
        "id": "langkah-berikutnya",
        "heading": "Langkah berikutnya setelah menilai periode kerja praktik",
        "paragraphs": [
          "Setelah perbedaan kebutuhan, proposal akademik, target proyek, dokumen persetujuan, dan periode jelas, kamu siap mengajukan penempatan kerja praktik melalui kanal resmi.",
          "Ajukan kebutuhan spesifikmu: jurusan, target proyek, periode, dan nama dosen pembimbing. Pelajari <a href=\"https://magang.web.id/tempat-magang-malang/\">Magang Mahasiswa Malang</a>, siapkan dokumen dengan <a href=\"https://magang.web.id/dokumen-pkl/\">panduan dokumen pendukung</a>, lalu <a href=\"https://magang.web.id/daftar/\">ajukan lewat halaman pendaftaran</a> atau <a href=\"https://wa.me/6283153086173\" target=\"_blank\" rel=\"noopener\">diskusikan periode dengan admin magang.web.id</a>."
        ],
        "schemaDescription": "Setelah perbedaan kebutuhan, proposal akademik, target proyek, dokumen persetujuan, dan periode jelas, kamu siap mengajukan penempatan kerja praktik melalui kanal resmi."
      },
      "related": [
        [
          "Magang Mahasiswa Malang",
          "/tempat-magang-malang/"
        ],
        [
          "Dokumen pendukung PKL dan magang",
          "/dokumen-pkl/"
        ],
        [
          "Formulir pendaftaran magang",
          "/daftar/"
        ]
      ],
      "aboutName": "Tempat kerja praktik mahasiswa Malang",
      "citations": [
        "https://repositori.kemendikdasmen.go.id/34870/",
        "https://magang.web.id/tempat-magang-malang/",
        "https://magang.web.id/dokumen-pkl/"
      ],
      "itemList": {
        "name": "Langkah pengajuan kerja praktik mahasiswa Malang",
        "items": [
          "Cocokkan proposal akademik dengan ruang lingkup tugas",
          "Tetapkan target proyek yang terukur bersama mentor",
          "Lengkapi dokumen persetujuan dan surat pengantar kampus",
          "Konfirmasikan periode kerja praktik lebih awal",
          "Ajukan lewat halaman pendaftaran atau WhatsApp resmi"
        ]
      }
    },
  {
    "slug": "pembagian-divisi-pkl-kelompok-siswa-smk",
    "category": "Panduan PKL",
    "title": "Pembagian Divisi PKL Kelompok Siswa SMK Sebelum Mengajukan",
    "metaTitle": "Pembagian Divisi PKL Kelompok Siswa SMK Sebelum Mengajukan",
    "description": "Pembagian divisi PKL kelompok siswa SMK disusun dari daftar anggota, jurusan, dan jadwal bersama. Ajukan rencana kelompokmu ke magang.web.id.",
    "thumbnail": "/blog/pembagian-divisi-pkl-kelompok-siswa-smk.webp",
    "thumbnailAlt": "Peserta PKL bekerja berkelompok di depan laptop sebagai gambaran pembagian divisi PKL kelompok siswa SMK di Malang",
    "publishedAt": "18 Desember 2026",
    "datePublished": "2026-12-18T14:20:00+07:00",
    "dateModified": "2026-12-18T14:20:00+07:00",
    "readTime": "7 menit baca",
    "lead": "Bisa. Siswa satu sekolah dapat mengajukan PKL bersama sebagai satu kelompok. Pembagian divisi PKL kelompok siswa SMK disusun dari daftar anggota, jurusan masing-masing, dan jadwal bersama, lalu dikonfirmasi tempat PKL sebelum penempatan ditetapkan. Jadi, kelompok boleh mengusulkan, tetapi keputusan akhir tetap menunggu jawaban kapasitas dari perusahaan.",
    "summaryBullets": [
      "Susun daftar anggota lengkap dengan nama, kelas, dan jurusan setiap siswa.",
      "Cocokkan jurusan anggota dengan tiga divisi: Digital Marketing, DKV/Multimedia, serta Produksi dan Administrasi Operasional.",
      "Anggap usulan jumlah per divisi sebagai rencana, bukan kuota pasti.",
      "Sepakati jadwal bersama dengan guru pembimbing sebelum mengirim pengajuan.",
      "Simpan konfirmasi pembimbing dan jawaban tempat PKL secara tertulis."
    ],
    "sections": [
      {
        "id": "pembagian-divisi-kelompok",
        "heading": "Bagaimana pembagian divisi PKL kelompok siswa SMK bekerja?",
        "paragraphs": [
          "Kelompok siswa dapat mengusulkan divisi sesuai jurusan masing-masing, tetapi pembagian tugas dan kapasitas harus dikonfirmasi bersama perusahaan sebelum penempatan ditetapkan.",
          "Di magang.web.id, kegiatan PKL berlangsung di kantor CV. Saudagar Kaya Abadi, Cemorokandang, Kota Malang. Perusahaan ini memiliki tiga divisi utama: Digital Marketing (website, SEO, dan pemasaran), DKV/Multimedia (foto, video produk, dan desain), serta Produksi dan Administrasi Operasional (produksi souvenir, quality control, packaging, dan administrasi order).",
          "Karena divisinya berbeda, satu kelompok dari sekolah yang sama tidak harus duduk di meja yang sama. Siswa RPL bisa diusulkan ke Digital Marketing, siswa DKV ke DKV/Multimedia, dan siswa Perkantoran ke Produksi dan Administrasi Operasional. Usulan inilah yang disebut pembagian divisi."
        ],
        "subSections": [
          {
            "heading": "Langkah singkat menyusun pembagian divisi",
            "paragraphs": [
              "Urutannya sederhana: kumpulkan daftar anggota, cocokkan jurusan dengan divisi, tulis usulan jumlah per divisi, sepakati jadwal bersama dengan guru pembimbing, lalu kirim pengajuan dan tunggu konfirmasi. Setiap langkah dijelaskan di bawah agar kelompokmu tidak melewatkan data penting."
            ]
          }
        ],
        "schemaDescription": "Kelompok siswa dapat mengusulkan divisi sesuai jurusan masing-masing, tetapi pembagian tugas dan kapasitas harus dikonfirmasi bersama perusahaan sebelum penempatan ditetapkan."
      },
      {
        "id": "daftar-anggota",
        "heading": "Apa yang perlu diketahui tentang daftar anggota PKL?",
        "paragraphs": [
          "Daftar anggota PKL adalah data awal yang dibaca tempat PKL sebelum menilai apakah kelompokmu bisa diterima, jadi isinya harus lengkap dan konsisten dengan data sekolah.",
          "Tuliskan nama lengkap, kelas, jurusan, dan bidang yang diminati setiap siswa. Tambahkan nama ketua kelompok sebagai penghubung, serta nama guru pembimbing dari sekolah. Data yang rapi mempercepat tim menjawab pertanyaan kapasitas, karena mereka bisa langsung melihat berapa siswa yang mengarah ke tiap divisi."
        ],
        "table": {
          "headers": [
            "Data anggota",
            "Contoh isi",
            "Fungsi bagi tempat PKL"
          ],
          "rows": [
            [
              "Nama dan kelas",
              "Siswa A, kelas XI",
              "Identitas peserta di surat penerimaan"
            ],
            [
              "Jurusan",
              "RPL, DKV, atau Perkantoran",
              "Mencocokkan siswa dengan divisi"
            ],
            [
              "Usulan divisi",
              "Digital Marketing",
              "Bahan pengecekan kapasitas"
            ],
            [
              "Ketua kelompok",
              "Satu nama penghubung",
              "Jalur komunikasi selama pengajuan"
            ]
          ]
        },
        "image": {
          "src": "/galeri/aktivitas-siswi-pkl-digital-marketing-malang.webp",
          "alt": "Lima siswi PKL berbaju batik berfoto bersama di ruang kantor sebagai contoh anggota PKL kelompok siswa SMK",
          "width": 1672,
          "height": 941
        },
        "subSections": [
          {
            "heading": "Contoh konkret daftar anggota dan batas penerapannya",
            "paragraphs": [
              "Misalnya satu kelompok berisi enam siswa: dua siswa RPL, dua siswa DKV, dan dua siswa Perkantoran. Daftar anggotanya cukup berupa tabel nama, jurusan, dan usulan divisi. Batasnya, contoh ini hanya ilustrasi susunan data. Jumlah siswa yang benar-benar diterima di setiap divisi tetap mengikuti jawaban tempat PKL untuk periode sekolahmu."
            ]
          }
        ],
        "schemaDescription": "Daftar anggota PKL adalah data awal yang dibaca tempat PKL sebelum menilai apakah kelompokmu bisa diterima, jadi isinya harus lengkap dan konsisten dengan data sekolah."
      },
      {
        "id": "variasi-jurusan",
        "heading": "Bagaimana memeriksa variasi jurusan dalam kelompok?",
        "paragraphs": [
          "Variasi jurusan dalam kelompok diperiksa dengan mencocokkan kompetensi setiap anggota dengan tugas nyata di tiga divisi, bukan sekadar membagi rata jumlah siswa.",
          "Buka halaman <a href=\"/program/\">program PKL berdasarkan jurusan</a> untuk melihat tugas tiap bidang. Di sana terlihat, misalnya, siswa RPL belajar mengelola website katalog di Divisi Digital Marketing, sedangkan siswa Perkantoran belajar pencatatan pesanan dan administrasi di Divisi Produksi dan Administrasi Operasional. Kelompok yang jurusannya beragam biasanya lebih mudah dibagi ke beberapa divisi."
        ],
        "subSections": [
          {
            "heading": "Checklist bukti variasi jurusan",
            "paragraphs": [
              "Sebelum mengirim pengajuan, pastikan: (1) setiap anggota sudah mencantumkan jurusan sesuai data sekolah, (2) usulan divisi sudah sesuai halaman program, (3) tugas yang diminta sekolah untuk tiap jurusan sudah dicatat, dan (4) ada alternatif divisi bila pilihan pertama penuh. Checklist ini membantu guru pembimbing menilai kecocokan sejak awal."
            ]
          }
        ],
        "schemaDescription": "Variasi jurusan dalam kelompok diperiksa dengan mencocokkan kompetensi setiap anggota dengan tugas nyata di tiga divisi, bukan sekadar membagi rata jumlah siswa."
      },
      {
        "id": "kapasitas-divisi",
        "heading": "Kapasitas divisi PKL dalam konteks program",
        "paragraphs": [
          "Kapasitas divisi PKL adalah jumlah peserta yang dapat dibimbing satu divisi pada periode tertentu, sehingga angkanya bisa berubah dan wajib dikonfirmasi langsung.",
          "Setiap divisi punya mentor dan pekerjaan yang terbatas. Jika terlalu banyak siswa ditempatkan di satu divisi, bimbingan menjadi kurang fokus. Karena itu, halaman pendaftaran magang.web.id meminta calon peserta menyampaikan jurusan, jumlah peserta, serta tanggal mulai dan selesai, agar kuota divisi dapat dicek sebelum berkas dikirim."
        ],
        "image": {
          "src": "/galeri/pkl-produksi-hardbox-souvenir-malang.webp",
          "alt": "Dua siswi PKL merakit hardbox souvenir di lantai ruang produksi sebagai contoh tugas Divisi Produksi",
          "width": 1128,
          "height": 1394
        },
        "subSections": [
          {
            "heading": "Bagaimana membedakan data aktual dan contoh kapasitas divisi?",
            "paragraphs": [
              "Data aktual adalah jawaban tertulis tempat PKL tentang berapa siswa yang dapat diterima di tiap divisi untuk periode sekolahmu. Contoh di artikel, cerita kakak kelas, atau unggahan media sosial bukan data kapasitas. Simpan jawaban resmi itu, lalu sesuaikan pembagian divisi kelompok bila ada divisi yang tidak tersedia."
            ]
          }
        ],
        "schemaDescription": "Kapasitas divisi PKL adalah jumlah peserta yang dapat dibimbing satu divisi pada periode tertentu, sehingga angkanya bisa berubah dan wajib dikonfirmasi langsung."
      },
      {
        "id": "jadwal-bersama",
        "heading": "Bagaimana menilai jadwal bersama PKL kelompok?",
        "paragraphs": [
          "Jadwal bersama PKL dinilai dari kecocokan periode sekolah dengan ketersediaan divisi, sehingga seluruh anggota kelompok dapat mulai dan selesai pada tanggal yang sama.",
          "Mengajukan sebagai kelompok berarti tanggal mulai dan selesai sebaiknya seragam. Sampaikan periode dari sekolah sejak pesan pertama. Jam operasional umum di tempat PKL ini adalah Senin sampai Jumat pukul 08.00 sampai 16.00 WIB, sehingga kelompok juga perlu memastikan jadwal sekolah tidak bentrok dengan hari kerja tersebut."
        ],
        "subSections": [
          {
            "heading": "Pihak yang bertanggung jawab atas jadwal bersama",
            "paragraphs": [
              "Koordinator PKL atau bagian Hubin menetapkan periode dari sekolah. Guru pembimbing memastikan jadwal sesuai kebutuhan penilaian. Ketua kelompok menyampaikan periode itu kepada tempat PKL dan meneruskan jawabannya ke seluruh anggota. Tempat PKL kemudian mengonfirmasi apakah periode tersebut dapat diterima untuk divisi yang diusulkan."
            ]
          }
        ],
        "schemaDescription": "Jadwal bersama PKL dinilai dari kecocokan periode sekolah dengan ketersediaan divisi, sehingga seluruh anggota kelompok dapat mulai dan selesai pada tanggal yang sama."
      },
      {
        "id": "konfirmasi-pembimbing",
        "heading": "Apa yang harus dikonfirmasi terkait konfirmasi pembimbing PKL?",
        "paragraphs": [
          "Konfirmasi pembimbing PKL mencakup persetujuan guru pembimbing atas pembagian divisi dan kesediaan tempat PKL menyediakan mentor untuk setiap divisi yang diusulkan.",
          "Guru pembimbing perlu tahu siswa mana yang ditempatkan di divisi mana, karena format jurnal dan laporan bisa berbeda antarjurusan. Di sisi tempat PKL, peserta didampingi mentor praktisi di divisi masing-masing, mulai dari pengenalan di minggu pertama sampai evaluasi berkala."
        ],
        "subSections": [
          {
            "heading": "Bagaimana menindaklanjuti konfirmasi pembimbing melalui kanal resmi?",
            "paragraphs": [
              "Gunakan kanal yang tercantum di situs resmi. Untuk program di magang.web.id, ketua kelompok atau guru pembimbing dapat <a href=\"https://wa.me/6283153086173\" target=\"_blank\" rel=\"noopener\">menanyakan kapasitas divisi kepada admin magang.web.id lewat WhatsApp</a>, lalu meneruskan jawabannya kepada sekolah. Hindari nomor yang beredar di grup percakapan tanpa sumber jelas."
            ]
          },
          {
            "heading": "Bukti yang diperiksa sebelum memilih tempat PKL kelompok",
            "paragraphs": [
              "Baca halaman <a href=\"/tempat-pkl-malang/\">Tempat PKL di Malang untuk Siswa SMK</a> yang menyarankan pengajuan kelompok mencantumkan jumlah siswa dan jurusan masing-masing sebelum membuat komitmen jadwal. Lihat juga <a href=\"/aktivitas-magang/\">aktivitas harian peserta magang</a> untuk gambaran pekerjaan di tiap divisi. Jangan menganggap kuota sudah pasti sebelum ada jawaban tertulis."
            ]
          }
        ],
        "schemaDescription": "Konfirmasi pembimbing PKL mencakup persetujuan guru pembimbing atas pembagian divisi dan kesediaan tempat PKL menyediakan mentor untuk setiap divisi yang diusulkan."
      }
    ],
    "faqId": "faq-pkl-kelompok",
    "faqHeading": "Pertanyaan sebelum mengajukan program PKL kelompok",
    "faqIntro": "Pertanyaan berikut sering muncul dari siswa dan koordinator PKL yang ingin mengajukan PKL bersama teman satu sekolah.",
    "faqs": [
      [
        "Apakah bisa mendaftar PKL bersama teman satu sekolah?",
        "Bisa. Siswa satu sekolah dapat mengajukan PKL sebagai satu kelompok di magang.web.id. Sampaikan daftar anggota, jurusan masing-masing, jumlah siswa, dan periode dari sekolah sejak pengajuan pertama. Tempat PKL kemudian mengecek kapasitas setiap divisi sebelum memberi jawaban apakah seluruh anggota dapat diterima pada periode tersebut."
      ],
      [
        "Apakah semua anggota kelompok harus berada di divisi yang sama?",
        "Tidak harus. Anggota kelompok dapat diusulkan ke divisi berbeda sesuai jurusan, misalnya RPL ke Digital Marketing, DKV ke DKV/Multimedia, dan Perkantoran ke Produksi dan Administrasi Operasional. Pembagian akhir tetap mengikuti kapasitas divisi dan konfirmasi tempat PKL, jadi siapkan alternatif bila satu divisi sudah penuh."
      ],
      [
        "Berapa jumlah maksimal siswa dalam satu kelompok PKL?",
        "Jumlah maksimal tidak ditetapkan dalam artikel ini karena kapasitas bergantung pada divisi dan periode. Cara paling aman adalah menyebutkan jumlah siswa serta jurusan setiap anggota saat bertanya, lalu menunggu jawaban tertulis. Jika kapasitas terbatas, kelompok dapat dibagi ke beberapa divisi atau periode yang berbeda."
      ],
      [
        "Siapa yang sebaiknya menghubungi tempat PKL atas nama kelompok?",
        "Sebaiknya satu orang saja, yaitu ketua kelompok atau guru pembimbing, agar informasi tidak simpang siur. Orang ini mengirim daftar anggota, menanyakan kapasitas divisi, dan meneruskan setiap jawaban kepada anggota lain serta sekolah. Simpan semua percakapan resmi sebagai bukti sebelum berkas pengajuan dikirim."
      ],
      [
        "Apakah ada biaya untuk PKL kelompok di magang.web.id?",
        "Program PKL dan magang di magang.web.id tidak memungut biaya pendaftaran, baik untuk peserta perorangan maupun kelompok. Peserta yang menyelesaikan periode dengan baik mendapatkan penilaian sesuai format sekolah dan sertifikat dari CV. Saudagar Kaya Abadi. Biaya pribadi seperti transportasi dan makan tetap ditanggung masing-masing siswa."
      ]
    ],
    "closingSection": {
      "id": "langkah-berikutnya",
      "heading": "Langkah berikutnya setelah menilai konfirmasi pembimbing",
      "paragraphs": [
        "Setelah daftar anggota, variasi jurusan, kapasitas divisi, jadwal bersama, dan konfirmasi pembimbing jelas, kelompokmu siap mengajukan penempatan melalui kanal resmi.",
        "Ajukan kebutuhan spesifik kelompokmu: jumlah siswa, jurusan, usulan divisi, periode, dan nama guru pembimbing. Pelajari <a href=\"/program/\">pilihan program PKL berdasarkan bidang</a>, lalu <a href=\"/daftar/\">ajukan daftar anggota lewat halaman pendaftaran PKL</a> atau <a href=\"https://wa.me/6283153086173\" target=\"_blank\" rel=\"noopener\">diskusikan konfirmasi pembimbing dengan admin magang.web.id</a>."
      ],
      "schemaDescription": "Setelah daftar anggota, variasi jurusan, kapasitas divisi, jadwal bersama, dan konfirmasi pembimbing jelas, kelompokmu siap mengajukan penempatan melalui kanal resmi."
    },
    "related": [
      [
        "Tempat PKL di Malang untuk Siswa SMK",
        "/tempat-pkl-malang/"
      ],
      [
        "Program PKL berdasarkan jurusan",
        "/program/"
      ],
      [
        "Formulir pendaftaran PKL",
        "/daftar/"
      ]
    ],
    "aboutName": "Pembagian divisi PKL kelompok siswa SMK",
    "citations": [
      "https://repositori.kemendikdasmen.go.id/36483/",
      "https://magang.web.id/tempat-pkl-malang/",
      "https://magang.web.id/program/"
    ],
    "itemList": {
      "name": "Langkah pembagian divisi PKL kelompok siswa SMK",
      "items": [
        "Susun daftar anggota lengkap dengan jurusan",
        "Cocokkan variasi jurusan dengan tiga divisi",
        "Tanyakan kapasitas divisi untuk periode sekolah",
        "Sepakati jadwal bersama dengan guru pembimbing",
        "Simpan konfirmasi pembimbing secara tertulis",
        "Ajukan daftar anggota melalui halaman pendaftaran"
      ]
    },
    "relatedLinks": [
      "https://magang.web.id/program/",
      "https://magang.web.id/daftar/",
      "https://magang.web.id/aktivitas-magang/"
    ]
  },
  {
    "slug": "koordinasi-pkl-siswa-luar-kota-oleh-sekolah",
    "category": "Panduan PKL",
    "title": "Koordinasi PKL Siswa Luar Kota oleh Sekolah Jelang Berangkat",
    "metaTitle": "Koordinasi PKL Siswa Luar Kota oleh Sekolah Jelang Berangkat",
    "description": "Koordinasi PKL siswa luar kota oleh sekolah dimulai dari kota asal, tanggal, transportasi, dan kontak pendamping. Ajukan penempatan di Malang.",
    "thumbnail": "/blog/koordinasi-pkl-siswa-luar-kota-oleh-sekolah.webp",
    "thumbnailAlt": "Guru, siswa SMK, dan orang tua membahas peta rute dan jadwal sebagai koordinasi PKL siswa luar kota oleh sekolah",
    "publishedAt": "18 Desember 2026",
    "datePublished": "2026-12-18T12:20:00+07:00",
    "dateModified": "2026-12-18T12:20:00+07:00",
    "readTime": "7 menit baca",
    "lead": "Koordinasi PKL siswa luar kota oleh sekolah berarti sekolah mengonfirmasi penempatan di Malang lebih dulu, lalu mengatur jadwal, perjalanan, pendampingan, dan komunikasi dengan orang tua. Urutan ini mencegah siswa memesan tiket atau tempat tinggal sebelum tanggal PKL benar-benar disetujui tempat PKL.",
    "summaryBullets": [
      "Catat kota asal siswa dan bandingkan dengan lokasi PKL di Cemorokandang, Kota Malang.",
      "Pastikan sekolah, wali murid, dan siswa memegang dokumen persetujuan yang sama.",
      "Konfirmasi tanggal mulai dan selesai secara tertulis sebelum memesan perjalanan.",
      "Atur transportasi dan tempat tinggal hanya setelah penempatan disetujui.",
      "Simpan kontak pendamping dari sekolah dan dari tempat PKL melalui kanal resmi."
    ],
    "sections": [
      {
        "id": "kota-asal-dan-lokasi-malang",
        "heading": "Apa yang perlu diketahui tentang kota asal dan lokasi Malang?",
        "paragraphs": [
          "Sekolah perlu mencatat kota asal setiap siswa dan membandingkannya dengan lokasi PKL di Cemorokandang, Kota Malang, agar rencana perjalanan, waktu tempuh, dan tempat tinggal realistis.",
          "Informasi kota asal menentukan banyak keputusan lain. Siswa yang berangkat dari kota terdekat mungkin cukup pulang setiap akhir pekan, sedangkan siswa dari kota yang jauh biasanya membutuhkan tempat tinggal sementara selama periode PKL. Karena itu, data kota asal sebaiknya dicantumkan sejak pengajuan pertama, bukan setelah penempatan disetujui.",
          "Program PKL di magang.web.id dilaksanakan secara langsung di satu lokasi, yaitu kantor CV. Saudagar Kaya Abadi di Cemorokandang, Kecamatan Kedungkandang, Kota Malang. Tidak ada cabang di kota lain, sehingga siswa luar kota perlu hadir di Malang selama program berlangsung."
        ],
        "table": {
          "headers": [
            "Data yang dicatat sekolah",
            "Alasan data dibutuhkan",
            "Siapa yang mengisi"
          ],
          "rows": [
            [
              "Kota asal setiap siswa",
              "Menentukan perlu tidaknya tempat tinggal sementara",
              "Koordinator PKL bersama wali kelas"
            ],
            [
              "Jurusan dan bidang PKL yang diminati",
              "Mencocokkan siswa dengan divisi di tempat PKL",
              "Siswa dan guru pembimbing"
            ],
            [
              "Periode PKL dari sekolah",
              "Dasar konfirmasi tanggal ke tempat PKL",
              "Koordinator PKL atau Hubin"
            ],
            [
              "Kontak wali murid",
              "Komunikasi darurat dan izin perjalanan",
              "Wali kelas"
            ]
          ]
        },
        "subSections": [
          {
            "heading": "Contoh konkret kota asal dan lokasi Malang dan batas penerapannya",
            "paragraphs": [
              "Halaman <a href=\"/panduan-peserta-luar-kota/\">panduan peserta luar kota</a> menyebut calon peserta dari Pasuruan, Surabaya, Jakarta, Bandung, Yogyakarta, dan kota lain dapat mengajukan magang. Misalnya, sekolah dari Pasuruan dapat menghitung rute ke Cemorokandang, sedangkan sekolah dari Jakarta perlu merencanakan perjalanan antarkota dan tempat tinggal.",
              "Batas penerapannya jelas: contoh kota hanya menunjukkan bahwa peserta luar kota dapat mengajukan. Kuota, tanggal, dan bidang yang dibuka tetap harus dikonfirmasi untuk periode sekolahmu."
            ]
          }
        ],
        "schemaDescription": "Sekolah perlu mencatat kota asal setiap siswa dan membandingkannya dengan lokasi PKL di Cemorokandang, Kota Malang, agar rencana perjalanan, waktu tempuh, dan tempat tinggal realistis."
      },
      {
        "id": "koordinasi-sekolah",
        "heading": "Bagaimana memeriksa koordinasi PKL siswa luar kota oleh sekolah?",
        "paragraphs": [
          "Koordinasi sekolah PKL diperiksa dari surat pengantar, persetujuan wali murid, nama guru pembimbing, dan jawaban tertulis tempat PKL tentang kuota serta periode penempatan.",
          "Siswa luar kota tidak bisa langsung berkonsultasi dengan guru setiap hari selama PKL. Karena itu, semua kesepakatan penting sebaiknya tertulis sebelum berangkat. Koordinator PKL atau bagian Hubin (hubungan industri) biasanya menjadi penghubung resmi antara sekolah dan tempat PKL.",
          "Direktorat SMK menerbitkan Panduan Praktik Kerja Lapangan pada 2024 sebagai rujukan sekolah dalam merencanakan, melaksanakan, dan menilai PKL. Sekolah dapat memakai panduan itu untuk menentukan dokumen apa saja yang wajib ada sebelum siswa ditempatkan di luar kota."
        ],
        "image": {
          "src": "/galeri/seminar-workshop-pkl-smk-malang.webp",
          "alt": "Siswa SMK dari beberapa sekolah berseragam jurusan berfoto bersama di kantor tempat PKL di Malang",
          "width": 1448,
          "height": 1086
        },
        "subSections": [
          {
            "heading": "Checklist bukti koordinasi sekolah",
            "paragraphs": [
              "Sebelum siswa berangkat, pastikan sekolah memegang: (1) surat pengantar resmi, (2) surat izin atau persetujuan wali murid, (3) nama dan kontak guru pembimbing, (4) jawaban tempat PKL tentang kuota dan bidang, (5) tanggal mulai dan selesai yang sudah disepakati, serta (6) format jurnal dan laporan. Template persiapan berkas tersedia di halaman <a href=\"/dokumen-pkl/\">dokumen PKL</a>."
            ]
          }
        ],
        "schemaDescription": "Koordinasi sekolah PKL diperiksa dari surat pengantar, persetujuan wali murid, nama guru pembimbing, dan jawaban tertulis tempat PKL tentang kuota serta periode penempatan."
      },
      {
        "id": "konfirmasi-tanggal",
        "heading": "Mengapa konfirmasi tanggal PKL penting bagi siswa luar kota?",
        "paragraphs": [
          "Konfirmasi tanggal PKL penting karena tiket, tempat tinggal, izin orang tua, dan jadwal sekolah bergantung pada tanggal mulai dan selesai yang sudah disetujui tempat PKL.",
          "Bagi siswa yang tinggal di Malang, pergeseran jadwal satu minggu biasanya mudah diatasi. Bagi siswa luar kota, pergeseran yang sama bisa berarti tiket hangus atau sewa tempat tinggal yang tidak terpakai. Karena itu, sampaikan periode dari sekolah sejak pesan pertama dan minta tempat PKL menjawab apakah periode tersebut dapat diterima."
        ],
        "subSections": [
          {
            "heading": "Bagaimana membedakan data aktual dan contoh konfirmasi tanggal?",
            "paragraphs": [
              "Data aktual adalah tanggal yang dikonfirmasi tempat PKL secara tertulis untuk sekolahmu, termasuk hari pertama hadir. Contoh tanggal di artikel, unggahan media sosial, atau cerita angkatan sebelumnya bukan konfirmasi. Simpan pesan konfirmasi beserta tanggal diterima, lalu teruskan kepada guru pembimbing dan wali murid."
            ]
          }
        ],
        "schemaDescription": "Konfirmasi tanggal PKL penting karena tiket, tempat tinggal, izin orang tua, dan jadwal sekolah bergantung pada tanggal mulai dan selesai yang sudah disetujui tempat PKL."
      },
      {
        "id": "transportasi-setelah-persetujuan",
        "heading": "Bagaimana menilai transportasi setelah persetujuan PKL?",
        "paragraphs": [
          "Transportasi setelah persetujuan PKL dinilai dari rute kota asal ke Malang, perjalanan harian ke Cemorokandang, biaya selama program, dan siapa yang menanggung setiap bagian perjalanan.",
          "Urutan yang aman adalah: tunggu persetujuan penempatan, pastikan tanggal, baru pesan perjalanan antarkota. Setelah itu, cek rute harian dari calon tempat tinggal ke lokasi PKL pada jam berangkat dan pulang. Panduan peserta luar kota di magang.web.id juga menyarankan menghitung biaya perjalanan, makan, dan tempat tinggal sesuai lama program."
        ],
        "image": {
          "src": "/galeri/pelepasan-pkl-smk-nu-smkn-11-malang.webp",
          "alt": "Delapan siswa PKL berbaju batik berdiri berjajar di aula kantor tempat PKL di Malang saat pelepasan",
          "width": 1600,
          "height": 900
        },
        "subSections": [
          {
            "heading": "Pihak yang bertanggung jawab atas transportasi setelah persetujuan",
            "paragraphs": [
              "Tiga pihak perlu sepakat sejak awal. Wali murid memutuskan cara berangkat dan biaya pribadi siswa. Sekolah menentukan apakah ada pendampingan saat keberangkatan atau penjemputan. Siswa mencatat rute harian dan melaporkan alamat tempat tinggal kepada guru pembimbing. Tanyakan langsung kepada tempat PKL bila ada ketentuan hari pertama atau titik kedatangan."
            ]
          }
        ],
        "schemaDescription": "Transportasi setelah persetujuan PKL dinilai dari rute kota asal ke Malang, perjalanan harian ke Cemorokandang, biaya selama program, dan siapa yang menanggung setiap bagian perjalanan."
      },
      {
        "id": "kontak-pendamping",
        "heading": "Apa yang harus dikonfirmasi terkait kontak pendamping PKL?",
        "paragraphs": [
          "Kontak pendamping PKL yang perlu dikonfirmasi meliputi guru pembimbing sekolah, pembimbing dari tempat PKL, dan wali murid, lengkap dengan kanal komunikasi resmi masing-masing.",
          "Siswa luar kota membutuhkan jalur komunikasi yang jelas ketika ada izin sakit, perubahan jadwal, atau kendala perjalanan. Buat satu lembar kontak berisi nama, peran, dan kanal resmi setiap pendamping, lalu bagikan kepada siswa, wali murid, dan guru pembimbing."
        ],
        "subSections": [
          {
            "heading": "Bagaimana menindaklanjuti kontak pendamping melalui kanal resmi?",
            "paragraphs": [
              "Gunakan kontak yang tercantum di situs resmi tempat PKL, bukan nomor yang beredar di grup percakapan. Untuk program di magang.web.id, sekolah dapat <a href=\"https://wa.me/6283153086173\" target=\"_blank\" rel=\"noopener\">menghubungi admin magang.web.id lewat WhatsApp</a> untuk menanyakan siapa yang menjadi penghubung selama periode PKL."
            ]
          },
          {
            "heading": "Bukti yang diperiksa sebelum memilih tempat PKL untuk siswa luar kota",
            "paragraphs": [
              "Baca halaman <a href=\"/tempat-pkl-malang/\">Tempat PKL di Malang untuk Siswa SMK</a> untuk melihat bidang dan alur pengajuan. Gunakan informasi resmi tersebut sebagai bahan diskusi dengan sekolah, dan jangan menganggap kuota atau tanggal sudah pasti sebelum ada konfirmasi tertulis."
            ]
          }
        ],
        "schemaDescription": "Kontak pendamping PKL yang perlu dikonfirmasi meliputi guru pembimbing sekolah, pembimbing dari tempat PKL, dan wali murid, lengkap dengan kanal komunikasi resmi masing-masing."
      }
    ],
    "faqId": "faq-pkl-luar-kota",
    "faqHeading": "Pertanyaan umum tentang koordinasi PKL siswa luar kota",
    "faqIntro": "Pertanyaan berikut sering diajukan siswa, wali murid, dan koordinator PKL dari luar Malang sebelum mengajukan penempatan.",
    "faqs": [
      [
        "Apakah siswa dari luar Kota Malang bisa PKL di magang.web.id?",
        "Siswa dari luar Kota Malang dapat mengajukan PKL di magang.web.id. Program dilaksanakan secara langsung di Cemorokandang, Kota Malang, sehingga siswa perlu hadir di lokasi selama periode PKL. Sekolah sebaiknya menyampaikan kota asal, jurusan, jumlah siswa, dan periode sejak pengajuan pertama agar kuota dapat dicek."
      ],
      [
        "Kapan sekolah sebaiknya memesan transportasi untuk siswa PKL luar kota?",
        "Sekolah dan wali murid sebaiknya memesan transportasi setelah tempat PKL mengonfirmasi penempatan serta tanggal mulai secara tertulis. Memesan lebih awal berisiko jika jadwal bergeser. Setelah konfirmasi diterima, pesan perjalanan antarkota, lalu cek rute harian dari tempat tinggal ke lokasi PKL."
      ],
      [
        "Dokumen apa yang perlu disiapkan sekolah sebelum siswa berangkat?",
        "Dokumen yang umum disiapkan adalah surat pengantar sekolah, surat izin wali murid, data siswa, nama guru pembimbing, dan jawaban tempat PKL tentang kuota serta periode. Sekolah juga perlu menyiapkan format jurnal dan laporan. Konfirmasikan daftar final kepada tempat PKL sebelum berkas dikirim."
      ],
      [
        "Siapa yang menjadi pendamping siswa PKL luar kota selama di Malang?",
        "Pendamping siswa PKL luar kota terdiri dari guru pembimbing sekolah yang memantau dari jauh dan pembimbing dari tempat PKL yang mengarahkan pekerjaan harian. Wali murid tetap menjadi kontak darurat. Pastikan ketiga pihak memiliki kontak resmi satu sama lain sebelum siswa berangkat."
      ],
      [
        "Apakah magang.web.id punya cabang di kota lain untuk siswa luar kota?",
        "Magang.web.id tidak memiliki cabang di kota lain. Seluruh kegiatan PKL dilaksanakan di kantor CV. Saudagar Kaya Abadi, Cemorokandang, Kecamatan Kedungkandang, Kota Malang. Siswa dari luar kota perlu merencanakan perjalanan dan tempat tinggal sementara di Malang sesuai periode PKL yang sudah disetujui."
      ]
    ],
    "closingSection": {
      "id": "langkah-berikutnya",
      "heading": "Langkah berikutnya setelah menilai kontak pendamping",
      "paragraphs": [
        "Setelah kota asal, tanggal, transportasi, dan kontak pendamping jelas, sekolah dapat mengajukan penempatan siswa luar kota ke Malang melalui formulir atau kanal resmi.",
        "Ajukan kebutuhan spesifik sekolahmu: kota asal, jurusan, jumlah siswa, periode, dan nama guru pembimbing. Pelajari <a href=\"/program/\">pilihan program PKL berdasarkan bidang</a>, lalu isi <a href=\"/daftar/\">formulir pendaftaran PKL</a> atau <a href=\"https://wa.me/6283153086173\" target=\"_blank\" rel=\"noopener\">diskusikan kota asal dan kontak pendamping dengan admin magang.web.id</a>."
      ],
      "schemaDescription": "Setelah kota asal, tanggal, transportasi, dan kontak pendamping jelas, sekolah dapat mengajukan penempatan siswa luar kota ke Malang melalui formulir atau kanal resmi."
    },
    "related": [
      [
        "Panduan Magang di Malang untuk Peserta Luar Kota",
        "/panduan-peserta-luar-kota/"
      ],
      [
        "Tempat PKL di Malang untuk Siswa SMK",
        "/tempat-pkl-malang/"
      ],
      [
        "Formulir pendaftaran PKL",
        "/daftar/"
      ]
    ],
    "aboutName": "Koordinasi PKL siswa luar kota oleh sekolah",
    "citations": [
      "https://kurikulum.kemdikbud.go.id/file/1725502167_manage_file.pdf",
      "https://magang.web.id/tempat-pkl-malang/",
      "https://magang.web.id/panduan-peserta-luar-kota/"
    ],
    "itemList": {
      "name": "Langkah koordinasi PKL siswa luar kota oleh sekolah",
      "items": [
        "Catat kota asal dan bandingkan dengan lokasi PKL di Malang",
        "Periksa bukti koordinasi sekolah dan persetujuan wali murid",
        "Konfirmasi tanggal mulai dan selesai secara tertulis",
        "Atur transportasi setelah persetujuan penempatan",
        "Simpan kontak pendamping dari sekolah dan tempat PKL",
        "Ajukan penempatan melalui formulir atau kanal resmi"
      ]
    },
    "relatedLinks": [
      "https://magang.web.id/panduan-peserta-luar-kota/",
      "https://magang.web.id/tempat-pkl-malang/",
      "https://magang.web.id/daftar/"
    ]
  },
  {
    slug: 'perusahaan-yang-menerima-pkl-smk-di-malang',
    category: 'Panduan PKL',
    title: 'Perusahaan yang Menerima PKL SMK di Malang dan Cara Memilih',
    metaTitle: 'Perusahaan yang Menerima PKL SMK di Malang dan Cara Memilih',
    description:
      'Perusahaan yang menerima PKL SMK di Malang perlu dicek dari kanal resmi. Cocokkan bidang dengan jurusan dan periode, lalu konfirmasi ke sekolah.',
    thumbnail: '/blog/perusahaan-yang-menerima-pkl-smk-di-malang.webp',
    thumbnailAlt: 'Siswa SMK peserta PKL berfoto di depan kantor perusahaan yang menerima PKL SMK di Malang',
    publishedAt: '17 Desember 2026',
    datePublished: '2026-12-17T08:00:00+07:00',
    dateModified: '2026-12-17T08:00:00+07:00',
    readTime: '7 menit baca',
    lead: 'Perusahaan yang menerima PKL SMK di Malang dapat ditemukan melalui kanal resmi perusahaan dan daftar mitra sekolah. Periksa perusahaan penerima PKL dari kanal resmi, cocokkan bidang kerja dengan jurusan, lalu konfirmasikan kuota serta periode bersama guru pembimbing.',
    summaryBullets: [
      'Kelompokkan calon tempat PKL menurut bidang kerja, bukan sekadar nama perusahaan.',
      'Gunakan kanal resmi perusahaan untuk mengecek periode, kuota, dan syarat terbaru.',
      'Cocokkan tugas harian di perusahaan dengan kompetensi jurusan dan tujuan pembelajaran PKL.',
      'Ajukan penempatan setelah guru pembimbing atau koordinator Hubin memberi persetujuan.',
    ],
    sections: [
      {
        id: 'daftar-berdasar-bidang',
        heading: 'Apa yang perlu diketahui tentang daftar perusahaan berdasar bidang?',
        schemaDescription:
          'Daftar perusahaan berdasar bidang PKL membantu siswa SMK di Malang memilih tempat yang tugas hariannya sesuai jurusan, misalnya pengembangan web, desain, pemasaran, jaringan, atau administrasi.',
        paragraphs: [
          'Daftar perusahaan berdasar bidang PKL membantu siswa SMK di Malang memilih tempat yang tugas hariannya sesuai jurusan, misalnya pengembangan web, desain, pemasaran, jaringan, atau administrasi.',
          'Banyak siswa mencari perusahaan yang membuka PKL di Malang dengan mengumpulkan nama sebanyak mungkin. Cara yang lebih efektif adalah mengelompokkan calon tempat menurut pekerjaan yang benar-benar dilakukan peserta. Perusahaan merchandise, misalnya, bisa membutuhkan peserta untuk website katalog, foto produk, administrasi order, dan pengemasan sekaligus.',
        ],
        table: {
          headers: ['Bidang kerja', 'Jurusan yang biasanya relevan', 'Contoh tugas yang bisa ditanyakan'],
          rows: [
            ['Pengembangan website dan SEO', 'RPL, PPLG, Informatika', 'Perbaikan halaman katalog, pengujian formulir, riset kata kunci. <a href="/program/rpl/">Program PKL RPL</a>'],
            ['Desain dan foto produk', 'DKV, Multimedia', 'Foto produk di studio, desain mockup, konten media sosial. <a href="/program/dkv/">Program PKL DKV</a>'],
            ['Pemasaran digital', 'BDP, Pemasaran', 'Kalender konten, riset pasar, pengelolaan katalog digital. <a href="/program/bdp/">Program PKL BDP</a>'],
            ['Jaringan dan dukungan IT', 'TKJ, TJKT', 'Dokumentasi perangkat, troubleshooting, laporan sistem. <a href="/program/tkj/">Program PKL TKJ</a>'],
            ['Administrasi operasional', 'Perkantoran, MPLB', 'Pencatatan order, arsip digital, surat jalan. <a href="/program/perkantoran/">Program PKL Perkantoran</a>'],
          ],
        },
        subSections: [
          {
            heading: 'Contoh konkret daftar perusahaan berdasar bidang dan batas penerapannya',
            paragraphs: [
              'Sebagai contoh, CV. Saudagar Kaya Abadi di Cemorokandang, Kota Malang, pengelola magang.web.id, membuka penempatan PKL pada divisi Digital Marketing, DKV atau Multimedia, dan Produksi. Contoh ini menunjukkan cara membaca satu perusahaan berdasarkan bidangnya, bukan daftar lengkap semua perusahaan penerima PKL SMK 2027 di Malang.',
              'Batas penerapannya jelas: daftar berdasar bidang hanya menjadi titik awal. Ketersediaan kuota, tanggal mulai, dan bidang yang dibuka tetap harus dikonfirmasi langsung kepada perusahaan untuk periode yang kamu ajukan.',
            ],
          },
        ],
      },
      {
        id: 'cek-kanal-resmi',
        heading: 'Bagaimana memeriksa kanal resmi dan periode PKL?',
        schemaDescription:
          'Cek kanal resmi dan periode PKL dengan membuka situs atau kontak resmi perusahaan, mencatat tanggal pengecekan, lalu menanyakan kuota serta tanggal mulai untuk periode sekolahmu.',
        paragraphs: [
          'Cek kanal resmi dan periode PKL dengan membuka situs atau kontak resmi perusahaan, mencatat tanggal pengecekan, lalu menanyakan kuota serta tanggal mulai untuk periode sekolahmu.',
          'Informasi dari unggahan media sosial pihak ketiga atau grup percakapan sering sudah kedaluwarsa. Kanal resmi berupa situs perusahaan, alamat kantor yang bisa diverifikasi, dan kontak admin yang tercantum di situs tersebut. Simpan tangkapan layar halaman program beserta tanggal kamu membukanya agar mudah dibandingkan bila informasi berubah.',
        ],
        subSections: [
          {
            heading: 'Checklist bukti cek kanal resmi dan periode',
            paragraphs: [
              'Gunakan daftar berikut sebelum memasukkan perusahaan ke daftar pilihan: (1) situs atau halaman program resmi dapat dibuka, (2) alamat kantor jelas dan bisa dicek di peta, (3) bidang PKL yang dibuka tertulis, (4) periode atau cara menanyakan periode tersedia, (5) kontak admin berasal dari situs resmi, dan (6) persyaratan dokumen dari sekolah sudah diketahui.',
            ],
          },
        ],
      },
      {
        id: 'kesesuaian-kompetensi',
        heading: 'Mengapa kesesuaian kompetensi jurusan penting untuk penempatan PKL?',
        schemaDescription:
          'Kesesuaian kompetensi jurusan PKL penting karena PKL di SMK merupakan mata pelajaran dengan capaian pembelajaran yang dinilai sekolah, sehingga tugas di perusahaan harus mendukung capaian tersebut.',
        paragraphs: [
          'Kesesuaian kompetensi jurusan PKL penting karena PKL di SMK merupakan mata pelajaran dengan capaian pembelajaran yang dinilai sekolah, sehingga tugas di perusahaan harus mendukung capaian tersebut.',
          'Dalam Kurikulum Merdeka, Praktik Kerja Lapangan dirancang sebagai mata pelajaran di kelas XII untuk program tiga tahun dan kelas XIII untuk program empat tahun. Direktorat Jenderal Pendidikan Vokasi menerbitkan Panduan PKL sebagai Mata Pelajaran pada 2024 sebagai rujukan sekolah dalam merencanakan pelaksanaannya. Karena itu, sekolah biasanya menilai apakah pekerjaan di perusahaan relevan dengan kompetensi keahlian siswa.',
        ],
        image: {
          src: '/galeri/pkl-magang-jurusan-rpl-coding-website.webp',
          alt: 'Peserta PKL jurusan RPL menulis kode website di laptop pada perusahaan penerima PKL SMK di Malang',
          width: 1086,
          height: 1448,
        },
        subSections: [
          {
            heading: 'Bagaimana membedakan data aktual dan contoh kesesuaian kompetensi jurusan?',
            paragraphs: [
              'Data aktual adalah informasi yang dikonfirmasi perusahaan untuk periodemu, seperti bidang yang dibuka dan tugas yang akan dikerjakan. Contoh kesesuaian, seperti tabel di atas, hanya menggambarkan pola umum. Tanyakan satu contoh tugas nyata yang pernah dikerjakan peserta sebelumnya, lalu cocokkan dengan capaian pembelajaran dari sekolah.',
            ],
          },
        ],
      },
      {
        id: 'bukti-kegiatan-industri',
        heading: 'Bagaimana menilai bukti kegiatan industri di tempat PKL?',
        schemaDescription:
          'Bukti kegiatan industri PKL dinilai dari dokumentasi pekerjaan nyata, contoh hasil peserta sebelumnya, dan kejelasan pembimbing yang akan mendampingi siswa selama penempatan.',
        paragraphs: [
          'Bukti kegiatan industri PKL dinilai dari dokumentasi pekerjaan nyata, contoh hasil peserta sebelumnya, dan kejelasan pembimbing yang akan mendampingi siswa selama penempatan.',
          'Perusahaan yang aktif biasanya dapat menunjukkan galeri kegiatan, portofolio proyek, atau contoh tugas per divisi. Minta penjelasan tentang alat kerja yang digunakan, misalnya kamera dan lighting untuk foto produk atau laptop untuk pengembangan web. Bukti seperti ini membantu guru pembimbing menilai apakah siswa akan belajar dari pekerjaan nyata.',
        ],
        image: {
          src: '/galeri/pkl-jurusan-dkv-foto-produk-studio.webp',
          alt: 'Siswi PKL jurusan DKV memotret produk souvenir di studio sebagai bukti kegiatan industri PKL',
          width: 1600,
          height: 914,
        },
        subSections: [
          {
            heading: 'Pihak yang bertanggung jawab atas bukti kegiatan industri',
            paragraphs: [
              'Tiga pihak perlu terlibat: siswa yang mengumpulkan informasi awal, guru pembimbing atau koordinator Hubin yang menilai kesesuaian dengan program sekolah, dan pembimbing dari perusahaan yang menjelaskan tugas serta cara penilaian hasil kerja.',
            ],
          },
        ],
      },
      {
        id: 'konfirmasi-sekolah',
        heading: 'Apa yang harus dikonfirmasi terkait penerimaan sekolah?',
        schemaDescription:
          'Konfirmasi penerimaan sekolah PKL mencakup persetujuan guru pembimbing, surat pengantar, periode mulai dan selesai, format jurnal, serta cara penilaian dari perusahaan.',
        paragraphs: [
          'Konfirmasi penerimaan sekolah PKL mencakup persetujuan guru pembimbing, surat pengantar, periode mulai dan selesai, format jurnal, serta cara penilaian dari perusahaan.',
          'Jangan membuat komitmen jadwal dengan perusahaan sebelum sekolah menyetujui tempat tersebut. Sekolah sering memiliki daftar mitra industri dan tenggat pengumpulan surat balasan. Sampaikan tenggat itu pada pesan pertama kepada perusahaan agar proses konfirmasi tidak terlambat.',
        ],
        subSections: [
          {
            heading: 'Bagaimana menindaklanjuti konfirmasi penerimaan sekolah melalui kanal resmi?',
            paragraphs: [
              'Kirim pesan melalui kontak resmi perusahaan yang berisi nama sekolah, jurusan, jumlah siswa, bidang yang diminati, dan periode dari sekolah. Setelah perusahaan menjawab, teruskan informasi kuota dan persyaratan kepada guru pembimbing, lalu tunggu surat pengantar resmi sebelum mendaftar.',
            ],
          },
          {
            heading: 'Bukti yang diperiksa sebelum memilih tempat PKL',
            paragraphs: [
              'Baca halaman <a href="/tempat-pkl-malang/">Tempat PKL di Malang untuk Siswa SMK</a> untuk melihat bidang dan alur pengajuan. Gunakan informasi resmi tersebut sebagai bahan diskusi dengan sekolah, dan konfirmasikan kembali kuota serta periode yang belum tercantum.',
            ],
          },
        ],
      },
    ],
    faqId: 'pertanyaan-pkl',
    faqHeading: 'Pertanyaan sebelum mengajukan program',
    faqIntro:
      'Siswa dan koordinator PKL sering menanyakan hal yang sama sebelum memilih perusahaan. Jawaban berikut membantu menyiapkan pengajuan yang lebih rapi.',
    faqs: [
      [
        'Perusahaan apa saja yang menerima PKL SMK di Malang?',
        'Perusahaan yang menerima PKL SMK di Malang tersebar di lima bidang kerja: pengembangan website dan SEO, desain dan foto produk, pemasaran digital, jaringan dan dukungan IT, serta administrasi operasional sesuai jurusan RPL, DKV, BDP, TKJ, dan Perkantoran. Salah satu contohnya CV. Saudagar Kaya Abadi di Cemorokandang. Periksa kuota dan periode melalui kanal resmi tiap perusahaan.',
      ],
      [
        'Kapan siswa SMK sebaiknya mulai mencari tempat PKL?',
        'Siswa sebaiknya mulai mencari tempat PKL segera setelah sekolah mengumumkan periode pelaksanaan dan tenggat surat balasan. Catat tanggal mulai, tanggal selesai, dan tenggat tersebut sebagai acuan utama. Dengan waktu yang cukup, siswa bisa mengecek kanal resmi perusahaan, menanyakan kuota untuk tanggal yang tepat, dan tetap punya waktu menyiapkan dua atau tiga pilihan cadangan jika tempat pertama belum merespons.',
      ],
      [
        'Apakah PKL bisa diajukan secara berkelompok?',
        'PKL dapat diajukan secara berkelompok bila perusahaan memiliki kapasitas dan bidang yang cukup untuk menampung beberapa peserta sekaligus. Sebutkan jumlah siswa, jurusan masing-masing, dan bidang kerja yang diminati pada pesan pertama ke kanal resmi perusahaan, agar tim di sana bisa menilai pembagian divisi sebelum menyetujui periode penempatan kelompok.',
      ],
      [
        'Dokumen apa yang biasanya diminta perusahaan?',
        'Perusahaan biasanya meminta surat pengantar resmi dari sekolah, data lengkap siswa seperti nama dan jurusan, serta periode PKL yang sudah disetujui. Untuk bidang desain, foto produk, atau pengembangan web, beberapa perusahaan juga meminta contoh karya atau portofolio sederhana sebagai bahan penilaian awal. Konfirmasikan daftar dokumen final langsung ke perusahaan sebelum mengirim berkas lengkap.',
      ],
      [
        'Bagaimana jika perusahaan pilihan belum menjawab?',
        'Jika perusahaan pilihan belum menjawab dalam beberapa hari kerja, kirim satu pengingat sopan melalui kanal resmi yang sama, bukan grup pihak ketiga. Sambil menunggu, siapkan dua pilihan cadangan dengan bidang kerja serupa sesuai tabel di atas. Informasikan perkembangan ini kepada guru pembimbing agar tenggat surat balasan sekolah tetap terpenuhi.',
      ],
    ],
    closingSection: {
      id: 'langkah-berikutnya',
      heading: 'Langkah berikutnya setelah konfirmasi penerimaan sekolah',
      schemaDescription:
        'Setelah sekolah menyetujui, pilih bidang PKL yang sesuai jurusan, cek program di magang.web.id, lalu ajukan periode dan jumlah peserta melalui kanal resmi.',
      paragraphs: [
        'Setelah sekolah menyetujui, pilih bidang PKL yang sesuai jurusan, cek program di magang.web.id, lalu ajukan periode dan jumlah peserta melalui kanal resmi.',
        'Pelajari <a href="/program/">pilihan program PKL berdasarkan bidang</a> dan diskusikan konfirmasi penerimaan sekolah bersama tim. Jika data sudah lengkap, isi <a href="/daftar/">formulir pendaftaran PKL</a> atau <a href="https://wa.me/6283153086173" target="_blank" rel="noopener">tanyakan kuota dan periode lewat WhatsApp admin magang</a>.',
      ],
    },
    related: [
      ['Tempat PKL di Malang untuk Siswa SMK', '/tempat-pkl-malang/'],
      ['Pilihan program PKL dan magang', '/program/'],
      ['Formulir pendaftaran PKL', '/daftar/'],
    ],
    aboutName: 'Perusahaan yang menerima PKL SMK di Malang',
    citations: [
      'https://kurikulum.kemdikbud.go.id/file/1725502167_manage_file.pdf',
      'https://kurikulum.kemdikbud.go.id/file/cp/smk/183.%20CP%20Mata%20Pelajaran%20Praktik%20Kerja%20Lapangan.pdf',
      'https://magang.web.id/tempat-pkl-malang/',
    ],
    itemList: {
      name: 'Bidang perusahaan yang menerima PKL SMK di Malang',
      items: ['Pengembangan website dan SEO', 'Desain dan foto produk', 'Pemasaran digital', 'Jaringan dan dukungan IT', 'Administrasi operasional'],
    },
    relatedLinks: ['https://magang.web.id/tempat-pkl-malang/', 'https://magang.web.id/program/', 'https://magang.web.id/daftar/'],
  },
  {
    slug: 'perusahaan-yang-menerima-magang-mahasiswa-di-malang',
    category: 'Perbandingan',
    title: 'Daftar Perusahaan yang Menerima Magang Mahasiswa di Malang',
    metaTitle: 'Daftar Perusahaan yang Menerima Magang Mahasiswa di Malang',
    description:
      'Bandingkan perusahaan yang menerima magang mahasiswa di Malang menurut bidang dan sumber resmi. Cek syarat dan cara daftar sebelum mendaftar.',
    thumbnail: '/ruang-magang.webp',
    thumbnailAlt: 'Mahasiswa membandingkan program magang di Malang melalui laman resmi',
    publishedAt: '5 Desember 2026',
    datePublished: '2026-12-05T08:00:00+07:00',
    dateModified: '2026-12-05T08:00:00+07:00',
    readTime: '6 menit baca',
    lead: 'Perusahaan yang menerima magang mahasiswa di Malang mencakup penyedia merchandise, perusahaan digital, konsultan akuntansi, dan perusahaan dengan tim finance. Periksa syarat dan periode sebelum mendaftar.',
    summaryBullets: [
      'Daftar ini mencakup lima perusahaan atau penyedia program yang memiliki rujukan publik untuk mahasiswa.',
      'Halaman program dapat tersedia sepanjang tahun, sedangkan status posisi bisa berubah setiap periode.',
      'Bandingkan pekerjaan yang akan kamu jalani, kelengkapan administrasi kampus, jadwal, dan waktu tempuh.',
      'Ajukan pilihan melalui kanal perusahaan dan simpan bukti komunikasi untuk koordinasi dengan kampus.',
    ],
    sections: [
      {
        id: 'daftar-perusahaan',
        heading: 'Perusahaan mana yang bisa kamu cek lebih dulu?',
        schemaDescription:
          'Mahasiswa di Malang dapat menyaring program magang berdasarkan bidang kerja. Pilih jalur web, konten, akuntansi, pajak, atau finance sesuai jurusan dan tujuan belajar.',
        paragraphs: [
          'Mahasiswa di Malang dapat menyaring program magang berdasarkan bidang kerja. Pilih jalur web, konten, akuntansi, pajak, atau finance sesuai jurusan dan tujuan belajar.',
          'Per 5 Desember 2026, lima penyedia di bawah memiliki halaman program atau posisi yang bisa ditinjau. Status di tabel menggambarkan informasi publik saat pengecekan. Konfirmasi ketersediaan penempatan pada periode yang kamu inginkan sebelum mengurus dokumen kampus.',
        ],
        table: {
          headers: ['Perusahaan atau penyedia', 'Bidang yang ditampilkan', 'Informasi penerimaan yang bisa dicek'],
          rows: [
            [
              'CV. Saudagar Kaya Abadi',
              'Web dan data, pemasaran digital, DKV dan multimedia, serta administrasi operasional',
              'Pengajuan periode melalui formulir dan WhatsApp. Cek bidang dan kuota ke tim. <a href="/tempat-magang-malang/">Program mahasiswa Saka</a>',
            ],
            [
              'pkldisaka.id',
              'Program magang & PKL berbasis proyek (website, SEO, desain visual, dan produksi)',
              'Portal resmi pembinaan PKL dan magang di Malang yang memuat informasi divisi, galeri kegiatan, dan jalur pengajuan. <a href="https://pkldisaka.id/" target="_blank" rel="noopener">Program magang pkldisaka.id</a>',
            ],
            [
              'PT GLplus Mandiri Indonesia',
              'Akuntansi dan praktik sistem keuangan',
              'Laman program mencantumkan pendaftaran dibuka dan penempatan di kantor Malang saat diperiksa. <a href="https://glplusplus.com/pendaftaran?category=internship" target="_blank" rel="noopener">Program magang GLplus</a>',
            ],
            [
              'Dwi Achmad Tax Consulting',
              'Konsultasi pajak untuk jurusan terkait, termasuk Akuntansi',
              'Halaman program mencantumkan durasi tiga sampai enam bulan. Hubungi penyelenggara untuk periode dan ketersediaan. <a href="https://konsultanpajakdatc.com/magang" target="_blank" rel="noopener">Program magang DATC</a>',
            ],
            [
              'PT Alfath Corp Indonesia',
              'Finance Intern',
              'Halaman karier memuat posisi Finance Intern di Malang bertanggal 5 November 2026. Periksa status lamarannya di halaman perusahaan. <a href="https://karir.alfathcorp.id/karir/finance-intern-j0li2c" target="_blank" rel="noopener">Posisi Finance Intern Alfath</a>',
            ],
          ],
        },
        afterParagraphs: [
          'Magang.web.id dikelola CV. Saudagar Kaya Abadi. Program Saka disertakan dalam tabel agar kamu dapat membandingkannya dengan pilihan lain menurut bidang dan cara pengajuan yang sama.',
          'Sebagai pilihan tambahan di luar daftar perusahaan, mahasiswa yang tertarik ekosistem ekonomi kreatif dapat memeriksa program Malang Creative Center. Gunakan kanal resmi MCC untuk melihat divisi, syarat, dan batch yang disebut pada pengumuman terbaru. <a href="https://mcc.malangkota.go.id/internship/" target="_blank" rel="noopener">Program magang Malang Creative Center</a>',
        ],
      },
      {
        id: 'bandingkan-program',
        heading: 'Bagaimana membandingkan tempat magang mahasiswa?',
        schemaDescription:
          'Tempat magang mahasiswa yang sesuai memiliki pekerjaan yang relevan dengan jurusan, periode yang dapat disetujui kampus, pembimbing, dan hasil yang bisa dijelaskan dalam laporan.',
        paragraphs: [
          'Tempat magang mahasiswa yang sesuai memiliki pekerjaan yang relevan dengan jurusan, periode yang dapat disetujui kampus, pembimbing, dan hasil yang bisa dijelaskan dalam laporan.',
        ],
        subSections: [
          {
            heading: 'Pekerjaan apa yang akan kamu lakukan?',
            paragraphs: [
              'Tanyakan contoh satu tugas yang lazim dikerjakan intern dan bentuk hasil yang dinilai mentor. Untuk pengembangan web, jawabannya bisa berupa perbaikan komponen, pengujian formulir, atau dokumentasi kode. Untuk finance, tanyakan apakah posisinya berfokus pada rekap transaksi, pemeriksaan dokumen, atau dukungan administrasi pajak. Bandingkan jawaban tersebut dengan capaian mata kuliah magang.',
            ],
          },
          {
            heading: 'Informasi apa yang perlu masuk daftar pembanding?',
            paragraphs: [
              'Catat nama program, posisi, tanggal kamu mengecek, tenggat, tanggal mulai, lokasi, dokumen, dan tautan sumber resmi. Jika suatu laman menunjukkan program sepanjang tahun, beri catatan bahwa periode perlu dikonfirmasi. Jika perusahaan menampilkan satu batch dan batas waktunya, tulis tanggal yang tercantum agar daftar cadangan mudah diperbarui.',
            ],
          },
          {
            heading: 'Bagaimana membandingkan lokasi dan jadwal?',
            paragraphs: [
              'Hitung waktu perjalanan ke kantor pada jam masuk dan pulang, lalu cocokkan dengan jadwal kuliah. Mahasiswa yang menemukan tempat menarik di luar rute sehari-hari dapat menanyakan lokasi kerja yang tepat dan ketentuan hadir. Jadwal yang cocok membantu kamu memenuhi target jam sekaligus mengikuti agenda kampus selama magang.',
            ],
          },
        ],
      },
      {
        id: 'daftar-cadangan',
        heading: 'Bagaimana menyusun daftar cadangan yang realistis?',
        schemaDescription:
          'Mahasiswa dapat menyiapkan pilihan cadangan dengan bidang sejenis, tenggat berbeda, dan durasi yang sesuai agar pengajuan tetap berjalan saat pilihan utama belum terkonfirmasi.',
        paragraphs: [
          'Mahasiswa dapat menyiapkan pilihan cadangan dengan bidang sejenis, tenggat berbeda, dan durasi yang sesuai agar pengajuan tetap berjalan saat pilihan utama belum terkonfirmasi.',
          'Mulai dengan mencatat satu pilihan utama dan dua cadangan. Contohnya, mahasiswa Sistem Informasi yang ingin bekerja di pengembangan web bisa meninjau jalur magang di pkldisaka.id dan program mahasiswa Saka, lalu mencari kanal karier kampus untuk opsi tambahan. Mahasiswa Akuntansi dapat membandingkan jalur sistem akuntansi, pajak, dan finance internal sesuai hasil yang ingin dibawa ke kampus. <a href="/blog/tempat-magang-di-malang-jurusan-akuntansi/">Referensi magang jurusan Akuntansi di Malang</a>',
          'Bedakan jadwal pengajuan dengan jadwal keputusan. Jika kampus meminta surat balasan pada tanggal tertentu, sampaikan tenggat itu dalam pesan pertama. Saat jawaban perusahaan belum tersedia, konfirmasikan aturan kampus mengenai pengajuan paralel dan langkah yang perlu ditempuh sebelum menerima penempatan.',
          'Simpan salinan pengumuman yang kamu pakai sebagai rujukan bersama tanggal pemeriksaan. Bila informasi berpindah atau berubah, kamu bisa membandingkan pengumuman terbaru dengan catatan sebelumnya. Kebiasaan ini membantu saat koordinator kampus meminta penjelasan tentang periode atau dokumen yang belum diterima.',
          'Perhatikan juga siapa yang akan memeriksa hasil kerjamu. Jika perusahaan memberi lebih dari satu nama kontak, tanyakan siapa yang menangani administrasi dan siapa yang membimbing proyek. Dengan pembagian tersebut, kamu bisa mengirim pertanyaan jadwal atau dokumen ke orang yang tepat, serta menyampaikan kendala teknis kepada mentor yang bisa membantu.',
        ],
      },
    ],
    faqId: 'pertanyaan',
    faqHeading: 'Pertanyaan saat memilih perusahaan',
    faqIntro:
      'Sebelum mengajukan magang, mahasiswa perlu membedakan halaman program, pengumuman posisi, dan penempatan yang sudah dikonfirmasi. Masing-masing membutuhkan tindak lanjut yang berbeda dari pelamar.',
    faqs: [
      [
        'Apakah setiap perusahaan di tabel masih menerima peserta?',
        'Status tiap perusahaan mengikuti informasi pada laman resmi dan hasil konfirmasi admin. Program yang punya halaman publik bisa menerima pada periode tertentu atau menutup posisi ketika penempatan sudah penuh.',
      ],
      [
        'Apakah daftar ini mencakup magang berbayar?',
        'Keterangan uang saku perlu diperiksa pada pengumuman masing-masing. Jika ketentuannya belum tercantum, tanyakan melalui kanal perusahaan sebelum kamu memberikan persetujuan untuk menerima penempatan.',
      ],
      [
        'Bagaimana jika daftar perusahaan dari kampus berbeda?',
        'Gunakan daftar kampus sebagai acuan persetujuan program studi. Jika kampus menyediakan skema magang mandiri, tanyakan apakah perusahaan pilihanmu dapat diajukan untuk proses penilaian.',
      ],
    ],
    closingSection: {
      id: 'pilih-program',
      heading: 'Pilih program dan cek jalur pendaftarannya',
      schemaDescription:
        'Pilih perusahaan magang berdasarkan tugas dan periode yang bisa kamu jalani, kemudian cek persyaratan pada laman resmi sebelum menyiapkan CV dan surat kampus.',
      paragraphs: [
        'Pilih perusahaan magang berdasarkan tugas dan periode yang bisa kamu jalani, kemudian cek persyaratan pada laman resmi sebelum menyiapkan CV dan surat kampus.',
        'Jika ingin meninjau contoh proyek, bidang, dan lokasi Saka, baca <a href="/tempat-magang-malang/">halaman magang mahasiswa di Malang</a>. Untuk mengatur waktu pengajuan dan dokumen, ikuti <a href="/blog/cara-mulai-magang-mahasiswa-di-malang/">langkah mulai magang bagi mahasiswa</a>.',
      ],
    },
    related: [
      ['Halaman magang mahasiswa di Malang', '/tempat-magang-malang/'],
      ['Cara mulai magang bagi mahasiswa di Malang', '/blog/cara-mulai-magang-mahasiswa-di-malang/'],
    ],
    aboutName: 'Perusahaan penerima magang mahasiswa di Malang',
    citations: [
      'https://pkldisaka.id/',
      'https://glplusplus.com/pendaftaran?category=internship',
      'https://konsultanpajakdatc.com/magang',
      'https://karir.alfathcorp.id/karir/finance-intern-j0li2c',
      'https://mcc.malangkota.go.id/internship/',
    ],
    relatedLinks: [
      'https://magang.web.id/tempat-magang-malang/',
      'https://magang.web.id/blog/tempat-magang-di-malang-jurusan-akuntansi/',
      'https://magang.web.id/blog/cara-mulai-magang-mahasiswa-di-malang/',
    ],
  },
  {
    slug: 'cara-mulai-magang-mahasiswa-di-malang',
    category: 'Panduan Langkah',
    title: 'Cara Mulai Magang Mahasiswa di Malang Langkah Demi Langkah',
    metaTitle: 'Cara Mulai Magang Mahasiswa di Malang Langkah Demi Langkah',
    description:
      'Pelajari cara mulai magang bagi mahasiswa di Malang, dari cek aturan kampus dan CV hingga kirim pengajuan. Ikuti langkah sampai hari pertama.',
    thumbnail: '/portofolio/mentoring-peserta-pkl-dan-magang.webp',
    thumbnailAlt: 'Mahasiswa menyiapkan CV, jadwal, dan surat pengantar untuk magang',
    publishedAt: '5 Desember 2026',
    datePublished: '2026-12-05T08:00:00+07:00',
    dateModified: '2026-12-05T08:00:00+07:00',
    readTime: '6 menit baca',
    lead: 'Cara mulai magang bagi mahasiswa di Malang adalah mengecek aturan kampus, memilih posisi, menyiapkan dokumen, mengajukan periode, lalu mengonfirmasi tempat dan tanggal mulai.',
    summaryBullets: [
      'Tanyakan tenggat surat penerimaan, syarat semester, dan durasi ke koordinator magang kampus.',
      'Siapkan CV, rentang tanggal, dan portofolio jika pekerjaan yang dipilih memerlukannya.',
      'Konfirmasikan tugas, jadwal, format penilaian, dan kontak pembimbing sebelum hari pertama.',
      'Catat bukti komunikasi dan mulai isi logbook sejak pekerjaan pertama.',
    ],
    sections: [
      {
        id: 'sebelum-mencari',
        heading: 'Apa yang disiapkan sebelum mencari tempat magang?',
        schemaDescription:
          'Mahasiswa di Malang sebaiknya mulai dari ketentuan kampus tentang semester, periode, dokumen, penilaian, dan persetujuan tempat magang sebelum menyusun daftar perusahaan tujuan untuk mendaftar.',
        paragraphs: [
          'Mahasiswa di Malang sebaiknya mulai dari ketentuan kampus tentang semester, periode, dokumen, penilaian, dan persetujuan tempat magang sebelum menyusun daftar perusahaan tujuan untuk mendaftar.',
          'Catat tanggal ketika kampus meminta bukti penerimaan. Bedakan tenggat tersebut dari tanggal mulai bekerja. Jika waktu pengurusan surat kampus cukup panjang, informasi ini akan menentukan kapan kamu mulai menghubungi perusahaan. Minta juga format logbook dan rubrik penilaian agar perusahaan tahu tanggung jawab pembimbing selama magang.',
          'Sebagai contoh prosedur, portal Polinema menjelaskan bahwa mahasiswa dapat mengusulkan perusahaan untuk persetujuan kampus dalam skema Magang Mandiri. Prosedur dan kelayakan peserta tetap mengikuti ketentuan program studi masing-masing. <a href="https://simmagang.polinema.ac.id/" target="_blank" rel="noopener">Informasi Magang Mandiri Polinema</a>',
          'Buat sasaran yang konkret. Mahasiswa Informatika bisa menargetkan satu fitur yang diuji dan didokumentasikan. Mahasiswa DKV bisa menargetkan satu rangkaian foto produk dan catatan penyuntingan. Sasaran semacam ini mempermudah perusahaan menawarkan tugas yang sesuai dan membantu kamu menjelaskan manfaat magang saat meminta persetujuan dosen.',
        ],
      },
      {
        id: 'pilih-posisi',
        heading: 'Bagaimana memilih posisi dan menyiapkan dokumen?',
        schemaDescription:
          'Untuk mulai magang, mahasiswa perlu mencocokkan tugas dengan kompetensi jurusan, lalu menyiapkan CV, surat pengantar sesuai prosedur kampus, dan contoh pekerjaan yang relevan.',
        paragraphs: [
          'Untuk mulai magang, mahasiswa perlu mencocokkan tugas dengan kompetensi jurusan, lalu menyiapkan CV, surat pengantar sesuai prosedur kampus, dan contoh pekerjaan yang relevan.',
        ],
        orderedItems: [
          '<strong>Pilih pekerjaan.</strong> Ambil satu peran utama dan siapkan cadangan yang masih memenuhi target belajar.',
          '<strong>Susun CV.</strong> Tampilkan identitas, jurusan, keterampilan, proyek pilihan, dan kontak yang aktif.',
          '<strong>Tinjau format surat.</strong> Tanyakan pada kampus kapan surat pengantar diterbitkan dan data perusahaan apa yang diperlukan.',
          '<strong>Pilih contoh karya.</strong> Cantumkan kontribusi sendiri, terutama pada proyek kelompok. Pastikan tautan bisa dibuka penerima.',
          '<strong>Catat jadwal.</strong> Tulis tanggal mulai, tanggal selesai, tenggat surat balasan, dan pilihan periode alternatif jika ada.',
        ],
        afterParagraphs: [
          'Buka <a href="/blog/perusahaan-yang-menerima-magang-mahasiswa-di-malang/">daftar perusahaan penerima magang mahasiswa di Malang</a> untuk menyusun pilihan. Jika posisi memiliki syarat perangkat atau jadwal kantor, cek kecocokan sejak awal. Mahasiswa yang masih mengambil kuliah tatap muka dapat menanyakan hari wajib hadir sebelum menjanjikan jadwal tertentu.',
          'Gunakan nama file yang mudah dikenali, misalnya <code>CV-Nama-Jurusan.pdf</code>. Buka kembali PDF setelah diekspor untuk memastikan nomor telepon, alamat email, dan tautan portofolio dapat dibaca. Simpan salinan dokumen yang benar-benar dikirim supaya kamu bisa menjawab pertanyaan jika admin meminta data tambahan.',
        ],
      },
      {
        id: 'hubungi-perusahaan',
        heading: 'Bagaimana menghubungi perusahaan untuk mengajukan periode?',
        schemaDescription:
          'Pesan pengajuan magang sebaiknya menyebut nama, kampus, jurusan, bidang, tanggal yang diusulkan, dan pertanyaan tentang kuota agar perusahaan bisa menilai rencana penempatan sejak awal.',
        paragraphs: [
          'Pesan pengajuan magang sebaiknya menyebut nama, kampus, jurusan, bidang, tanggal yang diusulkan, dan pertanyaan tentang kuota agar perusahaan bisa menilai rencana penempatan sejak awal.',
        ],
        quote:
          'Selamat pagi. Saya Dita, mahasiswa Sistem Informasi di [nama kampus]. Saya ingin mengajukan magang pengembangan web untuk periode [tanggal mulai] sampai [tanggal selesai]. Apakah ada kuota untuk periode tersebut dan dokumen apa yang perlu saya siapkan? Terima kasih.',
        afterParagraphs: [
          'Untuk Saka, halaman daftar mempunyai enam isian utama, meliputi nama, jenjang, kampus, jurusan, bidang, dan periode saat ditinjau pada 5 Desember 2026. Formulir menyiapkan pesan WhatsApp untuk dicek sebelum dikirim. <a href="/daftar/">Formulir pengajuan magang Saka</a>',
          'Saat mendapat balasan, catat nama kontak, status, dan langkah berikutnya. Jika perusahaan memberi jadwal alternatif, bandingkan dengan kalender kampus sebelum membalas. Jika kamu sudah memberi komitmen kepada satu perusahaan, kabari pilihan lain yang sedang memproses dokumen agar mereka bisa menyesuaikan penempatan.',
        ],
        subSections: [
          {
            heading: 'Apa isi pesan tindak lanjut yang baik?',
            paragraphs: [
              'Sebutkan kapan pesan awal dikirim, posisi yang ditanyakan, dan tenggat kampus jika relevan. Pakai kanal yang sama agar riwayatnya mudah ditemukan. Beri ruang bagi perusahaan untuk memberi pembaruan sesuai alur seleksinya.',
            ],
          },
        ],
      },
      {
        id: 'hari-pertama',
        heading: 'Apa yang dilakukan menjelang hari pertama?',
        schemaDescription:
          'Menjelang hari pertama magang, mahasiswa perlu memastikan lokasi, jam hadir, kontak pembimbing, perlengkapan, agenda orientasi, dan format pencatatan pekerjaan yang digunakan oleh perusahaan.',
        paragraphs: [
          'Menjelang hari pertama magang, mahasiswa perlu memastikan lokasi, jam hadir, kontak pembimbing, perlengkapan, agenda orientasi, dan format pencatatan pekerjaan yang digunakan oleh perusahaan.',
          'Siapkan rute ke kantor dan simpan nomor pembimbing. Tanyakan apakah perlu membawa laptop, kartu identitas, atau dokumen kampus. Pahami juga tata tertib penggunaan perangkat dan penyimpanan dokumen. Jika pekerjaan menyentuh data pelanggan, pastikan batas akses dan dokumentasi untuk laporan sudah dibicarakan.',
          'Pada akhir hari pertama, catat tanggal, pekerjaan, hasil awal, pertanyaan yang belum terjawab, dan tindak lanjut. Jika ada orientasi tanpa pekerjaan proyek, logbook tetap dapat mencatat materi orientasi dan tugas yang disepakati. Gunakan format kampus jika ada. <a href="/dokumen-pkl/">Dokumen dan referensi pencatatan kegiatan</a>',
        ],
        subSections: [
          {
            heading: 'Bagaimana memulai minggu pertama dengan target yang jelas?',
            paragraphs: [
              'Minta contoh hasil yang dianggap selesai oleh mentor. Sebuah tugas web, misalnya, bisa dianggap lengkap ketika perbaikan diuji pada perangkat yang disepakati dan langkah uji dicatat. Jika tugas belum jelas, rangkum kembali permintaan mentor dalam satu kalimat lalu minta konfirmasi sebelum mulai.',
            ],
          },
        ],
      },
    ],
    faqId: 'pertanyaan',
    faqHeading: 'Pertanyaan sebelum mulai magang',
    faqIntro:
      'Pertanyaan yang sering muncul menjelang magang berkaitan dengan waktu menyiapkan berkas, format portofolio, dan langkah yang harus diambil saat perubahan jadwal terjadi.',
    faqs: [
      [
        'Kapan sebaiknya mulai menyiapkan berkas magang?',
        'Mulai setelah memperoleh kalender dan tenggat administrasi kampus. Sisakan waktu untuk meminta surat pengantar, menunggu respons perusahaan, dan menyiapkan pilihan cadangan jika periode awal belum tersedia.',
      ],
      [
        'Bagaimana jika saya belum punya portofolio profesional?',
        'Gunakan satu tugas kuliah, proyek organisasi, atau proyek mandiri yang relevan. Jelaskan masalah, kontribusi pribadi, dan hasil agar perusahaan bisa menilai kemampuanmu dari contoh yang jelas.',
      ],
      [
        'Apa yang dilakukan jika tanggal mulai berubah?',
        'Hubungi koordinator kampus dan kontak perusahaan. Minta konfirmasi jadwal baru, lalu sesuaikan surat, logbook, dan rencana kehadiran sesuai prosedur yang berlaku.',
      ],
    ],
    closingSection: {
      id: 'mulai-pengajuan',
      heading: 'Mulai dari tanggal dan target belajar',
      schemaDescription:
        'Tetapkan tanggal yang dapat disetujui kampus dan satu target belajar, lalu gunakan keduanya untuk memilih perusahaan dan menyampaikan pengajuan yang rinci serta mudah ditindaklanjuti.',
      paragraphs: [
        'Tetapkan tanggal yang dapat disetujui kampus dan satu target belajar, lalu gunakan keduanya untuk memilih perusahaan dan menyampaikan pengajuan yang rinci serta mudah ditindaklanjuti.',
        'Jika kamu tertarik pada proyek web, konten, atau operasional di Cemorokandang, baca <a href="/tempat-magang-malang/">program magang mahasiswa di Malang bersama Saka</a> untuk mengecek bidang sebelum mengajukan periode.',
      ],
    },
    related: [
      ['Daftar perusahaan penerima magang mahasiswa di Malang', '/blog/perusahaan-yang-menerima-magang-mahasiswa-di-malang/'],
      ['Program magang mahasiswa di Malang bersama Saka', '/tempat-magang-malang/'],
    ],
    aboutName: 'Pengajuan magang mahasiswa di Malang',
    citations: ['https://simmagang.polinema.ac.id/'],
    relatedLinks: [
      'https://magang.web.id/blog/perusahaan-yang-menerima-magang-mahasiswa-di-malang/',
      'https://magang.web.id/daftar/',
      'https://magang.web.id/dokumen-pkl/',
      'https://magang.web.id/tempat-magang-malang/',
    ],
  },
  {
    slug: 'tempat-magang-di-malang-jurusan-akuntansi',
    category: 'Jurusan Akuntansi',
    title: 'Tempat Magang di Malang Khusus Jurusan Akuntansi Kampus',
    metaTitle: 'Tempat Magang di Malang Khusus Jurusan Akuntansi Kampus',
    description:
      'Cari tempat magang Akuntansi di Malang? Bandingkan program akuntansi, finance, dan pajak lewat sumber resmi. Cek tugas dan syaratnya di sini.',
    thumbnail: '/galeri/pkl-jurusan-perkantoran-administrasi-order.webp',
    thumbnailAlt: 'Mahasiswa Akuntansi memeriksa rekap transaksi dengan data simulasi',
    publishedAt: '5 Desember 2026',
    datePublished: '2026-12-05T08:00:00+07:00',
    dateModified: '2026-12-05T08:00:00+07:00',
    readTime: '6 menit baca',
    lead: 'Tempat magang di Malang untuk jurusan Akuntansi mencakup konsultan sistem keuangan, konsultan pajak, dan divisi finance perusahaan. Pilih berdasarkan tugas, syarat, dan periode.',
    summaryBullets: [
      'GLplus punya program praktik Akuntansi di kantor Malang, sementara DATC menawarkan jalur konsultasi pajak.',
      'Halaman karier Alfath memuat posisi Finance Intern. Periksa status penerimaan sebelum mengajukan dokumen.',
      'Pilih penempatan berdasarkan jenis pekerjaan yang ingin dilatih, seperti pencatatan, rekonsiliasi, administrasi pajak, atau pemeriksaan dokumen.',
      'Sepakati bentuk laporan dengan pembimbing jika pekerjaan melibatkan data keuangan perusahaan.',
    ],
    sections: [
      {
        id: 'daftar-akuntansi',
        heading: 'Di mana mahasiswa Akuntansi bisa mencari magang?',
        schemaDescription:
          'Mahasiswa Akuntansi di Malang dapat memeriksa program GLplus, DATC, dan posisi Finance Intern Alfath berdasarkan fokus akuntansi, perpajakan, atau operasional keuangan internal.',
        paragraphs: [
          'Mahasiswa Akuntansi di Malang dapat memeriksa program GLplus, DATC, dan posisi Finance Intern Alfath berdasarkan fokus akuntansi, perpajakan, atau operasional keuangan internal.',
          'Per 5 Desember 2026, ketiga rujukan berikut menyediakan halaman program atau posisi yang dapat diperiksa. Gunakan status yang ditampilkan sebagai titik awal dan konfirmasikan ketersediaan pada tanggal yang diminta kampus.',
        ],
        table: {
          headers: ['Penyedia', 'Fokus pembelajaran', 'Syarat atau status yang tercantum'],
          rows: [
            [
              'PT GLplus Mandiri Indonesia',
              'Praktik akuntansi dan sistem keuangan, dengan studi kasus bisnis',
              'Halaman menampilkan pendaftaran dibuka untuk program Akuntansi dengan penempatan WFO di kantor Malang saat diperiksa. <a href="https://glplusplus.com/pendaftaran?category=internship" target="_blank" rel="noopener">Program Akuntansi GLplus</a>',
            ],
            [
              'Dwi Achmad Tax Consulting',
              'Konsultasi pajak dan kegiatan pendukung perpajakan',
              'Halaman menyebut durasi tiga sampai enam bulan dan mengutamakan jurusan terkait, termasuk Akuntansi. Konfirmasi jadwal penerimaan. <a href="https://konsultanpajakdatc.com/magang" target="_blank" rel="noopener">Program magang DATC</a>',
            ],
            [
              'PT Alfath Corp Indonesia',
              'Administrasi keuangan dan perpajakan pada divisi internal',
              'Posisi Finance Intern di Malang dipublikasikan 5 November 2026. Laman menyebut mahasiswa minimal semester lima dari jurusan relevan. Cek status di situs karier. <a href="https://karir.alfathcorp.id/karir/finance-intern-j0li2c" target="_blank" rel="noopener">Posisi Finance Intern Alfath</a>',
            ],
          ],
        },
        afterParagraphs: [
          'Untuk rujukan tambahan, kanal karier kampus bisa memuat program dengan ketentuan peserta tertentu. Misalnya, halaman Sahabat Internship Program dari CDC STIE MCE mencantumkan kegiatan administrasi dan pendataan untuk peserta Akuntansi serta Manajemen dari kampus tersebut. Verifikasi periode dan akses program dengan pengelola kampus sebelum menjadikannya opsi. <a href="https://cdc.stie-mce.ac.id/internship-magang/sahabat-internship-program/" target="_blank" rel="noopener">Sahabat Internship Program</a>',
        ],
      },
      {
        id: 'beda-bidang',
        heading: 'Apa beda magang Akuntansi, Finance, dan Pajak?',
        schemaDescription:
          'Magang Akuntansi berfokus pada pencatatan dan pelaporan, Finance pada operasional keuangan, dan Pajak pada administrasi perpajakan. Rincian tugas ditentukan oleh masing-masing penyelenggara.',
        paragraphs: [
          'Magang Akuntansi berfokus pada pencatatan dan pelaporan, Finance pada operasional keuangan, dan Pajak pada administrasi perpajakan. Rincian tugas ditentukan oleh masing-masing penyelenggara.',
        ],
        subSections: [
          {
            heading: 'Kapan sebaiknya memilih jalur Akuntansi?',
            paragraphs: [
              'Pilih jalur Akuntansi bila kamu ingin memperkuat pemahaman tentang pencatatan dan penyusunan informasi keuangan. Tanyakan apakah intern berlatih memeriksa bukti, mengelompokkan transaksi, atau membuat rekap di bawah pengawasan. Jika program menggunakan perangkat lunak akuntansi, pahami peran intern dalam mengolah atau memeriksa data.',
            ],
          },
          {
            heading: 'Kapan jalur Finance lebih sesuai?',
            paragraphs: [
              'Pilih Finance jika kamu ingin melihat bagaimana perusahaan menjalankan operasi keuangan, misalnya memeriksa kelengkapan tagihan, mendukung rekonsiliasi, atau mengarsip dokumen. Tanyakan jenis transaksi yang ditangani, bentuk supervisinya, dan apakah ada pekerjaan rutin yang bisa dijelaskan di logbook.',
            ],
          },
          {
            heading: 'Kapan memilih jalur Pajak?',
            paragraphs: [
              'Pilih jalur Pajak jika kamu ingin mendalami alur administrasi dan dokumentasi perpajakan. Tanyakan jenis tugas yang dapat dibantu mahasiswa, pendamping yang memeriksa pekerjaan, dan cara memakai data contoh untuk laporan. Cek pula apakah perusahaan menerima jurusan dan jenjangmu pada batch tersebut.',
            ],
          },
        ],
      },
      {
        id: 'evaluasi-program',
        heading: 'Bagaimana menilai tugas dan kecocokan dengan kampus?',
        schemaDescription:
          'Pilih magang Akuntansi dengan contoh tugas yang jelas, akses data yang sesuai, pembimbing yang tersedia, dan hasil evaluasi yang dapat dipakai untuk kebutuhan kampus.',
        paragraphs: [
          'Pilih magang Akuntansi dengan contoh tugas yang jelas, akses data yang sesuai, pembimbing yang tersedia, dan hasil evaluasi yang dapat dipakai untuk kebutuhan kampus.',
          'Sebelum mendaftar, tanyakan contoh tugas satu minggu dan bentuk laporan yang dapat disusun. Mahasiswa yang ingin belajar rekonsiliasi dapat menanyakan apakah ada contoh proses pencocokan transaksi. Mahasiswa yang ingin meneliti penggunaan sistem akuntansi dapat menanyakan apakah lingkungan latihan atau data anonim tersedia untuk menjelaskan proses.',
          'Bawa rubrik penilaian atau format logbook saat berdiskusi. Bila kampus meminta bukti kegiatan, sepakati alternatif yang memungkinkan, seperti diagram alur dokumen, data simulasi, atau deskripsi metode kerja yang ditinjau pembimbing. Informasi rekening, daftar gaji, dan dokumen transaksi perusahaan hanya boleh digunakan sesuai izin yang diberikan.',
          'Periksa durasi, lokasi, dan jadwal hadir sebelum mengajukan surat kampus. Misalnya, durasi tiga sampai enam bulan yang tercantum pada program DATC perlu dicocokkan dengan kalender kuliah dan ketentuan program studi kamu. Untuk prosedur awal pengajuan, lihat <a href="/blog/cara-mulai-magang-mahasiswa-di-malang/">cara mulai magang bagi mahasiswa</a>.',
          'Jika posisi meminta tes, siapkan latihan yang menggambarkan tugasnya. Untuk pekerjaan rekap, coba susun tabel transaksi dengan tanggal, kategori, dan nomor bukti, lalu tandai entri yang perlu dikonfirmasi. Untuk posisi sistem akuntansi, siapkan penjelasan singkat tentang cara memeriksa ketidaksesuaian angka. Pakai data contoh agar berkas latihan aman dibagikan.',
          'Bandingkan juga proses berangkat dan pulang dengan jam kuliah. Untuk program WFO, minta alamat penempatan dan jam kerja yang akan ditulis di pengajuan. Jika jurusan menghitung jam kehadiran dari logbook, tanyakan apakah pembimbing perusahaan dapat memeriksa dan menandatangani catatan secara berkala. Cocokkan jawaban itu dengan rubrik kampus sebelum memilih tempat.',
        ],
      },
    ],
    faqId: 'pertanyaan',
    faqHeading: 'Pertanyaan mahasiswa Akuntansi',
    faqIntro:
      'Mahasiswa Akuntansi perlu mengecek persyaratan semester, perangkat yang digunakan, dan kebijakan penggunaan data sebelum memilih penempatan untuk memenuhi target pembelajaran dan laporan kampus.',
    faqs: [
      [
        'Apakah mahasiswa D3 Akuntansi bisa magang di perusahaan di atas?',
        'Kelayakan mahasiswa D3 Akuntansi mengikuti kualifikasi tiap program. Periksa jenjang yang diterima, semester minimum, dan dokumen yang diperlukan pada laman resmi atau lewat kontak penyelenggara.',
      ],
      [
        'Perlukah menguasai Excel sebelum melamar?',
        'Kemampuan spreadsheet dasar berguna untuk pengecekan dan rekap data. Pelajari filter, format angka, dan rumus dasar, lalu cek apakah posisi mensyaratkan kemampuan lanjutan atau aplikasi akuntansi tertentu.',
      ],
      [
        'Apakah pekerjaan magang bisa dijadikan bahan laporan?',
        'Kegiatan magang dapat dijelaskan dalam laporan sesuai izin perusahaan dan arahan dosen. Jika data asli bersifat terbatas, minta persetujuan untuk menggunakan data simulasi atau deskripsi prosedur.',
      ],
    ],
    closingSection: {
      id: 'pilih-penempatan',
      heading: 'Cocokkan pilihan dengan tugas yang ingin dilatih',
      schemaDescription:
        'Pilih program magang Akuntansi berdasarkan pekerjaan yang ingin dilatih, lalu pastikan periode, jenjang yang diterima, pembimbing, dan format hasil sesuai dengan aturan kampus.',
      paragraphs: [
        'Pilih program magang Akuntansi berdasarkan pekerjaan yang ingin dilatih, lalu pastikan periode, jenjang yang diterima, pembimbing, dan format hasil sesuai dengan aturan kampus.',
        'Jika masih membandingkan bidang lain, gunakan <a href="/tempat-magang-malang/">program magang mahasiswa di Malang</a> untuk melihat cakupan Saka dan <a href="/blog/perusahaan-yang-menerima-magang-mahasiswa-di-malang/">daftar perusahaan penerima magang mahasiswa</a> untuk meninjau pilihan lintas jurusan.',
      ],
    },
    related: [
      ['Cara mulai magang bagi mahasiswa di Malang', '/blog/cara-mulai-magang-mahasiswa-di-malang/'],
      ['Daftar perusahaan penerima magang mahasiswa di Malang', '/blog/perusahaan-yang-menerima-magang-mahasiswa-di-malang/'],
    ],
    aboutName: 'Magang Akuntansi di Malang',
    citations: [
      'https://glplusplus.com/pendaftaran?category=internship',
      'https://konsultanpajakdatc.com/magang',
      'https://karir.alfathcorp.id/karir/finance-intern-j0li2c',
      'https://cdc.stie-mce.ac.id/internship-magang/sahabat-internship-program/',
    ],
    relatedLinks: [
      'https://magang.web.id/blog/cara-mulai-magang-mahasiswa-di-malang/',
      'https://magang.web.id/tempat-magang-malang/',
      'https://magang.web.id/blog/perusahaan-yang-menerima-magang-mahasiswa-di-malang/',
    ],
  },
  {
    slug: 'pendaftaran-pkl-smk-malang-2027',
    category: 'Panduan PKL',
    title: 'Pendaftaran PKL SMK Malang 2027 Rencana hingga Konfirmasi',
    metaTitle: 'Pendaftaran PKL SMK Malang 2027 Rencana hingga Konfirmasi',
    description:
      'Daftar PKL SMK Malang 2027 mulai dari kalender sekolah, pilihan jurusan, dan data peserta. Cek kuota lewat kanal resmi sebelum mengajukan jadwal.',
    thumbnail: '/blog/pendaftaran-pkl-smk-malang-2027.webp',
    thumbnailAlt: 'Peserta PKL jurusan RPL menulis kode website di laptop, ilustrasi pendaftaran PKL SMK Malang 2027',
    publishedAt: '18 Desember 2026',
    datePublished: '2026-12-18T08:00:00+07:00',
    dateModified: '2026-12-18T08:00:00+07:00',
    readTime: '6 menit baca',
    lead:
      '<strong>Pendaftaran PKL SMK Malang 2027 dimulai dari rencana sekolah, yaitu memastikan kalender, jurusan, dan jumlah peserta. Setelah itu, cek kuota dan tindak lanjut melalui kanal resmi sebelum mengirim berkas.</strong>',
    summaryBullets: [
      'Mulai dari kalender sekolah dan periode PKL yang sudah ditetapkan guru pembimbing.',
      'Pastikan pilihan jurusan dan bukti pendukungnya sudah siap sebelum menghubungi tempat PKL.',
      'Catat jumlah dan data peserta secara akurat, karena data ini dipakai untuk penempatan.',
      'Tanyakan status kuota dan tindak lanjut melalui kanal resmi, bukan dari informasi yang beredar.',
    ],
    sections: [
      {
        id: 'kalender-sekolah',
        heading: 'Apa yang perlu diketahui tentang kalender sekolah?',
        schemaDescription:
          'Kalender sekolah menentukan kapan PKL dapat dijalankan, sehingga siswa perlu mencocokkan periode pelaksanaan dengan jadwal sekolah sebelum mengajukan tanggal.',
        paragraphs: [
          '<strong>Kalender sekolah menentukan kapan PKL dapat dijalankan dan kapan laporan harus dikumpulkan. Periode ini biasanya diumumkan sekolah, sehingga siswa perlu memeriksanya lebih dulu sebelum menghubungi tempat PKL.</strong>',
          'Catat tanggal mulai, tanggal selesai, dan tenggat surat balasan dari sekolah. Informasi ini menjadi dasar untuk memilih tanggal yang realistis, tanpa menebak jadwal dari unggahan pihak ketiga.',
        ],
        subSections: [
          {
            heading: 'Contoh konkret kalender sekolah dan batas penerapannya',
            paragraphs: [
              'Misalnya sekolah menetapkan periode PKL dan batas pengumpulan surat balasan. Dari dua tanggal itu, siswa dapat menentukan kapan harus meminta kuota ke tempat PKL dan kapan berkas harus siap.',
              'Batas penerapannya jelas: kalender sekolah adalah acuan utama, sedangkan jadwal di tempat PKL tetap perlu dikonfirmasi. Jika belum ada pengumuman resmi, jangan menyimpulkan tanggal sendiri.',
            ],
          },
        ],
      },
      {
        id: 'pilihan-jurusan',
        heading: 'Bagaimana menyiapkan dan memeriksa pilihan jurusan?',
        schemaDescription:
          'Pilihan jurusan PKL disiapkan dengan mencocokkan kompetensi siswa dengan bidang tempat PKL, lalu mencatat bukti pendukung seperti nilai dan tugas yang pernah dikerjakan.',
        paragraphs: [
          '<strong>Pilihan jurusan dicocokkan dengan bidang kerja di tempat PKL. Siswa RPL dapat meninjau pekerjaan pengembangan web, siswa DKV dapat meninjau desain dan foto produk, sedangkan siswa perkantoran dapat meninjau administrasi operasional.</strong>',
          'Siapkan juga bukti kompetensi, misalnya contoh tugas atau portofolio sederhana. Bukti ini membantu tim tempat PKL memahami kemampuan siswa sebelum menentukan penempatan.',
        ],
        subSections: [
          {
            heading: 'Checklist bukti pilihan jurusan',
            paragraphs: [
              'Gunakan daftar berikut sebelum mengajukan jurusan: (1) jurusan sudah sesuai dengan data sekolah, (2) bidang PKL yang diminati dicatat, (3) contoh tugas atau portofolio tersedia, (4) nama guru pembimbing sudah diketahui.',
            ],
          },
        ],
      },
      {
        id: 'data-peserta',
        heading: 'Mengapa data peserta penting dalam program ini?',
        schemaDescription:
          'Data peserta PKL berisi nama, kelas, jurusan, dan kontak yang dipakai tempat PKL untuk menyiapkan penempatan dan administrasi.',
        paragraphs: [
          '<strong>Data peserta dipakai tempat PKL untuk menyiapkan penempatan, pembimbing, dan administrasi. Data yang salah atau tidak lengkap dapat menunda penerimaan, terutama jika peserta dikirim berkelompok.</strong>',
          'Gunakan data aktual dari sekolah, bukan contoh data. Pastikan nama, kelas, jurusan, dan nomor kontak sudah diperiksa oleh guru pembimbing sebelum dikirim.',
        ],
      },
      {
        id: 'pengajuan-tanggal',
        heading: 'Siapa yang perlu dilibatkan saat membahas pengajuan tanggal?',
        schemaDescription:
          'Pengajuan tanggal PKL melibatkan siswa, guru pembimbing, dan koordinator Hubin, lalu dikonfirmasi ke tempat PKL melalui kanal resmi.',
        paragraphs: [
          '<strong>Pembahasan tanggal sebaiknya melibatkan siswa, guru pembimbing, dan koordinator Hubin. Ketiganya perlu tahu periode yang diajukan agar tidak ada jadwal yang bertabrakan dengan kegiatan sekolah.</strong>',
          'Setelah sekolah menyetujui, ajukan tanggal ke tempat PKL melalui kanal resmi dan simpan bukti komunikasinya.',
        ],
        subSections: [
          {
            heading: 'Pihak yang bertanggung jawab atas pengajuan tanggal',
            paragraphs: [
              'Siswa mengumpulkan informasi awal, guru pembimbing menilai kesesuaian dengan program sekolah, dan koordinator Hubin memastikan pengajuan sesuai alur sekolah.',
            ],
          },
        ],
      },
      {
        id: 'berkas-pengajuan',
        heading: 'Berkas apa yang disiapkan sebelum pengajuan dikirim?',
        schemaDescription:
          'Berkas pengajuan PKL umumnya terdiri dari surat pengantar sekolah, data peserta, periode pelaksanaan, dan contoh karya untuk bidang tertentu.',
        paragraphs: [
          '<strong>Berkas pengajuan PKL umumnya terdiri dari surat pengantar sekolah, data peserta, periode pelaksanaan, dan contoh karya untuk bidang tertentu.</strong>',
          'Surat pengantar diterbitkan sekolah setelah periode disetujui, sehingga berkas ini tidak dapat disiapkan lebih dahulu oleh siswa. Data peserta menyertai surat tersebut dan menjadi dasar tempat PKL menyiapkan penempatan.',
          'Untuk bidang desain atau pengembangan web, sebagian tempat PKL meminta contoh karya. Siapkan satu atau dua contoh yang relevan, meskipun berasal dari tugas sekolah, agar kompetensi awal siswa terlihat.',
        ],
        subSections: [
          {
            heading: 'Urutan pengiriman berkas yang mengurangi revisi',
            paragraphs: [
              'Kirim permintaan kuota lebih dahulu, baru berkas resmi setelah ada jawaban tertulis. Urutan ini mengurangi risiko surat pengantar harus dicetak ulang karena periode atau bidang yang diminta ternyata tidak tersedia.',
              'Catat tanggal pengiriman dan nama petugas yang menerima berkas. Dokumentasi sederhana ini memudahkan koordinator PKL menelusuri status pengajuan bila jawaban belum diterima menjelang tenggat sekolah.',
            ],
          },
        ],
      },
      {
        id: 'kuota-tindak-lanjut',
        heading: 'Apa yang harus dikonfirmasi terkait kuota dan tindak lanjut?',
        schemaDescription:
          'Status kuota dan tindak lanjut PKL dikonfirmasi lewat kanal resmi tempat PKL, dan keputusan diambil setelah ada jawaban tertulis.',
        paragraphs: [
          '<strong>Kuota tiap tempat PKL bisa berubah, sehingga status yang diperoleh dari informasi lama perlu dikonfirmasi ulang. Tanyakan kuota, bidang yang dibuka, dan tanggal mulai langsung kepada tim tempat PKL.</strong>',
          'Jangan memberi komitmen jadwal sebelum jawaban tertulis diterima. Jika belum ada jawaban, kirim satu pengingat melalui kanal resmi dan informasikan perkembangannya kepada guru pembimbing.',
        ],
        subSections: [
          {
            heading: 'Bagaimana menindaklanjuti status melalui kanal resmi?',
            paragraphs: [
              'Gunakan halaman pendaftaran di magang.web.id untuk mengajukan kebutuhan spesifik. Sebutkan nama sekolah, jurusan, jumlah peserta, dan periode yang diinginkan agar tim dapat meninjau kuota dengan cepat.',
              'Bukti yang perlu disimpan meliputi tangkapan layar atau salinan pesan, nama petugas yang menjawab, dan tanggal konfirmasi. Informasi tentang tempat PKL di Malang juga tersedia di halaman tempat PKL.',
            ],
          },
        ],
      },
    ],
    faqId: 'pertanyaan-pendaftaran-pkl-2027',
    faqHeading: 'Pertanyaan sebelum mendaftar PKL 2027',
    faqIntro:
      'Pertanyaan berikut sering muncul dari siswa dan koordinator PKL sebelum pengajuan dibuat. Jawaban di bawah membantu menyiapkan berkas dengan lebih tertib.',
    faqs: [
      [
        'Bagaimana cara mendaftar PKL?',
        'Mulai dari kalender sekolah, pilih jurusan dan bidang yang sesuai, siapkan data peserta, lalu ajukan kebutuhan melalui kanal resmi. Setelah tempat PKL memberi jawaban tertulis, berkas dapat dikirim sesuai alur sekolah.',
      ],
      [
        'Apa yang perlu diketahui tentang kalender sekolah?',
        'Kalender sekolah memuat periode PKL, tenggat surat balasan, dan tanggal laporan. Periode ini menjadi acuan utama sebelum siswa menghubungi tempat PKL.',
      ],
      [
        'Kapan pendaftaran PKL tahun 2027 dibuka?',
        'Belum ada tanggal pembukaan 2027 yang bisa dipastikan dari halaman yang diperiksa. Pantau pengumuman sekolah dan halaman pendaftaran magang.web.id untuk tanggal resmi.',
      ],
      [
        'Apakah data peserta harus diperiksa guru?',
        'Data peserta sebaiknya diperiksa guru pembimbing sebelum dikirim. Dengan begitu, nama, kelas, jurusan, dan kontak sudah sesuai dengan data sekolah.',
      ],
      [
        'Bagaimana jika kuota tempat PKL belum jelas?',
        'Tanyakan status kuota melalui kanal resmi dan jangan memberi komitmen jadwal sebelum ada jawaban tertulis. Siapkan dua pilihan cadangan dengan bidang serupa jika diperlukan.',
      ],
    ],
    closingSection: {
      id: 'langkah-berikutnya',
      heading: 'Langkah berikutnya setelah kuota dan tindak lanjut jelas',
      schemaDescription:
        'Setelah kuota dan tindak lanjut jelas, ajukan kebutuhan spesifik melalui halaman pendaftaran magang.web.id dan lanjutkan dengan persetujuan sekolah.',
      paragraphs: [
        '<strong>Setelah kuota dan tindak lanjut jelas, ajukan kebutuhan spesifik melalui halaman pendaftaran magang.web.id. Sertakan jurusan, jumlah peserta, dan periode yang diinginkan.</strong>',
        'Pelajari juga halaman <a href="/tempat-pkl-malang/">Tempat PKL di Malang untuk Siswa SMK</a> untuk membandingkan bidang yang tersedia. Jika data sudah lengkap, lanjutkan ke <a href="/daftar/">formulir pendaftaran</a>.',
      ],
    },
    related: [
      ['Tempat PKL di Malang untuk Siswa SMK', '/tempat-pkl-malang/'],
      ['Perusahaan yang menerima PKL SMK di Malang', '/blog/perusahaan-yang-menerima-pkl-smk-di-malang/'],
      ['Formulir pendaftaran PKL', '/daftar/'],
    ],
    aboutName: 'Pendaftaran PKL SMK Malang 2027',
    citations: [
      'https://repositori.kemendikdasmen.go.id/36483/',
      'https://magang.web.id/tempat-pkl-malang/',
    ],
    relatedLinks: ['https://magang.web.id/tempat-pkl-malang/', 'https://magang.web.id/daftar/', 'https://magang.web.id/dokumen-pkl/'],
  },
  {
    slug: 'tempat-pkl-untuk-siswa-kelas-11-smk',
    category: 'Panduan PKL',
    title: 'Menentukan Waktu PKL Siswa Kelas 11 dan 12 SMK di Malang',
    metaTitle: 'Menentukan Waktu PKL Siswa Kelas 11 dan 12 SMK di Malang',
    description:
      'Tentukan waktu PKL siswa kelas 11 dan 12 SMK dari kalender sekolah, target belajar, dan jadwal ujian. Cocokkan periode, lalu konfirmasi ke guru.',
    thumbnail: '/blog/tempat-pkl-untuk-siswa-kelas-11-smk.webp',
    thumbnailAlt: 'Siswa SMK kelas 11 menyiapkan jadwal PKL di meja belajar, ilustrasi penentuan waktu PKL',
    publishedAt: '18 Desember 2026',
    datePublished: '2026-12-18T08:00:00+07:00',
    dateModified: '2026-12-18T08:00:00+07:00',
    readTime: '7 menit baca',
    lead:
      '<strong>Waktu PKL siswa kelas 11 atau kelas 12 ditentukan kalender sekolah dan kesiapan kompetensi, bukan semata tingkat kelas atau ketersediaan perusahaan.</strong> Tempat PKL untuk siswa kelas 11 SMK sebaiknya dinilai setelah periode resmi dari sekolah diketahui.',
    summaryBullets: [
      'Mulai dari kalender sekolah, karena periode PKL kelas 11 dan kelas 12 bisa berbeda.',
      'Tulis target pembelajaran sebelum mengajukan tanggal, agar tugas di tempat PKL dapat dinilai sekolah.',
      'Periksa benturan dengan ujian dan kegiatan sekolah sebelum menetapkan periode usulan.',
      'Ajukan periode hanya setelah guru pembimbing dan koordinator PKL memberi persetujuan.',
    ],
    sections: [
      {
        id: 'jadwal-sekolah-per-tingkat',
        heading: 'Apa yang perlu diketahui tentang jadwal sekolah per tingkat?',
        schemaDescription:
          'Jadwal sekolah per tingkat menentukan kapan siswa kelas 11 dan kelas 12 dapat mengikuti PKL, sehingga usulan periode harus dibuat untuk tingkat yang tepat.',
        paragraphs: [
          '<strong>Jadwal sekolah per tingkat menentukan kapan siswa kelas 11 dan kelas 12 dapat mengikuti PKL, sehingga usulan periode harus dibuat untuk tingkat yang tepat.</strong>',
          'Dalam Kurikulum Merdeka, Praktik Kerja Lapangan dirancang sebagai mata pelajaran dengan capaian pembelajaran yang dinilai sekolah. Karena itu, periode pelaksanaan mengikuti struktur kurikulum tiap tingkat, bukan sekadar kesediaan perusahaan menerima peserta.',
          'Siswa kelas 11 dan kelas 12 dapat memiliki jendela waktu berbeda. Sebelum menghubungi tempat PKL, pastikan periode yang akan diajukan memang berlaku untuk tingkat kelas siswa yang bersangkutan.',
          'Gunakan kalender resmi dari sekolah sebagai acuan utama. Informasi dari grup percakapan atau unggahan pihak ketiga sering tidak mencerminkan perubahan jadwal terbaru.',
        ],
        subSections: [
          {
            heading: 'Contoh konkret jadwal sekolah per tingkat dan batas penerapannya',
            paragraphs: [
              'Sebagai contoh, sekolah dapat menetapkan satu periode PKL untuk kelas 11 pada semester tertentu, dan periode berbeda untuk kelas 12. Dari pengumuman tersebut, siswa dapat menentukan kapan permintaan kuota dikirim dan kapan berkas harus siap.',
              'Batas penerapannya jelas: contoh di atas hanya ilustrasi urutan kerja, bukan jadwal resmi. Waktu penerimaan peserta per tingkat tetap harus dikonfirmasi kepada sekolah dan tempat PKL, karena setiap sekolah memiliki kalender sendiri.',
            ],
          },
        ],
      },
      {
        id: 'target-pembelajaran',
        heading: 'Bagaimana memeriksa target pembelajaran PKL?',
        schemaDescription:
          'Target pembelajaran PKL diperiksa dengan menulis kompetensi yang ingin dicapai siswa, lalu mencocokkannya dengan tugas harian yang tersedia di tempat PKL.',
        paragraphs: [
          '<strong>Target pembelajaran PKL diperiksa dengan menulis kompetensi yang ingin dicapai siswa, lalu mencocokkannya dengan tugas harian yang tersedia di tempat PKL.</strong>',
          'Target pembelajaran menjelaskan hasil yang diharapkan selama periode magang, misalnya kemampuan menyusun laporan, mengoperasikan perangkat, atau mengerjakan tugas sesuai jurusan. Target yang tertulis memudahkan guru menilai kesesuaian tempat PKL.',
          'Tulis tiga sampai lima target yang dapat diamati. Target yang terlalu umum, seperti menambah pengalaman, sulit dinilai pada akhir periode dan tidak membantu memilih tempat PKL.',
        ],
        subSections: [
          {
            heading: 'Checklist bukti target pembelajaran',
            paragraphs: [
              'Gunakan daftar berikut sebelum mengajukan periode: (1) target pembelajaran sudah ditulis dan disetujui guru pembimbing, (2) bidang kerja di tempat PKL diketahui, (3) contoh tugas harian sudah ditanyakan, (4) format jurnal dan cara penilaian dari sekolah sudah dipahami.',
              'Simpan jawaban dari tempat PKL dalam bentuk pesan tertulis. Bukti ini berguna ketika guru pembimbing meninjau kesesuaian penempatan dengan capaian pembelajaran.',
            ],
          },
        ],
      },
      {
        id: 'ujian-benturan-jadwal',
        heading: 'Mengapa ujian dan benturan jadwal penting untuk penempatan?',
        schemaDescription:
          'Ujian dan kegiatan sekolah dapat bertabrakan dengan periode PKL, sehingga kalender ujian perlu diperiksa sebelum siswa mengusulkan tanggal pelaksanaan.',
        paragraphs: [
          '<strong>Ujian dan kegiatan sekolah dapat bertabrakan dengan periode PKL, sehingga kalender ujian perlu diperiksa sebelum siswa mengusulkan tanggal pelaksanaan.</strong>',
          'Benturan jadwal membuat siswa sulit mengikuti dua kegiatan sekaligus. Pada kelas 12, jadwal ujian dan kegiatan akhir jenjang umumnya lebih padat, sehingga pemeriksaan kalender menjadi langkah awal yang penting.',
          'Sisakan jeda antara akhir periode PKL dan tanggal ujian. Jeda ini memberi waktu bagi siswa untuk menyusun laporan dan jurnal kegiatan tanpa menumpuk dengan persiapan ujian.',
        ],
        subSections: [
          {
            heading: 'Bagaimana membedakan data aktual dan contoh jadwal?',
            paragraphs: [
              'Data aktual adalah tanggal yang tercantum pada pengumuman resmi sekolah untuk tingkat kelas siswa. Contoh jadwal, seperti uraian pada artikel ini, hanya menunjukkan urutan langkah dan tidak boleh dipakai sebagai tanggal pelaksanaan.',
              'Bila sekolah belum mengumumkan tanggal, catat statusnya sebagai belum tersedia. Jangan menyimpulkan tanggal sendiri, karena pengajuan yang memakai tanggal keliru harus diulang dari awal.',
            ],
          },
        ],
      },
      {
        id: 'periode-usulan',
        heading: 'Bagaimana menilai periode usulan sebelum diajukan?',
        schemaDescription:
          'Periode usulan dinilai dari kesesuaian kalender sekolah, kesiapan kompetensi siswa, dan ketersediaan kuota di tempat PKL pada rentang waktu tersebut.',
        paragraphs: [
          '<strong>Periode usulan dinilai dari kesesuaian kalender sekolah, kesiapan kompetensi siswa, dan ketersediaan kuota di tempat PKL pada rentang waktu tersebut.</strong>',
          'Tiga hal tersebut perlu dinilai bersamaan. Periode yang cocok dengan kalender sekolah belum tentu tersedia di tempat PKL, dan kuota yang tersedia belum tentu sesuai dengan kesiapan kompetensi siswa.',
          'Siapkan satu periode utama dan satu periode cadangan. Dengan dua pilihan, pengajuan tidak perlu diulang dari awal bila periode utama sudah terisi peserta lain.',
        ],
        subSections: [
          {
            heading: 'Pihak yang bertanggung jawab atas periode usulan',
            paragraphs: [
              'Siswa mengumpulkan informasi awal, guru pembimbing menilai kesesuaian dengan program sekolah, dan koordinator PKL atau Hubin memastikan pengajuan mengikuti alur sekolah. Keputusan akhir berada pada sekolah, bukan pada siswa.',
              'Tempat PKL berperan mengonfirmasi kuota, bidang yang dibuka, dan tanggal mulai. Konfirmasi ini sebaiknya diminta dalam bentuk tertulis agar dapat dilampirkan saat pengajuan ke sekolah.',
            ],
          },
        ],
      },
      {
        id: 'koordinasi-guru',
        heading: 'Apa yang harus dikonfirmasi terkait koordinasi guru?',
        schemaDescription:
          'Koordinasi guru mencakup persetujuan periode, surat pengantar, format jurnal, dan cara penilaian, yang semuanya dipastikan sebelum siswa menghubungi tempat PKL.',
        paragraphs: [
          '<strong>Koordinasi guru mencakup persetujuan periode, surat pengantar, format jurnal, dan cara penilaian, yang dipastikan sebelum siswa menghubungi tempat PKL.</strong>',
          'Jangan membuat komitmen jadwal dengan tempat PKL sebelum sekolah menyetujui periode tersebut. Sekolah sering memiliki daftar mitra industri dan tenggat pengumpulan berkas yang harus diikuti.',
        ],
        subSections: [
          {
            heading: 'Bagaimana menindaklanjuti koordinasi guru melalui kanal resmi?',
            paragraphs: [
              'Kirim pesan melalui kontak resmi tempat PKL yang memuat nama sekolah, jurusan, tingkat kelas, jumlah siswa, bidang yang diminati, dan periode dari sekolah. Setelah ada jawaban, sampaikan hasilnya kepada guru pembimbing sebelum berkas dikirim.',
              'Simpan bukti komunikasi berupa salinan pesan, nama petugas yang menjawab, dan tanggal konfirmasi. Dokumentasi ini memudahkan koordinator PKL menelusuri status pengajuan bila terjadi perubahan jadwal.',
            ],
          },
          {
            heading: 'Bukti yang diperiksa sebelum menetapkan waktu PKL',
            paragraphs: [
              'Baca halaman <a href="/tempat-pkl-malang/">Tempat PKL di Malang untuk Siswa SMK</a> untuk melihat bidang yang tersedia dan alur pengajuan. Untuk gambaran kegiatan harian peserta, tersedia pula halaman <a href="/aktivitas-magang/">aktivitas magang</a>.',
              'Gunakan sumber resmi sebagai dasar penilaian, dan jangan menjamin informasi yang belum disetujui sekolah maupun tempat PKL kepada teman satu kelompok.',
            ],
          },
        ],
      },
    ],
    faqId: 'pertanyaan-waktu-pkl',
    faqHeading: 'Pertanyaan sebelum mengajukan periode PKL',
    faqIntro:
      'Pertanyaan berikut sering muncul dari siswa kelas 11, kelas 12, dan koordinator PKL sebelum periode diajukan ke tempat PKL.',
    faqs: [
      [
        'Kapan siswa kelas 11 sebaiknya mulai mencari tempat PKL?',
        'Siswa kelas 11 sebaiknya mulai setelah sekolah mengumumkan periode PKL dan tenggat surat balasan. Dengan urutan ini, permintaan kuota dikirim memakai tanggal resmi, sehingga pengajuan tidak perlu diulang ketika jadwal sekolah berubah.',
      ],
      [
        'Apakah siswa kelas 11 dan kelas 12 boleh mengambil periode yang sama?',
        'Hal ini bergantung pada kebijakan sekolah dan kapasitas tempat PKL. Tanyakan kedua hal tersebut sebelum mengajukan, karena sebagian tempat PKL membatasi jumlah peserta per periode dan per bidang kerja.',
      ],
      [
        'Siapa yang perlu dilibatkan saat membahas periode PKL?',
        'Siswa, guru pembimbing, dan koordinator PKL atau Hubin perlu dilibatkan. Siswa mengumpulkan informasi, guru menilai kesesuaian dengan program sekolah, dan koordinator memastikan pengajuan mengikuti alur resmi sekolah.',
      ],
      [
        'Bagaimana jika periode PKL bertabrakan dengan jadwal ujian?',
        'Usulkan periode alternatif kepada guru pembimbing sebelum mengirim pengajuan ke tempat PKL. Hindari memberi komitmen jadwal yang belum disetujui sekolah, karena perubahan di tengah periode sulit dilakukan setelah penempatan berjalan.',
      ],
      [
        'Bagaimana memastikan kuota sebelum mengajukan tanggal?',
        'Tanyakan kuota, bidang yang dibuka, dan tanggal mulai melalui kanal resmi tempat PKL. Simpan jawaban tertulis sebagai bukti, lalu sampaikan kepada guru pembimbing sebelum berkas pengajuan dikirim ke tempat PKL.',
      ],
    ],
    closingSection: {
      id: 'langkah-berikutnya',
      heading: 'Langkah berikutnya setelah periode PKL disetujui',
      schemaDescription:
        'Setelah sekolah menyetujui periode, ajukan kebutuhan spesifik melalui halaman program atau pendaftaran magang.web.id dengan menyebutkan jurusan dan tingkat kelas.',
      paragraphs: [
        '<strong>Setelah sekolah menyetujui periode, ajukan kebutuhan spesifik melalui halaman program atau pendaftaran magang.web.id dengan menyebutkan jurusan dan tingkat kelas.</strong>',
        'Pelajari <a href="/program/">pilihan program PKL berdasarkan bidang</a> untuk mencocokkan periode dengan kegiatan yang tersedia. Jika data sudah lengkap, lanjutkan ke <a href="/daftar/">formulir pendaftaran PKL</a>.',
      ],
    },
    related: [
      ['Tempat PKL di Malang untuk Siswa SMK', '/tempat-pkl-malang/'],
      ['Pendaftaran PKL SMK Malang 2027 Rencana hingga Konfirmasi', '/blog/pendaftaran-pkl-smk-malang-2027/'],
      ['Formulir pendaftaran PKL', '/daftar/'],
    ],
    aboutName: 'Menentukan waktu PKL untuk siswa kelas 11 dan 12 SMK',
    citations: [
      'https://repositori.kemendikdasmen.go.id/36483/',
      'https://magang.web.id/tempat-pkl-malang/',
    ],
    relatedLinks: [
      'https://magang.web.id/tempat-pkl-malang/',
      'https://magang.web.id/program/',
      'https://magang.web.id/daftar/',
    ],
  },
  {
    slug: 'tempat-pkl-sesuai-jurusan-smk',
    category: 'Panduan PKL',
    title: 'Memilih Tempat PKL Sesuai Jurusan SMK dan Kompetensi Digital',
    metaTitle: 'Memilih Tempat PKL Sesuai Jurusan SMK dan Kompetensi Digital',
    description:
      'Pilih tempat PKL sesuai jurusan SMK dan kompetensi digital. Pemetaan enam jurusan dan tiga divisi membantu siswa mencocokkan tugas sejak awal.',
    thumbnail: '/blog/tempat-pkl-sesuai-jurusan-smk.webp',
    thumbnailAlt: 'Siswa SMK jurusan desain menyiapkan karya untuk pemilihan tempat PKL sesuai jurusan',
    publishedAt: '18 Desember 2026',
    datePublished: '2026-12-18T08:00:00+07:00',
    dateModified: '2026-12-18T08:00:00+07:00',
    readTime: '7 menit baca',
    lead:
      '<strong>Pilih tempat PKL berdasarkan kompetensi jurusan dan bentuk pekerjaan, kemudian cocokkan dengan divisi, mentor, serta hasil belajar yang dapat dinilai sekolah.</strong> Tempat PKL sesuai jurusan SMK lebih mudah ditemukan bila siswa memetakan bidang kerja lebih dahulu, bukan mengumpulkan nama perusahaan sebanyak mungkin.',
    summaryBullets: [
      'Petakan jurusan ke bidang kerja sebelum menghubungi tempat PKL.',
      'Siapkan tiga pilihan divisi, satu utama dan dua cadangan dengan bidang serupa.',
      'Tunjukkan kompetensi awal melalui contoh tugas atau portofolio sederhana.',
      'Diskusikan penempatan dengan guru pembimbing sebelum keputusan diambil.',
    ],
    sections: [
      {
        id: 'pemetaan-enam-jurusan',
        heading: 'Apa yang perlu diketahui tentang pemetaan enam jurusan?',
        schemaDescription:
          'Pemetaan enam jurusan membantu siswa SMK melihat bidang kerja yang paling dekat dengan kompetensinya, mulai dari pengembangan web hingga administrasi perkantoran.',
        paragraphs: [
          '<strong>Pemetaan enam jurusan membantu siswa SMK melihat bidang kerja yang paling dekat dengan kompetensinya, mulai dari pengembangan web hingga administrasi perkantoran.</strong>',
          'Magang.web.id menyediakan enam halaman program, yaitu RPL, DKV, BDP, Informatika, TKJ, dan Perkantoran. Setiap halaman menjelaskan bidang kerja yang berbeda, sehingga siswa dapat membandingkan tugas harian sebelum memilih.',
          'Pemetaan ini berguna karena nama perusahaan tidak menjelaskan pekerjaan yang akan dikerjakan peserta. Bidang kerja dan divisi yang tersedia lebih menentukan apakah tugas harian sesuai dengan capaian pembelajaran jurusan.',
        ],
        table: {
          headers: ['Jurusan', 'Bidang kerja yang relevan', 'Hasil belajar yang dapat ditunjukkan'],
          rows: [
            ['RPL', 'Pengembangan website dan pengujian fitur. <a href="/program/rpl/">Program PKL RPL</a>', 'Perbaikan halaman, pengujian formulir, dokumentasi perubahan'],
            ['DKV', 'Desain visual dan foto produk. <a href="/program/dkv/">Program PKL DKV</a>', 'Desain mockup, konten visual, foto produk studio'],
            ['BDP', 'Pemasaran digital dan riset pasar. <a href="/program/bdp/">Program PKL BDP</a>', 'Kalender konten, riset kata kunci, pengelolaan katalog'],
            ['Informatika', 'Pengolahan data dan dukungan sistem. <a href="/program/informatika/">Program PKL Informatika</a>', 'Rekap data, dokumentasi proses, laporan sederhana'],
            ['TKJ', 'Jaringan dan dukungan teknis. <a href="/program/tkj/">Program PKL TKJ</a>', 'Dokumentasi perangkat, penelusuran masalah, laporan sistem'],
            ['Perkantoran', 'Administrasi operasional. <a href="/program/perkantoran/">Program PKL Perkantoran</a>', 'Pencatatan order, arsip digital, surat jalan'],
          ],
        },
        subSections: [
          {
            heading: 'Contoh konkret pemetaan enam jurusan dan batas penerapannya',
            paragraphs: [
              'Sebagai contoh, siswa RPL dapat meninjau pekerjaan pengembangan web, sedangkan siswa DKV meninjau desain dan foto produk. Dari pemetaan tersebut, siswa menyusun daftar bidang yang ingin diajukan beserta alasannya.',
              'Batas penerapannya jelas: matriks di atas disusun dari halaman program yang tercantum pada brief, dan ketersediaan divisi pada periode tertentu tetap harus dikonfirmasi. Jangan menganggap seluruh divisi terbuka setiap saat.',
            ],
          },
        ],
      },
      {
        id: 'pilihan-tiga-divisi',
        heading: 'Bagaimana memeriksa pilihan tiga divisi?',
        schemaDescription:
          'Pilihan tiga divisi diperiksa dengan mengurutkan divisi dari yang paling sesuai jurusan, lalu memastikan setiap pilihan memiliki tugas harian yang jelas.',
        paragraphs: [
          '<strong>Pilihan tiga divisi diperiksa dengan mengurutkan divisi dari yang paling sesuai jurusan, lalu memastikan setiap pilihan memiliki tugas harian yang jelas.</strong>',
          'Tiga pilihan memberi ruang bagi tempat PKL untuk menyesuaikan dengan kuota dan kebutuhan periode tersebut. Urutkan pilihan pertama sebagai bidang utama, sedangkan dua lainnya sebagai cadangan dengan bidang yang masih berdekatan.',
          'Tulis alasan singkat untuk setiap pilihan. Alasan ini membantu guru pembimbing menilai kesesuaian, sekaligus menunjukkan kepada tempat PKL bahwa siswa memahami pekerjaan yang diminati.',
        ],
        subSections: [
          {
            heading: 'Checklist bukti pilihan tiga divisi',
            paragraphs: [
              'Gunakan daftar berikut sebelum mengajukan: (1) tiga divisi sudah diurutkan, (2) tugas harian tiap divisi sudah ditanyakan, (3) alasan pemilihan sudah ditulis, (4) guru pembimbing sudah mengetahui urutan pilihan tersebut.',
              'Simpan jawaban tempat PKL mengenai divisi yang dibuka. Bila pilihan utama penuh, urutan cadangan dapat langsung diajukan tanpa menyusun ulang berkas dari awal.',
            ],
          },
        ],
      },
      {
        id: 'kompetensi-awal',
        heading: 'Mengapa kompetensi awal penting untuk penempatan?',
        schemaDescription:
          'Kompetensi awal menunjukkan pekerjaan yang sudah dapat dikerjakan siswa, sehingga tempat PKL dapat menyusun tugas yang realistis sejak hari pertama.',
        paragraphs: [
          '<strong>Kompetensi awal menunjukkan pekerjaan yang sudah dapat dikerjakan siswa, sehingga tempat PKL dapat menyusun tugas yang realistis sejak hari pertama.</strong>',
          'Kompetensi awal mencakup kemampuan dasar seperti mengoperasikan aplikasi desain, menulis kode sederhana, menyusun dokumen, atau mendokumentasikan perangkat. Kemampuan ini tidak harus tinggi, tetapi perlu disampaikan apa adanya.',
          'Dalam Kurikulum Merdeka, Praktik Kerja Lapangan merupakan mata pelajaran dengan capaian pembelajaran yang dinilai sekolah. Karena itu, tugas di tempat PKL perlu berada pada tingkat yang dapat dikerjakan sekaligus dinilai.',
        ],
        subSections: [
          {
            heading: 'Bagaimana membedakan data aktual dan contoh kompetensi awal?',
            paragraphs: [
              'Data aktual adalah kemampuan yang benar-benar dimiliki siswa dan dapat dibuktikan, misalnya melalui tugas sekolah atau karya pribadi. Contoh kompetensi, seperti daftar pada artikel ini, hanya gambaran dan bukan klaim kemampuan siswa.',
              'Hindari melebihkan kemampuan pada pesan pengajuan. Tugas yang diberikan akan mengikuti kemampuan yang disampaikan, sehingga klaim berlebihan justru menyulitkan siswa pada minggu pertama.',
            ],
          },
        ],
      },
      {
        id: 'contoh-hasil-belajar',
        heading: 'Bagaimana menilai contoh hasil belajar di tempat PKL?',
        schemaDescription:
          'Contoh hasil belajar dinilai dari bentuk pekerjaan yang dapat ditunjukkan peserta pada akhir periode, seperti dokumentasi, desain, laporan, atau perbaikan halaman.',
        paragraphs: [
          '<strong>Contoh hasil belajar dinilai dari bentuk pekerjaan yang dapat ditunjukkan peserta pada akhir periode, seperti dokumentasi, desain, laporan, atau perbaikan halaman.</strong>',
          'Tempat PKL yang aktif biasanya dapat menjelaskan bentuk pekerjaan per divisi dan alat kerja yang digunakan. Penjelasan ini membantu siswa memperkirakan hasil belajar yang akan dilaporkan ke sekolah.',
          'Tanyakan juga siapa yang akan mendampingi peserta selama periode berjalan. Kejelasan mentor memengaruhi kualitas bimbingan dan kelengkapan jurnal kegiatan.',
        ],
        subSections: [
          {
            heading: 'Pihak yang bertanggung jawab atas contoh hasil belajar',
            paragraphs: [
              'Tiga pihak terlibat: siswa yang mengerjakan tugas, mentor di tempat PKL yang memberi arahan harian, dan guru pembimbing yang menilai capaian pembelajaran. Ketiganya perlu memahami bentuk hasil belajar yang diharapkan.',
              'Sampaikan format jurnal dari sekolah kepada mentor sejak awal periode. Dengan begitu, dokumentasi pekerjaan harian dapat disusun seiring berjalannya kegiatan, bukan dikejar pada pekan terakhir.',
            ],
          },
        ],
      },
      {
        id: 'diskusi-penempatan',
        heading: 'Apa yang harus dikonfirmasi terkait diskusi penempatan?',
        schemaDescription:
          'Diskusi penempatan mencakup divisi yang dibuka, kuota, mentor pendamping, dan periode, yang dikonfirmasi melalui kanal resmi sebelum keputusan diambil.',
        paragraphs: [
          '<strong>Diskusi penempatan mencakup divisi yang dibuka, kuota, mentor pendamping, dan periode, yang dikonfirmasi melalui kanal resmi sebelum keputusan diambil.</strong>',
          'Ketersediaan divisi dapat berubah antar periode. Karena itu, jawaban dari periode sebelumnya tidak dapat dipakai sebagai dasar pengajuan pada periode berjalan.',
        ],
        subSections: [
          {
            heading: 'Bagaimana menindaklanjuti diskusi penempatan melalui kanal resmi?',
            paragraphs: [
              'Kirim pesan melalui kontak resmi yang memuat nama sekolah, jurusan, tingkat kelas, jumlah siswa, tiga pilihan divisi, dan periode dari sekolah. Lampirkan contoh karya bila bidang yang diminati berkaitan dengan desain atau pengembangan web.',
              'Setelah menerima jawaban, sampaikan hasilnya kepada guru pembimbing sebelum berkas dikirim. Simpan salinan pesan, nama petugas yang menjawab, dan tanggal konfirmasi sebagai bukti.',
            ],
          },
          {
            heading: 'Bukti yang diperiksa sebelum memilih tempat PKL',
            paragraphs: [
              'Baca halaman <a href="/tempat-pkl-malang/">Tempat PKL di Malang untuk Siswa SMK</a> untuk melihat bidang dan alur pengajuan, lalu bandingkan dengan <a href="/program/">pilihan program PKL berdasarkan bidang</a>.',
              'Gunakan sumber resmi sebagai dasar penilaian. Jangan menjamin ketersediaan divisi kepada teman satu kelompok sebelum ada konfirmasi tertulis dari tempat PKL.',
            ],
          },
        ],
      },
    ],
    faqId: 'pertanyaan-jurusan-pkl',
    faqHeading: 'Pertanyaan sebelum mengajukan program',
    faqIntro:
      'Pertanyaan berikut sering diajukan siswa dan koordinator PKL ketika mencocokkan jurusan dengan divisi yang tersedia.',
    faqs: [
      [
        'Apakah tersedia tempat PKL sesuai jurusan saya?',
        'Ketersediaan bergantung pada divisi yang dibuka dan kuota pada periode tersebut. Magang.web.id mencantumkan enam program, yaitu RPL, DKV, BDP, Informatika, TKJ, dan Perkantoran. Konfirmasikan divisi yang tersedia melalui kanal resmi sebelum mengajukan berkas.',
      ],
      [
        'Bagaimana cara menentukan divisi yang sesuai dengan jurusan?',
        'Mulai dari bidang kerja, bukan nama perusahaan. Cocokkan tugas harian divisi dengan capaian pembelajaran jurusan, lalu urutkan tiga pilihan divisi. Diskusikan urutan tersebut dengan guru pembimbing sebelum pengajuan dikirim.',
      ],
      [
        'Apakah siswa perlu menyiapkan contoh karya?',
        'Contoh karya membantu tempat PKL menilai kompetensi awal, terutama untuk bidang desain dan pengembangan web. Siapkan satu atau dua contoh yang relevan dengan divisi yang diminati, meskipun karya tersebut berasal dari tugas sekolah.',
      ],
      [
        'Apa yang terjadi jika pilihan divisi utama sudah penuh?',
        'Ajukan pilihan cadangan dengan bidang yang masih berdekatan, lalu informasikan perubahan tersebut kepada guru pembimbing. Dengan tiga pilihan yang sudah diurutkan sejak awal, pengajuan tidak perlu disusun ulang dari awal.',
      ],
      [
        'Siapa yang menilai hasil belajar selama PKL?',
        'Guru pembimbing menilai capaian pembelajaran berdasarkan jurnal kegiatan dan hasil pekerjaan, sedangkan mentor di tempat PKL memberi arahan harian. Sampaikan format jurnal dari sekolah kepada mentor sejak awal periode.',
      ],
    ],
    closingSection: {
      id: 'langkah-berikutnya',
      heading: 'Langkah berikutnya setelah menilai diskusi penempatan',
      schemaDescription:
        'Ajukan kebutuhan spesifik melalui halaman program atau pendaftaran magang.web.id dengan menyebutkan jurusan, tiga pilihan divisi, dan periode yang diinginkan.',
      paragraphs: [
        '<strong>Ajukan kebutuhan spesifik melalui halaman program atau pendaftaran magang.web.id dengan menyebutkan jurusan, tiga pilihan divisi, dan periode yang diinginkan.</strong>',
        'Pelajari <a href="/program/">pilihan program PKL berdasarkan bidang</a> untuk membandingkan divisi yang tersedia. Jika data sudah lengkap, lanjutkan ke <a href="/daftar/">formulir pendaftaran PKL</a>.',
      ],
    },
    related: [
      ['Tempat PKL di Malang untuk Siswa SMK', '/tempat-pkl-malang/'],
      ['Pilihan program PKL dan magang', '/program/'],
      ['Formulir pendaftaran PKL', '/daftar/'],
    ],
    aboutName: 'Memilih tempat PKL sesuai jurusan SMK dan kompetensi digital',
    citations: [
      'https://magang.web.id/tempat-pkl-malang/',
      'https://repositori.kemendikdasmen.go.id/36483/',
    ],
    relatedLinks: [
      'https://magang.web.id/program/',
      'https://magang.web.id/tempat-pkl-malang/',
      'https://magang.web.id/daftar/',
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
