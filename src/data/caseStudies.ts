import type { CaseStudy, Localized } from '../types/content';

/** Nama yang sama di dua bahasa (nama fitur, nama halaman CMS). */
const same = (text: string): Localized => ({ id: text, en: text });

const WEB_USER: Localized = { id: 'Web pengguna', en: 'User web' };

/**
 * Sumber: situs lama (section Hasil kerja dan Pengalaman). Nama klien disamarkan (NFR-08).
 * Angka total tidak ditulis di sini; dihitung dari baris tabel lewat utils/results.ts.
 */
const qaFreelance: CaseStudy = {
  slug: 'qa-freelance',
  title: { id: 'Studi kasus QA Freelance', en: 'QA Freelance case study' },
  shortTitle: same('QA Freelance'),
  titleAccent: same('CV. Inside Job.'),
  summary: {
    id: 'Pengujian manual website company profile dan katalog produk dua bahasa, beserta CMS yang terintegrasi dengannya.',
    en: 'Manual testing of a bilingual company profile and product catalog website, together with the CMS integrated with it.',
  },
  teaser: {
    id: 'Pengujian manual website company profile dua bahasa dan CMS-nya untuk klien distributor mesin industri (nama klien dirahasiakan), November 2025 sampai Juli 2026.',
    en: 'Manual testing of a bilingual company profile website and its CMS for a client, an industrial machinery distributor (client name kept confidential), November 2025 to July 2026.',
  },
  highlights: [
    {
      id: 'Tabel SIT empat fitur dan uji sembilan halaman CMS',
      en: 'SIT table for four features and tests on nine CMS pages',
    },
    {
      id: '{bugExamples} contoh bug report dan {testCaseExamples} contoh test case',
      en: '{bugExamples} bug report examples and {testCaseExamples} test case examples',
    },
    {
      id: 'Cakupan, metodologi, dan batasan pekerjaan',
      en: 'Scope, methodology, and limitations of the work',
    },
  ],
  facts: [
    { label: { id: 'Peran', en: 'Role' }, value: same('QA (Freelance)') },
    {
      label: { id: 'Periode', en: 'Period' },
      value: { id: 'November 2025 sampai Juli 2026', en: 'November 2025 to July 2026' },
    },
    {
      label: { id: 'Klien', en: 'Client' },
      value: {
        id: 'Distributor mesin industri, nama dirahasiakan',
        en: 'Industrial machinery distributor, name kept confidential',
      },
    },
    {
      label: { id: 'Hasil', en: 'Result' },
      value: {
        id: '{total} skenario dieksekusi, {bugs} butir bug list',
        en: '{total} scenarios executed, {bugs} bug list items',
      },
    },
  ],
  context: [
    {
      id: 'Dua aplikasi diuji manual. Pertama, web pengguna: company profile dan katalog produk dua bahasa (Indonesia/Inggris) dengan halaman brand, detail dan perbandingan produk, dealer resmi, dan berita. Kedua, web admin berupa CMS untuk mengelola produk, brand, berita, dealer, dan user.',
      en: 'Two applications were tested manually. First, the user web: a bilingual (Indonesian/English) company profile and product catalog with brand pages, product details and comparison, authorized dealers, and news. Second, the admin web, a CMS for managing products, brands, news, dealers, and users.',
    },
    {
      id: 'Saya menganalisis dokumen requirements, menyusun dan mengeksekusi skenario uji positif dan negatif, mencatat temuan di bug list dengan langkah reproduksi dan bukti, serta berkoordinasi dengan developer.',
      en: 'I analyzed requirements documents, wrote and executed positive and negative test scenarios, logged findings in bug lists with reproduction steps and evidence, and coordinated with developers.',
    },
  ],
  inScope: [
    {
      id: 'SIT web pengguna untuk empat fitur: Choose Brand, Detail Brand, Comparison, dan About Us ({sit} skenario)',
      en: 'SIT on the user web for four features: Choose Brand, Detail Brand, Comparison, and About Us ({sit} scenarios)',
    },
    {
      id: 'Pengujian fungsi CMS pada sembilan halaman, termasuk halaman daftar data dan form ({cms} skenario)',
      en: 'Functional testing of the CMS across nine pages, including list data and form pages ({cms} scenarios)',
    },
    {
      id: 'Bug list web pengguna dan CMS: dua bahasa, kesesuaian dengan Figma, filter dan perbandingan produk, tampilan responsif dan mobile (390 px), serta SEO',
      en: 'Bug lists for the user web and the CMS: two languages, conformance to Figma, product filter and comparison, responsive and mobile layout (390 px), and SEO',
    },
  ],
  outOfScope: [
    {
      id: 'Skenario uji fitur lain pada sheet SIT yang sama.',
      en: 'Test scenarios for other features in the same SIT sheet.',
    },
  ],
  methodNotes: [
    {
      id: 'Setiap skenario dilacak di Google Sheets dengan status TODO, Passed, Failed, dan Blocked.',
      en: 'Every scenario is tracked in Google Sheets with TODO, Passed, Failed, and Blocked statuses.',
    },
    {
      id: 'Passed berarti hasil aktual sesuai hasil yang diharapkan pada eksekusi terakhir, setelah perbaikan atas temuan diuji ulang.',
      en: 'Passed means the actual result matched the expected result on the last execution, after fixes for findings were retested.',
    },
    {
      id: 'Bug list dikerjakan bersama anggota tim lain. Angka dan contoh di sini hanya butir yang saya catat sendiri: {bugsDesktop} butir di bug list desktop dan {bugsMobile} butir di bug list mobile.',
      en: 'The bug lists were worked on together with other team members. The numbers and examples here only include items I logged myself: {bugsDesktop} items on the desktop bug list and {bugsMobile} items on the mobile bug list.',
    },
    {
      id: 'Kontrak berakhir sebelum proyek selesai, sehingga sebagian temuan belum sempat diperbaiki dan diuji ulang.',
      en: 'The contract ended before the project was completed, so some findings were not yet fixed and retested.',
    },
    {
      id: 'Nama merek dan tautan bukti disamarkan.',
      en: 'Brand names and evidence links are anonymized.',
    },
  ],
  sitResults: [
    { label: same('Choose Brand'), positive: 26, negative: 7, passed: 33, failed: 0 },
    { label: same('Detail Brand'), positive: 54, negative: 6, passed: 60, failed: 0 },
    { label: same('Comparison'), positive: 27, negative: 4, passed: 31, failed: 0 },
    { label: same('About Us'), positive: 35, negative: 6, passed: 41, failed: 0 },
  ],
  sitNote: {
    id: '12 skenario negatif (6 di About Us, 6 di Detail Brand) saya tambahkan sendiri, misalnya ujung carousel, URL tidak valid, klik cepat berulang, dan batas jumlah produk perbandingan.',
    en: '12 negative scenarios (6 in About Us, 6 in Detail Brand) were added by me, for example carousel boundaries, invalid URLs, rapid repeated clicks, and the product comparison limit.',
  },
  cmsResults: [
    { label: same('About Us'), positive: 34, negative: 0, passed: 34, failed: 0 },
    { label: same('Brand'), positive: 12, negative: 1, passed: 13, failed: 0 },
    { label: same('Brand, form'), positive: 12, negative: 1, passed: 13, failed: 0 },
    {
      label: { id: 'Article, daftar data', en: 'Article, list data' },
      positive: 12,
      negative: 1,
      passed: 13,
      failed: 0,
    },
    { label: same('Article, form'), positive: 23, negative: 2, passed: 25, failed: 0 },
    {
      label: { id: 'Category Article, daftar data', en: 'Category Article, list data' },
      positive: 11,
      negative: 0,
      passed: 11,
      failed: 0,
    },
    { label: same('Category Article, form'), positive: 12, negative: 0, passed: 12, failed: 0 },
    {
      label: { id: 'Product Management, daftar data', en: 'Product Management, list data' },
      positive: 15,
      negative: 0,
      passed: 15,
      failed: 0,
    },
    { label: same('Product Management, form'), positive: 19, negative: 1, passed: 20, failed: 0 },
  ],
  bugListCount: { desktop: 13, mobile: 7 },
  bugIntro: {
    id: 'Desktop: {bugsDesktop} butir, semuanya Passed setelah diuji ulang. Mobile: {bugsMobile} butir pada lebar 390 px, status mengikuti sheet saat dicatat.',
    en: 'Desktop: {bugsDesktop} items, all Passed after retesting. Mobile: {bugsMobile} items at 390 px width; statuses follow the sheet at the time of recording.',
  },
  bugReports: [
    {
      id: 'BUG-47',
      platform: 'desktop',
      status: 'passed',
      area: WEB_USER,
      title: {
        id: 'Halaman detail berita menjadi blank atau 404 saat bahasa diganti.',
        en: 'The news detail page becomes blank or shows 404 when the language is switched.',
      },
      impact: {
        id: 'Dampaknya, pengunjung tidak bisa membaca berita setelah berganti bahasa.',
        en: 'As a result, visitors cannot read the news after switching the language.',
      },
      evidence: [
        {
          src: '/images/studi-kasus/bug-47-sebelum.webp',
          alt: {
            id: 'Halaman detail berita versi bahasa Inggris menampilkan pesan 404, This page could not be found.',
            en: 'The English news detail page shows a 404 message, This page could not be found.',
          },
          caption: {
            id: 'Saat bug terjadi: detail berita versi bahasa Inggris menampilkan 404.',
            en: 'When the bug occurred: the English news detail page shows a 404.',
          },
        },
        {
          src: '/images/studi-kasus/bug-47-sesudah-id.webp',
          alt: {
            id: 'Halaman detail berita versi bahasa Indonesia tampil lengkap dengan judul, tanggal, dan gambar.',
            en: 'The Indonesian news detail page loads with its title, date, and image.',
          },
          caption: {
            id: 'Setelah diperbaiki: detail berita tampil di versi bahasa Indonesia.',
            en: 'After the fix: the news detail page loads in Indonesian.',
          },
        },
        {
          src: '/images/studi-kasus/bug-47-sesudah-en.webp',
          alt: {
            id: 'Halaman detail berita yang sama tampil lengkap di versi bahasa Inggris.',
            en: 'The same news detail page loads in English.',
          },
          caption: {
            id: 'Setelah diperbaiki: berita yang sama tampil di versi bahasa Inggris.',
            en: 'After the fix: the same article loads in English.',
          },
        },
      ],
    },
    {
      id: 'BUG-44',
      platform: 'desktop',
      status: 'passed',
      area: WEB_USER,
      title: {
        id: 'Halaman About Us masih memiliki masalah responsif.',
        en: 'The About Us page still has responsive issues.',
      },
      impact: {
        id: 'Layout tidak menyesuaikan ukuran layar, muncul horizontal scrolling, elemen keluar dari viewport, dan konten terpotong.',
        en: 'The layout does not adapt to the screen size, horizontal scrolling appears, elements overflow the viewport, and content is cut off.',
      },
      evidence: [
        {
          src: '/images/studi-kasus/bug-44-sebelum.webp',
          alt: {
            id: 'Halaman dengan scrollbar horizontal di bagian bawah dan teks yang terpotong di sisi kiri.',
            en: 'A page with a horizontal scrollbar at the bottom and text cut off on the left side.',
          },
          caption: {
            id: 'Saat bug terjadi: muncul scrollbar horizontal dan teks terpotong di sisi kiri.',
            en: 'When the bug occurred: a horizontal scrollbar appears and text is cut off on the left.',
          },
        },
        {
          src: '/images/studi-kasus/bug-44-sesudah.webp',
          alt: {
            id: 'Halaman yang sama tampil utuh mengikuti lebar layar tanpa scrollbar horizontal.',
            en: 'The same page fits the screen width with no horizontal scrollbar.',
          },
          caption: {
            id: 'Setelah diperbaiki: halaman mengikuti lebar layar, tanpa scrollbar horizontal.',
            en: 'After the fix: the page fits the screen width, with no horizontal scrollbar.',
          },
        },
      ],
    },
    {
      id: 'BUG-43',
      platform: 'desktop',
      status: 'passed',
      priority: 'high',
      area: WEB_USER,
      title: {
        id: 'Label filter urutan masih berbahasa Inggris saat bahasa diubah ke Indonesia.',
        en: 'The sort filter labels are still in English when the language is switched to Indonesian.',
      },
      impact: {
        id: 'Pilihan Ascending dan Descending di halaman brand tidak ikut diterjemahkan, sehingga antarmuka tampil campuran dua bahasa.',
        en: 'The Ascending and Descending options on the brand page are not translated, so the interface shows a mix of two languages.',
      },
      steps: [
        { id: 'Buka menu Merek', en: 'Open the Brands menu' },
        { id: 'Pilih satu merek', en: 'Select one brand' },
        {
          id: 'Cek filter Ascending dan Descending',
          en: 'Check the Ascending and Descending filter',
        },
      ],
      evidence: [
        {
          src: '/images/studi-kasus/bug-43-sebelum.webp',
          alt: {
            id: 'Halaman katalog produk berbahasa Indonesia dengan pilihan urutan yang masih bertuliskan Descending.',
            en: 'The product catalogue page in Indonesian with the sort option still labelled Descending.',
          },
          caption: {
            id: 'Saat bug terjadi: halaman berbahasa Indonesia, pilihan urutan masih bertuliskan Descending.',
            en: 'When the bug occurred: the page is in Indonesian, but the sort option still reads Descending.',
          },
        },
        {
          src: '/images/studi-kasus/bug-43-sesudah.webp',
          alt: {
            id: 'Pilihan urutan di halaman katalog produk sudah berbahasa Indonesia: Terlama dan Terbaru.',
            en: 'The sort options on the product catalogue page are now in Indonesian: Terlama and Terbaru.',
          },
          caption: {
            id: 'Setelah diperbaiki: pilihan urutan tampil dalam bahasa Indonesia, Terlama dan Terbaru.',
            en: 'After the fix: the sort options appear in Indonesian, Terlama and Terbaru.',
          },
        },
      ],
    },
    {
      id: 'BUG-42',
      platform: 'desktop',
      status: 'passed',
      area: WEB_USER,
      title: {
        id: 'Gambar produk tidak muncul di halaman compare produk.',
        en: 'Product images do not appear on the product compare page.',
      },
      impact: {
        id: 'Pengguna tidak bisa melihat gambar produk yang sedang dibandingkan.',
        en: 'Users cannot see the images of the products being compared.',
      },
      steps: [
        { id: 'Buka menu Merek', en: 'Open the Brands menu' },
        { id: 'Pilih satu merek', en: 'Select one brand' },
        { id: 'Pilih produk yang akan dibandingkan', en: 'Select the products to compare' },
        { id: 'Klik Bandingkan', en: 'Click Compare' },
      ],
      evidence: [
        {
          src: '/images/studi-kasus/bug-42-sebelum.webp',
          alt: {
            id: 'Halaman Bandingkan Produk dengan tiga kotak produk kosong; yang tampil hanya ikon gambar rusak.',
            en: 'The Compare Products page with three empty product boxes showing only broken-image icons.',
          },
          caption: {
            id: 'Saat bug terjadi: ketiga kotak produk kosong, gambar tidak termuat.',
            en: 'When the bug occurred: all three product boxes are empty, the images fail to load.',
          },
        },
        {
          src: '/images/studi-kasus/bug-42-sesudah.webp',
          alt: {
            id: 'Halaman Bandingkan Produk menampilkan gambar dua produk yang dipilih.',
            en: 'The Compare Products page shows the images of the two selected products.',
          },
          caption: {
            id: 'Setelah diperbaiki: gambar produk yang dibandingkan tampil.',
            en: 'After the fix: the images of the compared products are shown.',
          },
        },
      ],
    },
    {
      id: 'BUG-45',
      platform: 'desktop',
      status: 'passed',
      area: WEB_USER,
      title: {
        id: 'Teks judul hero banner tidak sama dengan Figma, ukuran font terlalu besar.',
        en: 'The hero banner title text does not match Figma; the font size is too large.',
      },
      impact: {
        id: 'Judul hero banner di beranda tampil berbeda dari desain Figma.',
        en: 'The hero banner title on the home page looks different from the Figma design.',
      },
      steps: [
        { id: 'Buka menu Beranda', en: 'Open the Home menu' },
        { id: 'Cek judul di hero banner', en: 'Check the title in the hero banner' },
      ],
      evidence: [
        {
          src: '/images/studi-kasus/bug-45-sebelum.webp',
          alt: {
            id: 'Hero banner beranda versi bahasa Inggris; judul dua baris berukuran besar dan ditandai kotak merah.',
            en: 'The English home hero banner; the two-line title is large and marked with a red box.',
          },
          caption: {
            id: 'Saat bug terjadi: judul hero banner yang ditandai tampil terlalu besar.',
            en: 'When the bug occurred: the marked hero banner title is too large.',
          },
        },
        {
          src: '/images/studi-kasus/bug-45-sesudah.webp',
          alt: {
            id: 'Hero banner beranda versi bahasa Inggris setelah diperbaiki; judul dua baris tampil lebih kecil.',
            en: 'The English home hero banner after the fix; the two-line title is smaller.',
          },
          caption: {
            id: 'Setelah diperbaiki: judul hero banner setelah ukuran font disesuaikan.',
            en: 'After the fix: the hero banner title after the font size was adjusted.',
          },
        },
      ],
    },
    {
      id: 'BUG-01',
      platform: 'mobile',
      status: 'passed',
      priority: 'critical',
      title: {
        id: 'Tampilan halaman News di mobile tidak sesuai Figma.',
        en: 'The News page on mobile does not match Figma.',
      },
      impact: {
        id: 'Tombol “Baca Selengkapnya” terpotong, hero banner tertutup konten di atasnya, search bar terlalu kecil sehingga tidak bisa diakses, dan filter lebih lebar dari desain. Pada kartu berita, tanggal ada di atas (di Figma di bawah) dan kategori di kiri (di Figma di kanan).',
        en: 'The “Read More” button is cut off, the hero banner is covered by the content above it, the search bar is too small to use, and the filter is wider than designed. On news cards, the date is on top (bottom in Figma) and the category is on the left (right in Figma).',
      },
      steps: [
        { id: 'Buka versi mobile', en: 'Open the mobile version' },
        { id: 'Buka menu News', en: 'Open the News menu' },
        { id: 'Bandingkan dengan desain Figma', en: 'Compare with the Figma design' },
      ],
      evidence: [
        {
          src: '/images/studi-kasus/bug-01-sebelum.webp',
          alt: {
            id: 'Halaman News di layar ponsel: kartu berita menutupi hero banner, tombol Baca Selengkapnya terpotong, dan kolom pencarian sangat sempit.',
            en: 'The News page on a phone screen: the news card covers the hero banner, the Read More button is cut off, and the search field is very narrow.',
          },
          caption: {
            id: 'Saat bug terjadi: tombol “Baca Selengkapnya” terpotong dan kolom pencarian terlalu sempit.',
            en: 'When the bug occurred: the “Read More” button is cut off and the search field is too narrow.',
          },
        },
        {
          src: '/images/studi-kasus/bug-01-sesudah.webp',
          alt: {
            id: 'Halaman News di layar ponsel setelah diperbaiki: hero banner, judul, tombol Baca Selengkapnya, dan kolom pencarian tampil utuh.',
            en: 'The News page on a phone screen after the fix: the hero banner, title, Read More button, and search field are fully visible.',
          },
          caption: {
            id: 'Setelah diperbaiki: hero banner, tombol, dan kolom pencarian tampil utuh.',
            en: 'After the fix: the hero banner, button, and search field are fully visible.',
          },
        },
      ],
    },
    {
      id: 'BUG-02',
      platform: 'mobile',
      status: 'passed',
      priority: 'medium',
      title: {
        id: 'Ukuran kartu produk di pop-up compare produk masih berantakan.',
        en: 'Product card sizes in the product compare pop-up are still broken.',
      },
      impact: {
        id: 'Kartu produk di daftar pop-up tampil terlalu besar sehingga terpotong di layar ponsel.',
        en: 'Product cards in the pop-up list are too large, so they are cut off on a phone screen.',
      },
      steps: [
        { id: 'Buka halaman Merek', en: 'Open the Brands page' },
        { id: 'Pilih salah satu merek', en: 'Select one brand' },
        {
          id: 'Klik tombol Compare pada salah satu kartu produk',
          en: 'Click the Compare button on one of the product cards',
        },
      ],
      evidence: [
        {
          src: '/images/studi-kasus/bug-02-sebelum.webp',
          alt: {
            id: 'Pop-up Bandingkan Produk di layar ponsel; gambar kartu produk terlalu besar dan terpotong di tepi daftar.',
            en: 'The Compare Products pop-up on a phone screen; product card images are too large and cut off at the edge of the list.',
          },
          caption: {
            id: 'Saat bug terjadi: kartu produk di pop-up terlalu besar dan terpotong.',
            en: 'When the bug occurred: product cards in the pop-up are too large and cut off.',
          },
        },
        {
          src: '/images/studi-kasus/bug-02-sesudah.webp',
          alt: {
            id: 'Halaman perbandingan di layar ponsel: tiga kartu produk hasil pilihan dari pop-up tampil sejajar dan utuh, ditandai kotak merah.',
            en: 'The comparison page on a phone screen: the three product cards chosen in the pop-up are shown side by side and complete, marked with a red box.',
          },
          caption: {
            id: 'Setelah diperbaiki: di halaman perbandingan, kartu produk yang dipilih tampil rapi dan utuh.',
            en: 'After the fix: on the comparison page, the selected product cards are tidy and fully visible.',
          },
        },
      ],
    },
    {
      id: 'BUG-17',
      platform: 'mobile',
      status: 'passed',
      priority: 'low',
      title: {
        id: 'Highlight merah tombol Compare dan Brochure kurang terlihat saat diklik.',
        en: 'The red highlight on the Compare and Brochure buttons is barely visible when clicked.',
      },
      impact: {
        id: 'Terjadi berulang kali: setelah tombol diklik, pengguna sulit melihat tombol mana yang sedang aktif.',
        en: 'It happens repeatedly: after clicking, users can hardly tell which button is active.',
      },
      steps: [
        { id: 'Buka halaman Merek', en: 'Open the Brands page' },
        { id: 'Pilih salah satu merek', en: 'Select one brand' },
        {
          id: 'Klik tombol Compare pada salah satu kartu produk',
          en: 'Click the Compare button on one of the product cards',
        },
      ],
      evidence: [
        {
          src: '/images/studi-kasus/bug-17-sebelum.webp',
          alt: {
            id: 'Daftar kartu produk di layar ponsel; tombol Compare dan Brochure tampil tanpa highlight merah.',
            en: 'A product card list on a phone screen; the Compare and Brochure buttons show no red highlight.',
          },
          caption: {
            id: 'Saat bug terjadi: tombol Compare dan Brochure tidak menampilkan highlight merah.',
            en: 'When the bug occurred: the Compare and Brochure buttons show no red highlight.',
          },
        },
        {
          src: '/images/studi-kasus/bug-17-sesudah.webp',
          alt: {
            id: 'Tombol Compare pada kartu produk pertama berwarna merah penuh, tombol lain tetap putih.',
            en: 'The Compare button on the first product card is solid red while the other buttons stay white.',
          },
          caption: {
            id: 'Setelah diperbaiki: tombol Compare yang diklik berwarna merah jelas.',
            en: 'After the fix: the clicked Compare button is clearly red.',
          },
        },
      ],
    },
  ],
  featuredBugId: 'BUG-43',
  testCaseIntro: {
    id: '{testCaseExamples} contoh dari sheet SIT fitur Comparison dan Choose Brand. Skenario diturunkan dari requirements dan desain Figma, lalu dilengkapi input tidak valid dan edge case.',
    en: '{testCaseExamples} examples from the SIT sheets for the Comparison and Choose Brand features. Scenarios are derived from the requirements and the Figma design, then extended with invalid inputs and edge cases.',
  },
  testCases: [
    {
      id: 'TC-COMPAR-014',
      status: 'passed',
      type: { id: 'Positif', en: 'Positive' },
      goal: {
        id: 'Memastikan tampilan 3 kolom dengan nama dan spesifikasi muncul sesuai produk yang dipilih.',
        en: 'Make sure the 3-column view shows the names and specifications of the selected products.',
      },
      steps: [
        {
          id: 'Cek tampilan kolom spesifikasi',
          en: 'Check the specification columns',
        },
      ],
      expected: {
        id: 'Semua kolom sesuai dengan nama dan data spesifikasi produk yang dipilih.',
        en: 'All columns match the names and specification data of the selected products.',
      },
      evidence: [
        {
          src: '/images/studi-kasus/tc-compar-014.webp',
          alt: {
            id: 'Bagian Specifications dengan tiga kolom produk; tiap kolom berisi nama produk dan baris spesifikasinya.',
            en: 'The Specifications section with three product columns; each column holds a product name and its specification rows.',
          },
          caption: {
            id: 'Tiga kolom spesifikasi terisi sesuai produk yang dipilih.',
            en: 'Three specification columns filled in for the selected products.',
          },
        },
      ],
    },
    {
      id: 'TC-COMPAR-016',
      status: 'passed',
      type: { id: 'Positif', en: 'Positive' },
      goal: {
        id: 'Memastikan slot perbandingan produk yang belum dipilih ditampilkan dalam keadaan kosong.',
        en: 'Make sure a comparison slot with no product selected is shown empty.',
      },
      steps: [
        {
          id: 'Cek slot produk pada halaman Comparison',
          en: 'Check the product slots on the Comparison page',
        },
      ],
      expected: {
        id: 'Slot yang kosong tetap menampilkan placeholder tanpa gambar, nama produk, maupun spesifikasi produk. Tombol “Add Product” hanya tersedia pada slot kosong.',
        en: 'An empty slot still shows a placeholder with no image, product name, or specifications. The “Add Product” button is only available on empty slots.',
      },
      evidence: [
        {
          src: '/images/studi-kasus/tc-compar-016-a.webp',
          alt: {
            id: 'Tiga slot perbandingan; slot ketiga kosong dan hanya slot itu yang memiliki tombol Add Product.',
            en: 'Three comparison slots; the third is empty and is the only one with an Add Product button.',
          },
          caption: {
            id: 'Slot ketiga kosong, dengan tombol “Add Product” hanya di slot itu.',
            en: 'The third slot is empty, with “Add Product” only on that slot.',
          },
        },
        {
          src: '/images/studi-kasus/tc-compar-016-b.webp',
          alt: {
            id: 'Bagian spesifikasi; kolom ketiga kosong dengan tulisan There is no product.',
            en: 'The specifications section; the third column is empty and reads There is no product.',
          },
          caption: {
            id: 'Kolom spesifikasi slot kosong menampilkan placeholder “There is no product”.',
            en: 'The specification column of the empty slot shows the “There is no product” placeholder.',
          },
        },
      ],
    },
    {
      id: 'TC-COMPAR-011',
      status: 'passed',
      type: { id: 'Positif', en: 'Positive' },
      goal: {
        id: 'Memastikan tombol “Ubah Model” berfungsi membuka pop-up pemilihan produk.',
        en: 'Make sure the “Change Model” button opens the product selection pop-up.',
      },
      steps: [
        {
          id: 'Klik tombol Ubah Model (saat diuji tampil sebagai “Change Model” karena bahasa situs Inggris)',
          en: 'Click the Change Model button',
        },
      ],
      expected: {
        id: 'Pop-up Compare Product muncul.',
        en: 'The Compare Product pop-up appears.',
      },
      evidence: [
        {
          src: '/images/studi-kasus/tc-compar-011.webp',
          alt: {
            id: 'Pop-up Compare Product terbuka dengan filter, kolom pencarian, daftar produk, dan tiga produk terpilih di bilah bawah.',
            en: 'The Compare Product pop-up is open with filters, a search field, a product list, and three selected products in the bottom bar.',
          },
          caption: {
            id: 'Pop-up Compare Product terbuka setelah tombol diklik.',
            en: 'The Compare Product pop-up opens after the button is clicked.',
          },
        },
      ],
    },
    {
      id: 'TC-CB-30',
      status: 'passed',
      type: { id: 'Negatif', en: 'Negative' },
      goal: {
        id: 'Memastikan sistem menolak penambahan produk saat slot terisi penuh.',
        en: 'Make sure the system rejects adding a product when all slots are full.',
      },
      steps: [
        {
          id: 'Isi seluruh slot hingga mencapai batas maksimum',
          en: 'Fill every slot up to the maximum',
        },
        {
          id: 'Tambahkan 1 produk lain',
          en: 'Add 1 more product',
        },
      ],
      expected: {
        id: 'Muncul pop-up peringatan batas slot sudah penuh.',
        en: 'A warning pop-up appears saying the slot limit has been reached.',
      },
      evidence: [
        {
          src: '/images/studi-kasus/tc-cb-30.webp',
          alt: {
            id: 'Pop-up Compare Product dengan tiga produk terpilih dan peringatan Max compared product is 3 di pojok kanan atas.',
            en: 'The Compare Product pop-up with three selected products and a Max compared product is 3 warning in the top right corner.',
          },
          caption: {
            id: 'Peringatan “Max compared product is 3” muncul saat menambah produk keempat.',
            en: 'The “Max compared product is 3” warning appears when adding a fourth product.',
          },
        },
      ],
    },
    {
      id: 'TC-CB-31',
      status: 'passed',
      type: { id: 'Negatif', en: 'Negative' },
      goal: {
        id: 'Pencarian dengan karakter khusus.',
        en: 'Search with special characters.',
      },
      testData: '@#$%^&*()',
      steps: [
        {
          id: 'Ketik karakter khusus seperti @#$%^&*() pada kolom pencarian',
          en: 'Type special characters such as @#$%^&*() in the search field',
        },
      ],
      expected: {
        id: 'Tidak menyebabkan error atau crash. Hasil pencarian kosong atau menampilkan pesan “Produk tidak ditemukan”.',
        en: 'No error or crash. The search result is empty or shows the message “Product not found”.',
      },
      evidence: [
        {
          src: '/images/studi-kasus/tc-cb-31.webp',
          alt: {
            id: 'Kolom pencarian berisi karakter khusus; daftar produk kosong dengan pesan No products match your criteria.',
            en: 'The search field contains special characters; the product list is empty with the message No products match your criteria.',
          },
          caption: {
            id: 'Pencarian karakter khusus: daftar kosong dengan pesan, tanpa error.',
            en: 'Special-character search: an empty list with a message, no error.',
          },
        },
      ],
    },
  ],
  testedAreas: [
    { id: 'Dua bahasa (ID/EN)', en: 'Two languages (ID/EN)' },
    { id: 'Kesesuaian dengan Figma', en: 'Conformance to Figma' },
    { id: 'Filter dan perbandingan produk', en: 'Product filter and comparison' },
    same('CMS (upload)'),
    { id: 'Tampilan responsif', en: 'Responsive layout' },
    same('SEO'),
  ],
  // Screenshot yang sudah disamarkan menyusul dari Farhan; selama kosong, galeri tidak dirender.
  evidence: [],
};

export const caseStudies: CaseStudy[] = [qaFreelance];

/** Studi kasus yang disorot di beranda dan dituju CTA "Lihat studi kasus". */
export const featuredCaseStudy: CaseStudy = qaFreelance;
