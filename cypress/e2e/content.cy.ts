import { en } from '../../src/i18n/en';
import { visitWithPrefs } from '../support/helpers';

// Konten Phase 6: acceptance criteria yang menyangkut isi halaman.

describe('Beranda', () => {
  beforeEach(() => cy.visit('/'));

  it('judul hero menyebut role dan alur kerja dari requirements hingga pelaporan bug', () => {
    cy.get('h1')
      .should(
        'have.text',
        'Junior Quality Assurance Tester, menjaga kualitas perangkat lunak dari requirements hingga pelaporan bug.',
      )
      .and('not.contain.text', 'Engineer');
    cy.get('[data-testid=hero-pitch]')
      .should('contain.text', 'Lulusan S1 Teknik Informatika')
      .and('contain.text', 'mengeksekusi 321 skenario uji dan mencatat 20 butir bug list')
      .and('contain.text', 'Tersedia untuk full-time maupun freelance')
      .and('not.contain.text', '{');
    cy.get('main').should('not.contain.text', 'klien nyata');
    cy.get('[data-testid=experience-qa-freelance] ul li').should('have.length', 4);
  });

  it('bug report dengan bukti menampilkan screenshot yang disamarkan dan bisa diperbesar', () => {
    cy.get('[data-testid=capability-proof-bug]').click();
    cy.get('[data-testid=detail-modal] [data-testid=bug-report]')
      .contains('[data-testid=bug-report]', 'BUG-47')
      .find('[data-testid=bug-evidence]')
      .as('evidence');
    cy.get('@evidence').should('contain.text', 'Bukti screenshot (disamarkan)');
    cy.get('@evidence').find('img').should('have.length', 3);
    cy.get('@evidence')
      .find('img')
      .first()
      .scrollIntoView()
      .should('have.attr', 'src', '/images/studi-kasus/bug-47-sebelum.webp')
      .and(($img) => expect(($img[0] as HTMLImageElement).naturalWidth).to.be.greaterThan(0));
    cy.get('@evidence').find('button').first().click();
    cy.get('@evidence').find('dialog[open] img').should('be.visible');
    // Menutup gambar hanya menutup gambarnya; pop-up studi kasus tetap terbuka.
    cy.get('@evidence').find('dialog[open] button[aria-label]').click();
    cy.get('@evidence').find('dialog[open]').should('not.exist');
    cy.get('[data-testid=detail-modal]').should('have.attr', 'open');
    cy.get('#detail-title').should('be.visible');
    cy.get('@evidence').find('button').first().click();
    cy.get('@evidence')
      .find('dialog[open]')
      .then(($dialog) => {
        ($dialog[0] as HTMLDialogElement).close(); // sama seperti menekan Esc
      });
    cy.get('[data-testid=detail-modal]').should('have.attr', 'open');
    cy.get('#detail-title').should('be.visible');
    // Prioritas Medium tampil di bug mobile.
    cy.get('[data-testid=detail-modal]')
      .contains('[data-testid=bug-report]', 'BUG-02')
      .should('contain.text', 'Prioritas Medium');
  });

  it('layar pertama hanya memakai satu sebutan role', () => {
    cy.get('h1').should('contain.text', 'Junior Quality Assurance Tester');
    cy.get('[data-testid=profile-card]').should('contain.text', 'Junior Quality Assurance Tester');
    cy.get('#tentang').prevAll().should('not.contain.text', 'Software Tester');
  });

  it('FR-04: nama di header; hero menampilkan judul, pitch, CTA, dan kartu profil (role, lokasi, foto)', () => {
    cy.get('[data-testid=brand-link]').should('have.text', 'Farhan Ikmal');
    cy.get('[data-testid=hero-intro]').should('not.exist');
    cy.get('[data-testid=profile-card]')
      .should('contain.text', 'Junior Quality Assurance Tester')
      .and('contain.text', 'Jakarta')
      .and('not.contain.text', 'Lulus')
      .and('not.contain.text', 'Mencari');
    cy.get('[data-testid=profile-card] dl > div').should('have.length', 1);
    cy.get('[data-testid=hero-pitch]').should('be.visible');
    cy.get('[data-testid=profile-card]')
      .should('not.contain.text', 'Terbuka untuk')
      .and('not.contain.text', 'TC-FARHAN');
    cy.get('[data-testid=profile-card] img')
      .should('have.attr', 'alt', 'Foto Farhan Ikmal')
      .and(($img) => expect(($img[0] as HTMLImageElement).naturalWidth).to.be.greaterThan(0));
    cy.get('[data-testid=cta-case-study]').should('not.exist');
    cy.get('[data-testid=cta-contact]')
      .should('have.text', 'Hubungi saya')
      .and('have.attr', 'href', '/#kontak');
  });

  it('section Tentang saya: label, judul tipis, tiga paragraf, tiga baris fakta', () => {
    cy.get('#tentang h2').prev().should('have.text', 'Tentang saya');
    cy.get('#tentang h2')
      .should(
        'have.text',
        'Saya merancang skenario uji, mengeksekusinya, lalu memverifikasi setiap perbaikan.',
      )
      .and('have.css', 'font-weight', '300');
    cy.get('#tentang p:has(strong)').should('have.length', 3);
    cy.get('#tentang')
      .should('contain.text', 'Seluruh pengujian itu saya kerjakan dengan manual testing')
      .and('contain.text', 'SIT pada web pengguna dan CMS')
      .and('contain.text', 'Di dalam tim Agile')
      .and('not.contain.text', '**');
    cy.get('#tentang dl > div').should('have.length', 3);
  });

  it('label pil: di atas judul (Tentang saya, Hasil kerja) atau sebagai judul section', () => {
    cy.get('#tentang-title').prev().should('have.text', 'Tentang saya');
    cy.get('#hasil-title').prev().should('have.text', 'Hasil kerja');
    cy.get('#hasil-title').should('have.css', 'font-size', '24px');
    // Section Studi kasus sudah digabung ke Hasil kerja.
    cy.get('#studi-kasus-title').should('not.exist');
    cy.get('#hasil')
      .should('contain.text', 'klien distributor mesin industri (nama klien dirahasiakan)')
      .and('contain.text', 'Automation dari proyek latihan');
    const labelOnly: Record<string, string> = {
      'proyek-title': 'Proyek',
      'pengalaman-title': 'Pengalaman',
      'keahlian-title': 'Keahlian',
      'kontak-title': 'Kontak',
    };
    for (const [id, label] of Object.entries(labelOnly)) {
      cy.get(`#${id}`).should('have.text', label).and('have.css', 'font-size', '15px');
    }
    cy.get('#keahlian')
      .should('not.contain.text', 'Bukti:')
      .and('not.contain.text', 'Latihan Cypress');
    cy.get('[data-testid=contact-whatsapp]')
      .should('contain.text', 'WhatsApp')
      .and('not.contain.text', '857');
  });

  it('Download CV: tombol di hero menuju PDF sesuai bahasa, dan filenya tersedia', () => {
    cy.title().should('eq', 'Farhan Ikmal — Junior Quality Assurance Tester');
    cy.get('#tentang')
      .prevAll()
      .find('[data-testid=cv-download]')
      .should('have.attr', 'href', '/resume/CV-Farhan-Ikmal-ID.pdf')
      // Aksi utama: satu-satunya tombol hero yang berlatar biru aksen tanpa hover.
      .and('have.css', 'background-color', 'rgb(143, 176, 255)')
      .and('contain.text', 'Download CV (PDF, Bahasa Indonesia)')
      .and('have.attr', 'download');
    cy.get('#kontak [data-testid=cv-download]').should('not.exist');
    cy.get('[data-testid=cta-contact]').should('have.css', 'background-color', 'rgba(0, 0, 0, 0)');
    for (const file of ['CV-Farhan-Ikmal-ID.pdf', 'CV-Farhan-Ikmal-EN.pdf']) {
      cy.request(`/resume/${file}`).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.headers['content-type']).to.contain('application/pdf');
      });
    }
    visitWithPrefs('/', { lang: 'en' });
    cy.get('[data-testid=cv-download]')
      .first()
      .should('have.attr', 'href', '/resume/CV-Farhan-Ikmal-EN.pdf');
  });

  it('kartu Proyek: sampul IT Helpdesk dan panel hasil run Cypress', () => {
    cy.get('[data-testid=project-it-helpdesk] img')
      .should('have.attr', 'src', '/images/it-helpdesk/master-pegawai.webp')
      .scrollIntoView()
      .should(($img) => expect(($img[0] as HTMLImageElement).naturalWidth).to.be.greaterThan(0));
    cy.get('[data-testid=project-cypress-orangehrm] [data-testid=project-run]')
      .should('contain.text', 'Login 6/6')
      .and('contain.text', 'Dashboard 16/16');
  });

  it('kartu Hasil kerja: angka kunci, status retest, dan tombol bukti yang membuka pop-up', () => {
    cy.get('[data-testid=capability-manual]')
      .should('contain.text', '321')
      .and('contain.text', 'skenario dieksekusi');
    cy.get('[data-testid=capability-bug]')
      .should('contain.text', '20')
      .and('contain.text', 'butir bug list dicatat')
      .and('contain.text', 'Retest: Passed');
    cy.get('[data-testid=capability-automation]')
      .should('contain.text', '23')
      .and('contain.text', 'test Cypress, proyek latihan');

    cy.get('[data-testid=capability-proof-bug]').click();
    cy.get('#detail-title').should('contain.text', 'QA Freelance');
    // Kartu bug hanya menampilkan bug report, tanpa tabel hasil dan test case.
    cy.get('[data-testid=detail-modal] [data-testid=bug-report]').should('have.length', 8);
    cy.get('[data-testid=detail-modal] [data-testid=sit-table]').should('not.exist');
    cy.get('[data-testid=detail-modal] [data-testid=cms-table]').should('not.exist');
    cy.get('[data-testid=detail-modal] [data-testid=test-case]').should('not.exist');
    cy.get('[data-testid=modal-close]').click();
    // Dibuka dengan klik mouse: setelah ditutup tidak ada garis fokus yang tertinggal.
    cy.focused().should('not.exist');

    // Klik di mana pun pada kartu (bukan hanya link) membuka pop-up yang sama.
    cy.get('[data-testid=capability-manual]').click(20, 20);
    cy.get('#detail-title').should('contain.text', 'QA Freelance');
    // Kartu manual testing menampilkan tabel hasil dan test case, tanpa bug report.
    cy.get('[data-testid=detail-modal] [data-testid=sit-table]').should('exist');
    cy.get('[data-testid=detail-modal] [data-testid=test-case]').should('have.length', 5);
    cy.get('[data-testid=detail-modal] [data-testid=bug-report]').should('not.exist');
    cy.get('[data-testid=modal-close]').click();
    cy.get('[data-testid=capability-automation]').click('center');
    cy.get('#detail-title').should('contain.text', 'Automation testing dengan Cypress');
    cy.get('[data-testid=modal-close]').click();

    cy.get('[data-testid=capability-proof-automation]').click();
    cy.get('#detail-title').should('contain.text', 'Automation testing dengan Cypress');
    cy.get('[data-testid=modal-close]').click();
  });

  it('AC-05: ringkasan 321 skenario (292 positif, 29 negatif) dan 20 butir bug list', () => {
    cy.get('[data-testid=capability-manual]').should('contain.text', '292 positif, 29 negatif');
    cy.get('[data-testid=capability-bug]')
      .should('contain.text', 'Desktop 13')
      .and('contain.text', 'Mobile 7');
    // Ringkasan dan grid skenario ada di pop-up kartu manual testing, bukan di beranda.
    cy.get('[data-testid=results-summary]').should('not.exist');
    cy.get('[data-testid=capability-proof-manual]').click();
    cy.get('[data-testid=results-summary]')
      .should('contain.text', '292 skenario positif, 29 skenario negatif')
      .and(
        'contain.text',
        'Status akhir: 321 Passed dan 0 Failed, setelah perbaikan atas temuan diuji ulang',
      )
      .and('not.contain.text', 'semuanya Passed');
    // Satu kotak per skenario, dan warnanya warna "lulus", bukan merah.
    cy.get('[data-testid=scenario-grid] span').should('have.length', 321);
    cy.get('[data-testid=scenario-grid] span')
      .first()
      .should('have.css', 'background-color', 'rgb(95, 212, 155)');
  });

  it('AC-10: "Detail proyek" membuka pop-up detail tanpa pindah halaman', () => {
    cy.get('[data-testid=project-cypress-orangehrm] [data-testid=project-detail-link]').click();
    cy.location('pathname').should('eq', '/');
    cy.get('[data-testid=detail-modal]').should('be.visible').and('have.attr', 'open');
    cy.get('[data-testid=detail-modal] #detail-title').should(
      'contain.text',
      'Automation testing dengan Cypress',
    );
    cy.get('[data-testid=detail-modal] [data-testid=run-table] tbody tr').should('have.length', 3);
    cy.get('[data-testid=detail-modal] [data-testid=repo-link]')
      .should('have.attr', 'href', 'https://github.com/milosss18/cypress-orangehrm-e2e')
      .and('have.attr', 'target', '_blank');
    cy.get('[data-testid=detail-modal] [data-testid=back-link]').should('not.exist');
    cy.get('[data-testid=modal-close]').click();
    cy.get('[data-testid=detail-modal]').should('not.be.visible');

    cy.get('[data-testid=project-it-helpdesk] [data-testid=project-detail-link]').click();
    cy.get('[data-testid=detail-modal] #detail-title').should(
      'contain.text',
      'IT Helpdesk Application',
    );
    cy.get('[data-testid=detail-modal] [data-testid=project-note]')
      .scrollIntoView({ offset: { top: -120, left: 0 } })
      .should('be.visible');
  });

  it('Pengalaman dan hero tanpa link studi kasus; kartu Hasil kerja membuka pop-up tanpa pindah halaman', () => {
    cy.get('#pengalaman a').should('not.exist');
    cy.get('[data-testid=cta-case-study]').should('not.exist');
    cy.get('[data-testid=capability-proof-manual]').click();
    cy.location('pathname').should('eq', '/');
    cy.get('[data-testid=detail-modal]').should('be.visible');
    cy.get('[data-testid=detail-modal] [data-testid=sit-table] tfoot').should(
      'contain.text',
      '165',
    );
    cy.get('[data-testid=detail-modal] [data-testid=bug-report]').should('not.exist');
    cy.get('[data-testid=detail-modal] [data-testid=test-case]').should('have.length', 5);
  });

  it('pop-up: Esc dan klik area gelap menutup; fokus kembali ke tombol pembuka; halaman tidak ter-scroll', () => {
    cy.get('[data-testid=capability-proof-manual]').click();
    cy.get('[data-testid=detail-modal]').should('be.visible');
    cy.get('html').should('have.class', 'dialog-open');
    cy.get('h1').should('have.length', 1);
    // Esc ditangani browser: <dialog> memicu event cancel lalu close.
    cy.get('[data-testid=detail-modal]').then(($dialog) => {
      ($dialog[0] as HTMLDialogElement).close();
    });
    cy.get('[data-testid=detail-modal]').should('not.be.visible');
    cy.get('html').should('not.have.class', 'dialog-open');
    cy.focused().should('not.exist');

    // Dibuka lewat keyboard: fokus kembali ke tombol pembuka setelah ditutup.
    cy.get('[data-testid=capability-proof-manual]').focus();
    // Enter pada tombol: keydown lalu click tanpa event pointer, seperti di browser.
    cy.focused()
      .trigger('keydown', { key: 'Enter' })
      .then(($button) => $button[0]!.click());
    cy.get('[data-testid=detail-modal]').should('be.visible');
    cy.get('[data-testid=modal-close]').click();
    cy.focused().should('have.attr', 'data-testid', 'capability-proof-manual');

    cy.get('[data-testid=capability-proof-manual]').click();
    // Tunggu animasi muncul selesai supaya titik klik tepat di tepi pop-up.
    cy.get('[data-testid=detail-modal]')
      .should('be.visible')
      .and('have.css', 'transform', 'none')
      .click('topLeft');
    cy.get('[data-testid=detail-modal]').should('not.be.visible');
  });

  it('pop-up di HP (390 px): muat di layar dan tabel tidak menggeser halaman', () => {
    cy.viewport(390, 844);
    cy.get('[data-testid=capability-proof-manual]').click();
    cy.get('[data-testid=detail-modal]').should(($dialog) => {
      const rect = $dialog[0]!.getBoundingClientRect();
      expect(rect.left).to.be.at.least(0);
      expect(rect.right).to.be.at.most(390);
      expect(rect.height).to.be.at.most(844);
    });
    cy.get('[data-testid=modal-close]').should('be.visible');
    cy.document().then((doc) => expect(doc.documentElement.scrollWidth).to.be.at.most(390));
  });

  it('AC-12: skill tanpa bukti hanya ada di grup sedang dipelajari, tanpa skill level', () => {
    for (const skill of ['Postman', 'API Testing', 'Playwright', 'TypeScript', 'CI/CD']) {
      cy.get('[data-testid=skills-learning]').should('contain.text', skill);
      cy.get('#keahlian li')
        .filter((_, li) => li.textContent === skill)
        .should('have.length', 1);
    }
    cy.get('#keahlian')
      .invoke('text')
      .should('not.match', /\d+\s?%/);
    cy.get('#keahlian progress, #keahlian meter').should('not.exist');
  });

  it('kartu kontak: logo, nama kanal, dan akun; tidak berlatar biru sebelum di-hover', () => {
    const details: Record<string, [string, string]> = {
      email: ['Email', 'farhan16.yr@gmail.com'],
      whatsapp: ['WhatsApp', 'Kirim pesan'],
      linkedin: ['LinkedIn', 'Farhan Ikmal'],
      github: ['GitHub', 'milosss18'],
      instagram: ['Instagram', '@ikmall1604'],
    };
    for (const [id, [name, detail]] of Object.entries(details)) {
      cy.get(`[data-testid=contact-${id}]`)
        .should('contain.text', name)
        .and('contain.text', detail)
        // Tema gelap bawaan: latar kartu = warna permukaan, bukan biru aksen.
        .and('not.have.css', 'background-color', 'rgb(143, 176, 255)')
        .find('svg')
        .should('exist');
    }
  });

  it('AC-13: lima kanal kontak menuju alamat yang benar', () => {
    cy.get('[data-testid=contact-email]').should(
      'have.attr',
      'href',
      'mailto:farhan16.yr@gmail.com',
    );
    const external: Record<string, string> = {
      whatsapp: 'https://wa.me/6285772167192',
      linkedin: 'https://www.linkedin.com/in/farhan-ikmal-664333262',
      github: 'https://github.com/milosss18',
      instagram: 'https://www.instagram.com/ikmall1604',
    };
    for (const [id, href] of Object.entries(external)) {
      cy.get(`[data-testid=contact-${id}]`)
        .should('have.attr', 'href', href)
        .and('have.attr', 'target', '_blank')
        .and('have.attr', 'rel', 'noopener noreferrer');
    }
  });

  it('tanpa menu dan section Pendidikan; pendidikan dan bahasa tetap ada di Tentang saya', () => {
    cy.get('#pendidikan').should('not.exist');
    cy.get('[data-testid=desktop-nav] a[href="/#pendidikan"]').should('not.exist');
    cy.get('#tentang dl')
      .should('contain.text', 'S1 Teknik Informatika')
      .and('contain.text', 'Universitas Indraprasta PGRI')
      .and('contain.text', 'IPK 3,18')
      .and('contain.text', 'Indonesia (menengah atas)')
      .and('contain.text', 'Inggris (dasar)');
  });

  it('FR-03: link navigasi menandai section yang sedang dibaca', () => {
    cy.get('#keahlian').scrollIntoView();
    cy.get('[data-testid=desktop-nav] a[aria-current=true]').should(
      'have.attr',
      'href',
      '/#keahlian',
    );
  });

  it('tidak ada placeholder kurung siku yang ikut tampil', () => {
    cy.get('main')
      .invoke('text')
      .should('not.match', /\[[^\]]*(Phase|dari Farhan|screenshot)[^\]]*\]/i);
  });
});

describe('Studi kasus QA Freelance (pop-up dari kartu Hasil kerja)', () => {
  const MODAL = '[data-testid=detail-modal]';
  beforeEach(() => cy.visit('/'));

  it('AC-08: kartu manual membuka tabel SIT (165), tabel CMS (156), dan 5 test case, tanpa accordion', () => {
    cy.get('[data-testid=capability-proof-manual]').click();
    cy.get(`${MODAL} [data-testid=sit-table] tbody tr`).should('have.length', 4);
    cy.get(`${MODAL} [data-testid=sit-table] tfoot`).should('contain.text', '165');
    cy.get(`${MODAL} [data-testid=cms-table] tbody tr`).should('have.length', 9);
    cy.get(`${MODAL} [data-testid=cms-table] tfoot`).should('contain.text', '156');
    cy.get(`${MODAL} [data-testid=test-case]`).should('have.length', 5);
    cy.get(`${MODAL} details`).should('not.exist');
    cy.get(`${MODAL} [data-testid=method-note] li`).should('have.length', 5);
    cy.get(`${MODAL} [data-testid=method-note]`)
      .should('contain.text', '13 butir di bug list desktop dan 7 butir di bug list mobile')
      .and('not.contain.text', 'BUG-07');
    // Contoh test case tampil lebih dulu daripada tabel hasil dan konteks.
    cy.get(`${MODAL} [data-testid=test-case]`)
      .first()
      .then(($testCase) => {
        cy.get(`${MODAL} [data-testid=sit-table]`).then(($table) => {
          const position = $testCase[0]!.compareDocumentPosition($table[0]!);
          expect(position & Node.DOCUMENT_POSITION_FOLLOWING).to.be.greaterThan(0);
        });
      });
  });

  it('AC-09: bug report dan test case menampilkan field yang diwajibkan', () => {
    cy.get('[data-testid=capability-proof-bug]').click();
    cy.get(`${MODAL} [data-testid=bug-report]`).should('have.length', 8);
    cy.contains('[data-testid=bug-report]', 'BUG-43')
      .should('contain.text', 'Passed')
      .and('contain.text', 'Prioritas High')
      .and('contain.text', 'Web pengguna')
      .and('contain.text', 'Label filter urutan masih berbahasa Inggris')
      .and('contain.text', 'Langkah reproduksi')
      .find('ol li')
      .should('have.length', 3);
    cy.contains('[data-testid=bug-report]', 'BUG-45')
      .should('contain.text', 'Teks judul hero banner tidak sama dengan Figma')
      .and('not.contain.text', 'Warna');
    cy.get('[data-testid=modal-close]').click();

    cy.get('[data-testid=capability-proof-manual]').click();
    cy.contains('[data-testid=test-case]', 'TC-CB-31')
      .should('contain.text', 'Passed')
      .and('contain.text', 'Negatif')
      .and('contain.text', 'Tujuan')
      .and('contain.text', 'Data uji')
      .and('contain.text', 'Hasil yang diharapkan')
      .and('contain.text', 'Bukti screenshot (disamarkan)')
      .find('ol li')
      .should('have.length', 1);
    // Test case tanpa data uji khusus tidak menampilkan baris "Data uji".
    cy.contains('[data-testid=test-case]', 'TC-COMPAR-016')
      .should('not.contain.text', 'Data uji')
      .find('[data-testid=test-case-evidence] img')
      .should('have.length', 2);
  });

  it('NFR-08: nama klien tidak disebut', () => {
    cy.get('main').should('contain.text', 'nama klien dirahasiakan');
    cy.get('[data-testid=capability-proof-manual]').click();
    cy.get(MODAL).should('contain.text', 'nama dirahasiakan');
  });

  it('AC-20: di HP (390 px) keenam kolom tabel terlihat tanpa digeser', () => {
    cy.viewport(390, 844);
    cy.get('[data-testid=capability-proof-manual]').click();
    for (const id of ['sit-table', 'cms-table']) {
      cy.get(`${MODAL} [data-testid=${id}]`)
        .parent()
        .then(($wrap) => {
          const wrap = $wrap[0] as HTMLElement;
          expect(wrap.scrollWidth, id).to.be.at.most(wrap.clientWidth);
        });
      cy.get(`${MODAL} [data-testid=${id}] thead th`).should('have.length', 6);
    }
    cy.document().then((doc) => expect(doc.documentElement.scrollWidth).to.be.at.most(390));
  });

  it('AC-20: di layar sangat sempit tabel di-scroll di dalam wadahnya, bukan menggeser halaman', () => {
    cy.viewport(320, 640);
    cy.get('[data-testid=capability-proof-manual]').click();
    cy.get(`${MODAL} [data-testid=sit-table]`).parent().should('have.css', 'overflow-x', 'auto');
    cy.document().then((doc) => expect(doc.documentElement.scrollWidth).to.be.at.most(320));
  });
});

describe('Detail proyek (pop-up)', () => {
  it('FR-12: IT Helpdesk menampilkan kontribusi dan catatan kerangka tutorial versi baru', () => {
    cy.visit('/');
    cy.get('[data-testid=project-it-helpdesk] [data-testid=project-detail-link]').click();
    cy.get('[data-testid=detail-modal] [data-testid=project-note]').should(
      'contain.text',
      'Kerangka antarmuka diadaptasi',
    );
    cy.get('[data-testid=detail-modal]').should('contain.text', 'Master Pegawai');
    cy.get('[data-testid=detail-modal] [data-testid=repo-link]').should(
      'have.attr',
      'href',
      'https://github.com/milosss18/IT-Helpdesk',
    );
  });
});

describe('Konten dalam bahasa Inggris (AC-14)', () => {
  it('beranda dan studi kasus berganti ke teks Inggris', () => {
    visitWithPrefs('/', { lang: 'en' });
    cy.get('h1').should(
      'contain.text',
      'Junior Quality Assurance Tester, maintaining software quality from requirements',
    );
    cy.get('#kontak h2').should('have.text', en['nav.contact']);
    cy.get('[data-testid=capability-proof-manual]').click();
    cy.get('#detail-title').should('contain.text', 'QA Freelance case study');
    cy.get('[data-testid=results-summary]').should(
      'contain.text',
      '292 positive scenarios, 29 negative scenarios',
    );
    cy.get('[data-testid=modal-close]')
      .should('have.attr', 'aria-label', en['evidence.close'])
      .click();
    cy.get('[data-testid=capability-proof-bug]').click();
    cy.contains('[data-testid=bug-report]', 'BUG-43').should('contain.text', 'Priority: High');
    cy.get('main')
      .invoke('text')
      .should('not.match', /skenario|pengguna|Langkah|Halaman/);
  });
});
