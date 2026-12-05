import type { APIRoute } from 'astro';
import { address, brand, divisions, faqs, programs, whatsapp } from '../content';
import { articles, projects } from '../portal';

export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL('https://magang.web.id');
  const url = (path: string) => new URL(path, base).href;

  const lines: string[] = [
    `# ${brand.name} — Tempat Magang dan PKL di Malang (${brand.company})`,
    '',
    `> Portal resmi informasi program magang mahasiswa dan PKL siswa SMK di ${brand.company} (bagian dari ekosistem ${brand.parentName}), Kota Malang, Jawa Timur. Gratis biaya pendaftaran, dibimbing mentor praktisi, dan berpeluang direkrut sebelum lulus melalui program Best Magang.`,
    '',
    '## Identitas & Kontak DUDI',
    `- Nama Perusahaan: ${brand.company}`,
    `- Portal Resmi: ${url('/')} (terhubung dengan ${brand.parentUrl})`,
    `- Alamat: ${address}`,
    `- Jam Operasional: ${brand.hours}`,
    `- WhatsApp Pendaftaran & Konsultasi: ${whatsapp()} (${brand.displayPhone})`,
    '',
    '## 3 Divisi Utama Penempatan',
    ...divisions.map((d) => `- **${d.name}** (${d.short}): ${d.description}`),
    '',
    '## Program Magang & PKL per Jurusan',
    ...programs.map((p) => `- [${p.name} (${p.short})](${url('/program/' + p.slug + '/')}): ${p.intro}`),
    '',
    '## Halaman Utama & Panduan',
    `- [Beranda](${url('/')}): Ringkasan program magang & PKL di Malang, 3 divisi, rutinitas harian, galeri, dan testimoni alumni.`,
    `- [Tempat PKL SMK Malang](${url('/tempat-pkl-malang/')}): Informasi khusus PKL untuk siswa SMK.`,
    `- [Tempat Magang Mahasiswa Malang](${url('/tempat-magang-malang/')}): Informasi khusus magang mahasiswa.`,
    `- [Panduan Peserta Luar Kota](${url('/panduan-peserta-luar-kota/')}): Panduan PKL/magang di Malang untuk peserta dari luar kota.`,
    `- [Pusat Panduan PKL](${url('/panduan/')}): Panduan lengkap dari persiapan berkas hingga sidang.`,
    `- [Aktivitas Harian Magang](${url('/aktivitas-magang/')}): Rutinitas harian Senin–Jumat peserta PKL & magang.`,
    `- [Dokumen & Template PKL](${url('/dokumen-pkl/')}): Unduh gratis checklist berkas, logbook harian (CSV), dan kerangka laporan.`,
    `- [Portofolio, Kursus, Seminar & Rekrutmen Best Magang](${url('/portofolio/')}): Bukti pengajaran DUDI, dokumentasi rekrutmen alumni SMKN 11 Malang jurusan RPL sebelum lulus, serta studi kasus proyek.`,
    `- [Daftar Magang / PKL](${url('/daftar/')}): Formulir cek kuota & pengajuan langsung ke WhatsApp.`,
    `- [Blog Magang & PKL](${url('/blog/')}): Kumpulan artikel panduan magang dan PKL.`,
    '',
    '## Contoh Studi Kasus Proyek Peserta',
    ...projects.map((p) => `- [${p.title}](${url('/portofolio/' + p.slug + '/')}): ${p.intro}`),
  ];

  if (articles.length > 0) {
    lines.push('', '## Artikel Blog');
    for (const a of articles) {
      lines.push(`- [${a.title}](${url('/blog/' + a.slug + '/')}): ${a.description}`);
    }
  }

  lines.push('', '## Pertanyaan Umum (FAQ)');
  for (const [q, a] of faqs) {
    lines.push(`- **${q}** ${a}`);
  }

  lines.push('', `## Sitemap`, `- ${url('/sitemap.xml')}`, '');

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
