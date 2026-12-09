import type { Experience } from '../types/content';

/** Sumber: situs lama (section Pengalaman). Urutan dari yang terbaru. */
export const experiences: Experience[] = [
  {
    id: 'qa-freelance',
    kind: 'work',
    years: '2025–2026',
    role: { id: 'Quality Assurance (Freelance)', en: 'Quality Assurance (Freelance)' },
    organization: 'CV. Inside Job',
    period: {
      id: 'November 2025 sampai Juli 2026, Jakarta',
      en: 'November 2025 to July 2026, Jakarta',
    },
    summary: {
      id: 'Menguji secara manual dua aplikasi web klien: web pengguna (company profile dan katalog produk dua bahasa) dan CMS-nya.',
      en: 'Manually tested two client web applications: the user web (a bilingual company profile and product catalog) and its CMS.',
    },
    highlights: [
      {
        id: 'Menganalisis dokumen requirements dan menyusun test case positif, negatif, dan edge case, misalnya untuk pencarian, filter brand, dan perbandingan produk',
        en: 'Analyzed requirements documents and wrote positive, negative, and edge case test cases, for example for search, brand filter, and product comparison',
      },
      {
        id: 'Menguji fungsi empat fitur web pengguna ({sit} skenario) dan sembilan halaman CMS ({cms} skenario) sesuai spesifikasi',
        en: 'Tested the functions of four user web features ({sit} scenarios) and nine CMS pages ({cms} scenarios) against the specifications',
      },
      {
        id: 'Menulis bug report dengan judul, langkah reproduksi, prioritas, dan bukti screenshot, lalu berkoordinasi dengan developer',
        en: 'Wrote bug reports with a title, reproduction steps, priority, and screenshot evidence, then coordinated with developers',
      },
      {
        id: 'Menguji ulang perbaikan bug dan mencatat screenshot bukti saat status berubah menjadi Passed',
        en: 'Retested bug fixes and recorded screenshot evidence when the status changed to Passed',
      },
    ],
    skills: [
      'Manual Testing',
      'Functional Testing',
      'Regression Testing',
      'End-to-End Testing',
      'System Integration Testing (SIT)',
      'UAT',
      'Requirements Analysis',
      'Test Case Design',
      'Bug Reporting',
    ],
  },
  {
    id: 'frontend-intern',
    kind: 'work',
    years: '2025',
    role: { id: 'Frontend Developer (Magang)', en: 'Frontend Developer (Intern)' },
    organization: 'PT. Machro Trend Technology',
    period: { id: 'April 2025 sampai Juli 2025, Jakarta', en: 'April 2025 to July 2025, Jakarta' },
    summary: {
      id: 'Ikut mengembangkan aplikasi IT Helpdesk untuk mengelola tiket keluhan pengguna dengan Java (NetBeans), dikerjakan berkelompok bersama anggota tim magang lain (5 orang).',
      en: 'Helped develop an IT Helpdesk application to manage user complaint tickets with Java (NetBeans), built in a group with other interns (5 people).',
    },
    highlights: [
      {
        id: 'Membangun dan memperbaiki antarmuka Java Swing pada modul Laporan Peminjaman, Laporan Pegawai, Laporan Tiket, dan Master Pegawai',
        en: 'Built and improved the Java Swing interface for the Loan Report, Employee Report, Ticket Report, and Employee Master modules',
      },
      { id: 'Membantu pada bagian database SQL', en: 'Helped with the SQL database part' },
      {
        id: 'Berkolaborasi dengan tim menggunakan GitHub',
        en: 'Collaborated with the team using GitHub',
      },
    ],
    skills: ['Java', 'Swing', 'MySQL', 'GitHub', 'Teamwork'],
  },
];
