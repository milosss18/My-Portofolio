import type { Localized, Project } from '../types/content';

const same = (text: string): Localized => ({ id: text, en: text });

/** Sumber: situs lama (section Proyek) dan keputusan Farhan untuk catatan kerangka tutorial. */
const cypressOrangehrm: Project = {
  slug: 'cypress-orangehrm',
  kind: 'practice',
  inProgress: true,
  title: { id: 'Automation testing dengan Cypress', en: 'Automation testing with Cypress' },
  titleAccent: { id: 'proyek latihan OrangeHRM.', en: 'OrangeHRM practice project.' },
  summary: {
    id: 'Skrip end-to-end untuk situs demo publik OrangeHRM, dibuat untuk melatih automation testing: {tests} test dalam {specs} spec.',
    en: 'End-to-end scripts for the public OrangeHRM demo site, built to practice automation testing: {tests} tests across {specs} specs.',
  },
  tech: ['Cypress', 'JavaScript'],
  repoUrl: 'https://github.com/milosss18/cypress-orangehrm-e2e',
  facts: [
    {
      label: { id: 'Jenis', en: 'Type' },
      value: { id: 'Proyek latihan pribadi', en: 'Personal practice project' },
    },
    {
      label: { id: 'Target uji', en: 'Test target' },
      value: { id: 'Situs demo publik OrangeHRM', en: 'Public OrangeHRM demo site' },
    },
    { label: { id: 'Teknologi', en: 'Technology' }, value: same('Cypress, JavaScript') },
    {
      label: same('Status'),
      value: { id: 'Dalam pengembangan', en: 'In progress' },
    },
  ],
  runResults: [
    {
      spec: 'Login',
      total: 6,
      passed: 6,
      note: { id: '1 positif, 5 negatif', en: '1 positive, 5 negative' },
    },
    { spec: 'Dashboard', total: 16, passed: 16 },
    {
      spec: 'Admin',
      total: 1,
      passed: 1,
      retries: 1,
      note: { id: 'Lulus setelah satu kali percobaan ulang', en: 'Passed after one retry' },
    },
  ],
  coverage: [
    {
      name: 'Login',
      detail: {
        id: '6 skenario: 1 positif dan 5 negatif, termasuk username dan password kosong.',
        en: '6 scenarios: 1 positive and 5 negative, including empty username and password.',
      },
    },
    {
      name: 'Dashboard',
      detail: {
        id: 'Judul halaman, menu samping, widget, opsi profil, dan tooltip pie chart.',
        en: 'Page title, side menu, widgets, profile options, and pie chart tooltips.',
      },
    },
    {
      name: 'Admin',
      inProgress: true,
      detail: {
        id: 'Pengujian filter pada User Management.',
        en: 'Filter testing in User Management.',
      },
    },
  ],
  techniques: [
    {
      id: 'Sesi login dipakai ulang agar pengujian lebih cepat',
      en: 'The login session is reused to speed up testing',
    },
    {
      id: 'Tangkapan layar disimpan sebagai bukti',
      en: 'Screenshots are saved as evidence',
    },
  ],
  // Screenshot run Cypress menyusul dari Farhan.
  evidence: [],
};

const itHelpdesk: Project = {
  slug: 'it-helpdesk',
  kind: 'team',
  inProgress: false,
  title: same('IT Helpdesk Application'),
  titleAccent: { id: 'proyek tim saat magang.', en: 'internship team project.' },
  summary: {
    id: 'Aplikasi IT Helpdesk berbasis Java Swing untuk pengelolaan tiket keluhan pengguna, dikerjakan berkelompok saat magang di PT. Machro Trend Technology (April sampai Juli 2025), bersama anggota tim magang lain (5 orang).',
    en: 'A Java Swing-based IT Helpdesk application for managing user complaint tickets, built in a group during an internship at PT. Machro Trend Technology (April to July 2025), together with other interns (5 people).',
  },
  tech: ['Java', 'Swing', 'NetBeans', 'MySQL', 'GitHub'],
  repoUrl: 'https://github.com/milosss18/IT-Helpdesk',
  facts: [
    {
      label: { id: 'Jenis', en: 'Type' },
      value: { id: 'Proyek tim saat magang', en: 'Internship team project' },
    },
    {
      label: { id: 'Tempat', en: 'Company' },
      value: same('PT. Machro Trend Technology'),
    },
    {
      label: { id: 'Teknologi', en: 'Technology' },
      value: same('Java, Swing, NetBeans, MySQL, GitHub'),
    },
    {
      label: { id: 'Periode', en: 'Period' },
      value: { id: 'April sampai Juli 2025', en: 'April to July 2025' },
    },
  ],
  contributions: [
    {
      id: 'Membangun dan memperbaiki antarmuka Java Swing pada modul Laporan Peminjaman, Laporan Pegawai, Laporan Tiket, dan Master Pegawai',
      en: 'Built and improved the Java Swing interface for the Loan Report, Employee Report, Ticket Report, and Employee Master modules',
    },
    { id: 'Membantu pada bagian database SQL', en: 'Helped with the SQL database part' },
  ],
  note: {
    id: 'Kerangka antarmuka diadaptasi dari tutorial, lalu saya kembangkan untuk modul Laporan Peminjaman, Laporan Pegawai, Laporan Tiket, dan Master Pegawai. Repo masih memuat beberapa berkas dari kerangka awal tersebut.',
    en: 'The interface framework was adapted from a tutorial, and I then developed it for the Loan Report, Employee Report, Ticket Report, and Employee Master modules. The repo still contains some files from that original framework.',
  },
  cover: {
    src: '/images/it-helpdesk/master-pegawai.webp',
    alt: {
      id: 'Halaman Master Pegawai aplikasi IT Helpdesk: tabel data pegawai dengan tombol Tambah.',
      en: 'Employee Master page of the IT Helpdesk application: the employee table with an Add button.',
    },
  },
  // Screenshot dari Farhan; isinya data contoh aplikasi, bukan data pribadi sungguhan.
  evidence: [
    {
      src: '/images/it-helpdesk/master-pegawai.webp',
      alt: {
        id: 'Halaman Master Pegawai: tabel data pegawai dengan tombol Tambah di atasnya.',
        en: 'Employee Master page: the employee table with an Add button above it.',
      },
      caption: {
        id: 'Master Pegawai, tabel data dan tombol Tambah',
        en: 'Employee Master, data table and Add button',
      },
    },
    {
      src: '/images/it-helpdesk/pegawai-form-tambah.webp',
      alt: {
        id: 'Form Tambah Data Pegawai yang masih kosong, dengan ID pegawai terisi otomatis serta tombol Simpan dan Batal.',
        en: 'Empty Add Employee form with the employee ID filled in automatically and Save and Cancel buttons.',
      },
      caption: { id: 'Form tambah data pegawai', en: 'Add employee form' },
    },
    {
      src: '/images/it-helpdesk/pegawai-baris-dipilih.webp',
      alt: {
        id: 'Master Pegawai dengan satu baris dipilih; muncul tombol Ubah, Hapus, dan Cancel.',
        en: 'Employee Master with one row selected; Edit, Delete, and Cancel buttons appear.',
      },
      caption: {
        id: 'Baris dipilih: muncul tombol Ubah, Hapus, dan Cancel',
        en: 'Row selected: Edit, Delete, and Cancel buttons appear',
      },
    },
    {
      src: '/images/it-helpdesk/pegawai-form-ubah.webp',
      alt: {
        id: 'Form Perbarui Data Pegawai berisi ID, nama, email, jenis kelamin, jabatan, telepon, dan tanggal bergabung.',
        en: 'Update Employee form with ID, name, email, gender, position, phone, and join date.',
      },
      caption: { id: 'Form ubah data pegawai', en: 'Edit employee form' },
    },
    {
      src: '/images/it-helpdesk/pegawai-konfirmasi-hapus.webp',
      alt: {
        id: 'Pop-up konfirmasi hapus data di halaman Master Pegawai dengan pilihan Yes dan No.',
        en: 'Delete confirmation pop-up on the Employee Master page with Yes and No options.',
      },
      caption: { id: 'Pop-up konfirmasi hapus data pegawai', en: 'Delete confirmation pop-up' },
    },
    {
      src: '/images/it-helpdesk/laporan-tiket.webp',
      alt: {
        id: 'Halaman Laporan Tiket: filter tanggal mulai dan sampai, tombol Tampilkan dan Print, serta tabel tiket.',
        en: 'Ticket Report page: start and end date filters, Show and Print buttons, and the ticket table.',
      },
      caption: {
        id: 'Laporan Tiket, filter tanggal dan tabel',
        en: 'Ticket Report, date filters and table',
      },
    },
    {
      src: '/images/it-helpdesk/laporan-tiket-cetak.webp',
      alt: {
        id: 'Hasil cetak Laporan Tiket di JasperViewer.',
        en: 'Ticket Report print preview in JasperViewer.',
      },
      caption: { id: 'Hasil cetak Laporan Tiket', en: 'Ticket Report printout' },
    },
    {
      src: '/images/it-helpdesk/laporan-pegawai.webp',
      alt: {
        id: 'Halaman Laporan Pegawai: tabel pegawai dengan tombol Print.',
        en: 'Employee Report page: the employee table with a Print button.',
      },
      caption: {
        id: 'Laporan Pegawai, tabel dan tombol Print',
        en: 'Employee Report, table and Print button',
      },
    },
    {
      src: '/images/it-helpdesk/laporan-peminjaman-cetak.webp',
      alt: {
        id: 'Hasil cetak Laporan Peminjaman di JasperViewer.',
        en: 'Loan Report print preview in JasperViewer.',
      },
      caption: { id: 'Hasil cetak Laporan Peminjaman', en: 'Loan Report printout' },
    },
  ],
};

export const projects: Project[] = [cypressOrangehrm, itHelpdesk];

/** Proyek automation yang hasil run-nya tampil di kartu terminal beranda. */
export const automationProject: Project = cypressOrangehrm;
