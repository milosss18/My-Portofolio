import type { Profile } from '../types/content';

/** Sumber: situs lama dan keputusan Phase 3 (judul hero dua gaya, pitch 26 kata, nomor WhatsApp tampil). */
export const profile: Profile = {
  name: 'Farhan Ikmal',
  // Sama dengan sebutan di judul hero, supaya hanya ada satu nama role di layar pertama.
  role: { id: 'Junior Quality Assurance Tester', en: 'Junior Quality Assurance Tester' },
  location: { id: 'Jakarta', en: 'Jakarta' },
  headline: {
    strong: {
      id: 'Junior Quality Assurance Tester',
      en: 'Junior Quality Assurance Tester',
    },
    light: {
      id: 'menjaga kualitas perangkat lunak dari requirements hingga pelaporan bug.',
      en: 'maintaining software quality from requirements to bug reporting.',
    },
  },
  pitch: {
    id: 'Lulusan S1 Teknik Informatika (Oktober 2026). Pada proyek klien, mengeksekusi {total} skenario uji dan mencatat {bugs} butir bug list untuk website company profile beserta CMS-nya. Tersedia untuk full-time maupun freelance.',
    en: 'B.Sc. in Informatics Engineering (October 2026). On a client project, executed {total} test scenarios and logged {bugs} bug list items for a company profile website and its CMS. Available for full-time and freelance work.',
  },
  // Tiga paragraf: siapa saya dan sejak kapan, apa yang saya kerjakan, cara saya bekerja di tim.
  about: {
    headline: {
      strong: { id: 'Saya merancang skenario uji', en: 'I design test scenarios' },
      light: {
        id: 'mengeksekusinya, lalu memverifikasi setiap perbaikan.',
        en: 'execute them, then verify every fix.',
      },
    },
    paragraphs: [
      {
        id: 'Saya QA dan software tester yang mengerjakan proyek klien sejak November 2025, pada **website company profile dua bahasa beserta CMS-nya**. Sebagian butir berupa verifikasi dan pengecekan ulang; sebagian lain saya kerjakan **dari dokumen requirements sampai uji ulang perbaikan**.',
        en: 'I am a QA and software tester who has been working on a client project since November 2025, on a **bilingual company profile website and its CMS**. Some items were verification and re-checks; others I took **from the requirements documents to retesting the fix**.',
      },
      {
        id: 'Seluruh pengujian itu saya kerjakan dengan **manual testing**: menyusun skenario uji positif, negatif, dan edge case, menjalankan **SIT pada web pengguna dan CMS**, serta menulis **bug report lengkap dengan langkah reproduksi dan bukti screenshot**. Saat ini saya mempelajari dasar **automation testing dengan Cypress dan Playwright**.',
        en: 'I did all of that testing through **manual testing**: writing positive, negative, and edge case test scenarios, running **SIT on the user web and the CMS**, and writing **bug reports complete with reproduction steps and screenshot evidence**. I am currently learning the basics of **automation testing with Cypress and Playwright**.',
      },
      {
        id: 'Di dalam tim Agile, saya **melaporkan temuan secara terstruktur** dan **berkoordinasi langsung dengan developer** sampai perbaikannya selesai diuji ulang.',
        en: 'In an Agile team, I **report findings in a structured way** and **coordinate directly with developers** until the fix has been retested.',
      },
    ],
    facts: [
      {
        label: { id: 'Lokasi', en: 'Based in' },
        value: { id: 'Jakarta, Indonesia', en: 'Jakarta, Indonesia' },
      },
      {
        label: { id: 'Pendidikan', en: 'Education' },
        value: {
          id: 'S1 Teknik Informatika · Universitas Indraprasta PGRI · 2022–2026 · IPK 3,18',
          en: 'B.Sc. in Informatics Engineering · Universitas Indraprasta PGRI · 2022–2026 · GPA 3.18',
        },
      },
      {
        label: { id: 'Bahasa', en: 'Languages' },
        value: {
          id: 'Indonesia (menengah atas) · Inggris (dasar)',
          en: 'Indonesian (upper intermediate) · English (basic)',
        },
      },
    ],
  },
  photo: {
    src: '/images/foto-farhan.jpg',
    alt: { id: 'Foto Farhan Ikmal', en: 'Photo of Farhan Ikmal' },
    width: 360,
    height: 360,
  },
  facts: [{ label: { id: 'Lokasi', en: 'Location' }, value: { id: 'Jakarta', en: 'Jakarta' } }],
  contacts: [
    {
      id: 'email',
      label: 'Email',
      detail: 'farhan16.yr@gmail.com',
      href: 'mailto:farhan16.yr@gmail.com',
    },
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      // Nomor tidak ditampilkan (keputusan Farhan); hanya ajakan mengirim pesan.
      detail: { id: 'Kirim pesan', en: 'Send a message' },
      href: 'https://wa.me/6285772167192',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      detail: 'Farhan Ikmal',
      href: 'https://www.linkedin.com/in/farhan-ikmal-664333262',
    },
    { id: 'github', label: 'GitHub', detail: 'milosss18', href: 'https://github.com/milosss18' },
    {
      id: 'instagram',
      label: 'Instagram',
      detail: '@ikmall1604',
      href: 'https://www.instagram.com/ikmall1604',
    },
  ],
  // PDF dibuat oleh tools/cv/build_cv.py; isinya disalin dari data portofolio ini.
  cv: { id: '/resume/CV-Farhan-Ikmal-ID.pdf', en: '/resume/CV-Farhan-Ikmal-EN.pdf' },
  updated: '2026-12',
  sourceRepoUrl: 'https://github.com/milosss18/portfolio-farhan-ikmal',
};
