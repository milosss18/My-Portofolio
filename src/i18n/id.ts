/**
 * Teks antarmuka bahasa Indonesia (bahasa default). Kamus ini menjadi acuan key:
 * en.ts wajib punya key yang persis sama (dicek oleh type check dan unit test).
 * Penanda {nama} diisi saat dipakai; angka selalu datang dari data, tidak ditulis di sini.
 */
export const id = {
  'skip.toContent': 'Lewati ke konten',

  'nav.label': 'Navigasi utama',
  'menu.open': 'Buka menu',
  'menu.close': 'Tutup menu',
  'menu.label': 'Menu',
  'nav.about': 'Tentang saya',
  'nav.results': 'Hasil kerja',
  'nav.projects': 'Proyek',
  'nav.experience': 'Pengalaman',
  'nav.skills': 'Keahlian',
  'nav.contact': 'Kontak',

  'lang.toEn': 'ID, ganti bahasa ke Inggris',
  'lang.toId': 'EN, ganti bahasa ke Indonesia',
  'theme.toLight': 'Ganti ke tema terang',
  'theme.toDark': 'Ganti ke tema gelap',
  backToTop: 'Kembali ke atas',

  'cv.download': 'Download CV',
  'cv.downloadHint': '(PDF, Bahasa Indonesia)',
  'cta.contact': 'Hubungi saya',

  'status.passed': 'Passed',
  'status.failed': 'Failed',
  'status.blocked': 'Blocked',
  'priority.low': 'Prioritas Low',
  'priority.medium': 'Prioritas Medium',
  'priority.high': 'Prioritas High',
  'priority.critical': 'Prioritas Critical',

  'capabilities.title': 'Tiga hal yang saya kerjakan',
  'capabilities.accent': 'beserta buktinya.',
  'capabilities.context':
    'Manual testing dan bug reporting dari pekerjaan QA Freelance untuk klien distributor mesin industri (nama klien dirahasiakan). Automation dari proyek latihan.',
  'capabilities.proof': 'Lihat buktinya',
  'capabilities.manual.unit': 'skenario dieksekusi',
  'capabilities.bug.unit': 'butir bug list dicatat',
  'capabilities.automation.unit': 'test Cypress, proyek latihan',
  'capabilities.manual.title': 'Manual dan SIT testing',
  'capabilities.manual.body':
    'Skenario positif, negatif, dan edge case dari requirements, untuk web pengguna dan CMS yang saling terhubung.',
  'capabilities.bug.title': 'Bug reporting',
  'capabilities.bug.body':
    'Judul, langkah reproduksi, prioritas, dan bukti screenshot, dicatat di bug list desktop dan mobile.',
  'capabilities.automation.title': 'Automation, tahap belajar',
  'capabilities.automation.body':
    'Skrip end-to-end untuk situs demo OrangeHRM dalam {specs} spec, run terakhir mode headless.',
  'terminal.userWeb': 'web pengguna',
  'terminal.cmsPages': '{cmsPages} halaman',
  'terminal.retest': 'Retest',
  'terminal.retry': '({count} retry)',

  'results.label': 'Hasil eksekusi uji',
  'results.headline': '{positive} skenario positif, {negative} skenario negatif',
  'results.finalStatus':
    'Status akhir: {passed} Passed dan {failed} Failed, setelah perbaikan atas temuan diuji ulang.',
  'results.sit': 'Web pengguna (SIT)',
  'results.cms': 'CMS, {cmsPages} halaman',
  'results.split': '{positive} positif, {negative} negatif',
  'results.legend': 'Satu kotak satu skenario. Kotak penuh = positif, kotak garis = negatif.',

  'project.kind.practice': 'Proyek latihan',
  'project.kind.team': 'Proyek tim saat magang',
  'project.inProgress': 'dalam pengembangan',
  'project.detail': 'Detail proyek',
  'project.repoShort': 'Repo di GitHub',
  'project.repo': 'Lihat repo di GitHub',
  'project.run.title': 'Hasil run terakhir',
  'project.run.summary': 'Mode headless. {passed} dari {tests} test lulus.',
  'project.coverage': 'Cakupan skrip',
  'project.coverage.inProgress': 'dalam pengerjaan',
  'project.techniques': 'Teknik yang dipakai',
  'project.contributions': 'Kontribusi saya',
  'project.note': 'Catatan',

  'experience.at': 'di',

  'caseStudy.context': 'Konteks dan peran',
  'caseStudy.scope': 'Cakupan',
  'caseStudy.inScope': 'Dalam cakupan saya',
  'caseStudy.outOfScope': 'Di luar cakupan saya',
  'caseStudy.method': 'Cara membaca angka di halaman ini',
  'caseStudy.sit.title': 'SIT web pengguna',
  'caseStudy.sit.summary': '{count} skenario pada {groups} fitur, {failed} gagal.',
  'caseStudy.cms.title': 'Uji fungsi CMS',
  'caseStudy.cms.summary': '{count} skenario pada {groups} halaman, {failed} gagal.',
  'caseStudy.bugs.title': 'Contoh bug report',
  'caseStudy.bugs.desktop': 'Desktop',
  'caseStudy.bugs.mobile': 'Mobile, lebar 390 px',
  'caseStudy.areas': 'Area yang diuji',
  'caseStudy.testCases.title': 'Contoh test case',

  'table.feature': 'Fitur',
  'table.cmsPage': 'Halaman CMS',
  'table.positive': 'Positif',
  'table.negative': 'Negatif',
  'table.total': 'Total',
  'table.passed': 'Passed',
  'table.failed': 'Failed',
  'table.spec': 'Spec',
  'table.tests': 'Test',
  'table.passedTests': 'Lulus',
  'table.note': 'Catatan',

  'bug.steps': 'Langkah reproduksi',
  'bug.evidence': 'Bukti screenshot (disamarkan)',
  'testCase.goal': 'Tujuan',
  'testCase.data': 'Data uji',
  'testCase.steps': 'Langkah',
  'testCase.expected': 'Hasil yang diharapkan',

  'evidence.title': 'Bukti screenshot',
  'evidence.body': 'Tangkapan layar yang sudah disamarkan. Klik untuk memperbesar.',
  'skills.count': '{count} keahlian',
  'evidence.projectTitle': 'Tampilan aplikasi',
  'evidence.projectBody': 'Tangkapan layar aplikasi dengan data contoh. Klik untuk memperbesar.',
  'evidence.enlarge': 'Perbesar gambar',
  'evidence.close': 'Tutup',

  'link.newTab': '(membuka tab baru)',

  'footer.updated': 'Diperbarui {month}',
  'footer.title': 'Butuh QA tester?',
  'footer.accent': 'Mari berdiskusi.',
  'footer.body':
    'Terbuka untuk posisi full-time maupun freelance. Ceritakan singkat kebutuhan pengujiannya lewat email atau WhatsApp.',
  'footer.email': 'Kirim email',
  'footer.whatsapp': 'Chat WhatsApp',
  'footer.time': 'Pukul {time} di Jakarta (WIB)',
  'footer.contactLabel': 'Kontak',

  'notFound.title': 'Halaman tidak ditemukan',
  'notFound.body':
    'Alamat yang dibuka tidak ada di website ini. Mungkin link-nya salah ketik atau halamannya sudah dipindah.',
  'notFound.expectedLabel': 'Hasil yang diharapkan',
  'notFound.expected': 'Halaman {path} terbuka',
  'notFound.actualLabel': 'Hasil aktual',
  'notFound.actual': 'Halaman tidak ditemukan (404)',
  'notFound.backHome': 'Kembali ke beranda',

  'meta.home.title': 'Farhan Ikmal — Junior Quality Assurance Tester',
  'meta.home.description':
    'Portfolio Farhan Ikmal, Junior Quality Assurance Tester di Jakarta: studi kasus pengujian web dan CMS, bug report, test case, dan proyek automation Cypress.',
  'meta.notFound.title': 'Halaman tidak ditemukan — Farhan Ikmal',
} as const;

export type TranslationKey = keyof typeof id;
