import { PAGES } from '../support/helpers';

describe('Header dan navigasi', () => {
  it('AC-01: nama di header membuka beranda; header berisi navigasi, toggle bahasa, toggle tema', () => {
    cy.visit('/alamat-tidak-ada');
    cy.get('[data-testid=desktop-nav]').should('be.visible').find('a').should('have.length', 6);
    cy.get('[data-testid=lang-toggle]:visible').should('have.length', 1).and('have.text', 'ID');
    cy.get('[data-testid=theme-toggle]').should('be.visible');
    cy.get('[data-testid=brand-link]').should('have.text', 'Farhan Ikmal').click();
    cy.location('pathname').should('eq', '/');
  });

  it('layar lebar: nama di ujung kiri bar, navigasi tepat di tengah, kontrol di kanan', () => {
    for (const width of [1024, 1200, 1440]) {
      cy.viewport(width, 700);
      cy.visit('/');
      cy.get('[data-testid=header-bar]').then(($bar) => {
        const bar = $bar[0].getBoundingClientRect();
        const brand = $bar.find('[data-testid=brand-link]')[0].getBoundingClientRect();
        const nav = $bar.find('nav')[0].getBoundingClientRect();
        const controls = $bar.find('[data-testid=header-controls]')[0].getBoundingClientRect();
        expect(brand.left - bar.left, `nama di ujung kiri (${width})`).to.be.at.most(32);
        expect(nav.left - brand.right, `jarak nama ke menu (${width})`).to.be.at.least(16);
        expect(controls.left - nav.right, `jarak menu ke kontrol (${width})`).to.be.at.least(16);
        expect(Math.abs(nav.left + nav.width / 2 - (bar.left + bar.width / 2))).to.be.lessThan(1);
      });
      cy.get('header').invoke('outerHeight').should('be.lte', 64);
    }
  });

  it('"Tentang saya" ada di kiri "Hasil kerja" dan membuka section Tentang saya di beranda', () => {
    cy.visit('/alamat-tidak-ada');
    cy.get('[data-testid=desktop-nav] a').eq(0).should('have.attr', 'href', '/#tentang');
    cy.get('[data-testid=desktop-nav] a').eq(1).should('have.attr', 'href', '/#hasil');
    cy.get('[data-testid=desktop-nav] a[href="/#tentang"]')
      .should('have.text', 'Tentang saya')
      .click();
    cy.location('pathname').should('eq', '/');
    cy.location('hash').should('eq', '#tentang');
    cy.get('#tentang h2').should('be.visible');
    cy.get('[data-testid=desktop-nav] a[aria-current=true]').should(
      'have.attr',
      'href',
      '/#tentang',
    );
  });

  it('"Hasil kerja" membuka section Hasil kerja di beranda', () => {
    cy.visit('/alamat-tidak-ada');
    cy.get('[data-testid=desktop-nav] a[href="/#hasil"]').click();
    cy.location('pathname').should('eq', '/');
    cy.location('hash').should('eq', '#hasil');
    cy.get('#hasil').should('be.visible').and('contain.text', 'Tiga hal yang saya kerjakan');
    cy.get('#hasil h2').prev().should('have.text', 'Hasil kerja');
    cy.get('[data-testid=desktop-nav] a[aria-current=true]').should('have.attr', 'href', '/#hasil');
  });

  it('link navigasi dari halaman lain membuka section di beranda', () => {
    cy.visit('/alamat-tidak-ada');
    cy.get('[data-testid=desktop-nav] a[href="/#kontak"]').click();
    cy.location('pathname').should('eq', '/');
    cy.location('hash').should('eq', '#kontak');
    cy.get('#kontak').should('be.visible');
  });

  it('pindah halaman memindahkan fokus ke h1 halaman baru', () => {
    cy.visit('/alamat-tidak-ada');
    cy.get('[data-testid=back-home]').click();
    cy.location('pathname').should('eq', '/');
    cy.focused().should('match', 'h1');
  });

  it('AC-18: alamat tidak dikenal menampilkan 404 dengan link ke beranda', () => {
    cy.visit('/alamat-tidak-ada');
    cy.get('[data-testid=not-found]').should('be.visible');
    cy.get('[data-testid=back-home]').click();
    cy.location('pathname').should('eq', '/');
  });

  it('alamat halaman detail lama sudah tidak ada: studi kasus dan proyek hanya dibuka sebagai pop-up', () => {
    for (const path of ['/case-study/qa-freelance', '/projects/it-helpdesk']) {
      cy.visit(path);
      cy.get('[data-testid=not-found]').should('be.visible');
    }
  });

  it('link repo proyek membuka GitHub di tab baru dengan rel aman', () => {
    cy.visit('/');
    cy.get('[data-testid=project-cypress-orangehrm] [data-testid=project-detail-link]').click();
    cy.get('[data-testid=detail-modal] [data-testid=repo-link]')
      .should('have.attr', 'href', 'https://github.com/milosss18/cypress-orangehrm-e2e')
      .and('have.attr', 'target', '_blank')
      .and('have.attr', 'rel', 'noopener noreferrer');
  });

  it('AC-19: skip link menjadi fokus pertama dan memindahkan fokus ke konten', () => {
    cy.visit('/');
    cy.press(Cypress.Keyboard.Keys.TAB);
    cy.focused().should('have.attr', 'data-testid', 'skip-link').and('be.visible');
    cy.focused().click();
    cy.focused().should('have.attr', 'id', 'konten');
  });

  it('setiap halaman punya tepat satu h1 dan landmark header, nav, main, footer (NFR-07)', () => {
    for (const path of PAGES) {
      cy.visit(path);
      cy.get('h1').should('have.length', 1);
      cy.get('header').should('exist');
      cy.get('nav').should('exist');
      cy.get('main').should('exist');
      cy.get('footer').should('exist');
    }
  });
});

describe('Scroll halus', () => {
  it('klik menu bergulir bertahap ke section, tidak langsung melompat', () => {
    cy.visit('/');
    cy.get('[data-testid=desktop-nav] a[href="/#kontak"]').click();
    // Sesaat setelah klik, halaman masih di tengah perjalanan.
    cy.window().then((win) => {
      const max = win.document.documentElement.scrollHeight - win.innerHeight;
      expect(win.scrollY).to.be.lessThan(max);
    });
    cy.get('#kontak').should(($section) => {
      expect($section[0].getBoundingClientRect().top).to.be.lessThan(400);
    });
  });

  it('tombol panah ke atas bergulir halus sampai ke puncak halaman', () => {
    cy.visit('/');
    cy.get('[data-testid=desktop-nav] a[href="/#kontak"]').click();
    cy.window().its('scrollY').should('be.greaterThan', 500);
    cy.get('[data-testid=back-to-top]').click();
    cy.window().its('scrollY').should('be.greaterThan', 0);
    cy.window().its('scrollY').should('eq', 0);
  });
});

describe('Nama di header dan tombol hero', () => {
  it('klik nama saat di beranda bergulir halus ke puncak halaman', () => {
    cy.visit('/');
    cy.get('[data-testid=desktop-nav] a[href="/#kontak"]').click();
    cy.window().its('scrollY').should('be.greaterThan', 500);
    cy.get('[data-testid=brand-link]').click();
    cy.location('hash').should('eq', '');
    // Masih di perjalanan sesaat setelah klik, lalu berhenti di puncak.
    cy.window().its('scrollY').should('be.greaterThan', 0);
    cy.window().its('scrollY').should('eq', 0);
    cy.get('h1').should('be.visible');
  });

  it('tombol "Hubungi saya" di hero berbentuk tombol bergaris dan membuka section Kontak', () => {
    cy.visit('/');
    cy.get('[data-testid=cta-contact]').should(($contact) => {
      expect($contact.css('border-top-width')).to.eq('1px');
      expect($contact.css('border-top-style')).to.eq('solid');
      expect($contact.css('text-decoration-line')).to.eq('none');
    });
    cy.get('[data-testid=cta-contact]').click();
    cy.location('hash').should('eq', '#kontak');
    cy.get('#kontak-title').should('be.visible');
  });
});

describe('Header di HP dan tablet: bar satu baris dan menu layar penuh', () => {
  for (const width of [320, 360, 390, 600, 768, 820, 1023]) {
    it(`${width} px: bar berisi nama, ikon tema, dan tombol menu; menu menampilkan enam link utuh`, () => {
      cy.viewport(width, 900);
      cy.visit('/');
      cy.get('[data-testid=desktop-nav]').should('not.be.visible');
      cy.get('[data-testid=mobile-menu]').should('not.be.visible');
      cy.get('header').invoke('outerHeight').should('be.lte', 64);
      cy.get('[data-testid=header-bar]').then(($bar) => {
        const bar = $bar[0].getBoundingClientRect();
        const items = $bar.find(
          '[data-testid=brand-link], [data-testid=theme-toggle], [data-testid=menu-button]',
        );
        expect(items.length).to.eq(3);
        const rects = [...items].map((el) => el.getBoundingClientRect());
        for (const [index, rect] of rects.entries()) {
          expect(rect.left, `elemen ${index} tidak keluar di kiri`).to.be.at.least(bar.left);
          expect(rect.right, `elemen ${index} tidak keluar di kanan`).to.be.at.most(bar.right);
          expect(rect.height, `elemen ${index} tinggi sentuh`).to.be.at.least(43.5);
        }
        expect(rects[0]!.right, 'nama tidak menimpa ikon tema').to.be.at.most(rects[1]!.left + 0.5);
        expect(rects[1]!.right, 'ikon tema tidak menimpa tombol menu').to.be.at.most(
          rects[2]!.left + 0.5,
        );
      });

      cy.get('[data-testid=menu-button]').should('have.attr', 'aria-expanded', 'false').click();
      cy.get('[data-testid=menu-button]').should('have.attr', 'aria-expanded', 'true');
      cy.get('[data-testid=mobile-menu]').should('be.visible');
      // Bar tetap di atas menu: nama dan tombol tutup masih bisa dipakai.
      cy.get('[data-testid=brand-link]').should('be.visible');
      cy.get('[data-testid=mobile-nav] a').should('have.length', 6);
      cy.get('[data-testid=mobile-nav] li')
        .last()
        .should('have.css', 'opacity', '1')
        .then(() => {
          const links = [...Cypress.$('[data-testid=mobile-nav] a')];
          const rects = links.map((el) => el.getBoundingClientRect());
          for (const [index, rect] of rects.entries()) {
            expect(rect.left, `link ${index} kiri`).to.be.at.least(0);
            expect(rect.right, `link ${index} kanan`).to.be.at.most(width);
            expect(rect.top, `link ${index} di bawah bar`).to.be.at.least(64);
            expect(rect.bottom, `link ${index} di dalam layar`).to.be.at.most(900);
            if (index > 0) expect(rect.top).to.be.at.least(rects[index - 1]!.bottom - 0.5);
          }
        });
      cy.get('[data-testid=mobile-menu] [data-testid=lang-toggle]').should('be.visible');
      cy.get('[data-testid=menu-contact]').should('be.visible');
      cy.document().then((doc) => expect(doc.documentElement.scrollWidth).to.be.at.most(width));

      cy.get('[data-testid=menu-button]').click();
      cy.get('[data-testid=mobile-menu]').should('not.be.visible');
    });
  }

  it('390 px: Esc menutup menu', () => {
    cy.viewport(390, 844);
    cy.visit('/');
    cy.get('[data-testid=menu-button]').click();
    cy.get('[data-testid=mobile-menu]').should('be.visible');
    cy.get('body').type('{esc}');
    cy.get('[data-testid=mobile-menu]').should('not.be.visible');
    cy.get('[data-testid=menu-button]').should('have.attr', 'aria-expanded', 'false');
  });

  it('390 px: klik link terakhir menutup menu, membuka section tujuan, judulnya tidak tertutup header', () => {
    cy.viewport(390, 844);
    cy.visit('/');
    cy.get('[data-testid=menu-button]').click();
    cy.get('[data-testid=mobile-nav] a[href="/#kontak"]').click();
    cy.location('hash').should('eq', '#kontak');
    cy.get('[data-testid=mobile-menu]').should('not.be.visible');
    cy.get('#kontak-title').should('be.visible');
  });

  it('390 px: toggle bahasa di dalam menu mengganti bahasa link', () => {
    cy.viewport(390, 844);
    cy.visit('/');
    cy.get('[data-testid=menu-button]').click();
    cy.get('[data-testid=mobile-menu] [data-testid=lang-toggle]').click();
    cy.get('html').should('have.attr', 'lang', 'en');
    cy.get('[data-testid=mobile-nav]').should('contain.text', 'Contact');
  });

  it('768 px: header menempel di atas dan judul section tujuan tidak tertutup olehnya', () => {
    cy.viewport(768, 1024);
    cy.visit('/');
    cy.get('[data-testid=menu-button]').click();
    cy.get('[data-testid=mobile-nav] a[href="/#proyek"]').click();
    cy.get('#proyek-title').should(($title) => {
      const header = Cypress.$('header')[0]!.getBoundingClientRect();
      expect(header.top).to.eq(0);
      const top = $title[0]!.getBoundingClientRect().top;
      expect(top).to.be.at.least(header.bottom);
      expect(top).to.be.lessThan(400);
    });
  });
});

describe('Membuka dan me-refresh halaman', () => {
  it('refresh setelah klik menu Kontak: halaman kembali mulai dari beranda, bukan dari bawah', () => {
    cy.visit('/');
    cy.get('[data-testid=desktop-nav] a[href="/#kontak"]').click();
    cy.location('hash').should('eq', '#kontak');
    cy.window().its('scrollY').should('be.greaterThan', 500);
    cy.reload();
    cy.get('h1').should('be.visible');
    cy.window().its('scrollY').should('eq', 0);
    cy.location('hash').should('eq', '');
  });

  it('alamat dengan #section dibuka langsung: tetap mulai dari beranda', () => {
    cy.visit('/#kontak');
    cy.get('h1').should('be.visible');
    cy.window().its('scrollY').should('eq', 0);
  });
});

describe('Responsif', () => {
  // NFR-04: HP kecil, HP, tablet tegak, tablet rebah.
  for (const width of [320, 390, 768, 1024]) {
    it(`AC-20: tanpa horizontal scroll di ${width} px`, () => {
      cy.viewport(width, 800);
      for (const path of PAGES) {
        cy.visit(path);
        cy.document().then((doc) => {
          expect(doc.documentElement.scrollWidth, path).to.be.at.most(width);
        });
      }
    });
  }

  it('tablet 768 px: hero dua kolom, kartu profil di kanan judul', () => {
    cy.viewport(768, 1024);
    cy.visit('/');
    cy.get('h1').then(($h1) => {
      const title = $h1[0].getBoundingClientRect();
      cy.get('[data-testid=profile-card]').then(($card) => {
        const card = $card[0].getBoundingClientRect();
        expect(card.left).to.be.greaterThan(title.left + 200);
        expect(card.top).to.be.lessThan(title.bottom);
        expect(card.right).to.be.at.most(768);
      });
    });
  });

  it('scroll bar bawaan disembunyikan; garis progres di atas layar terisi saat halaman digulir', () => {
    cy.viewport(1280, 720);
    cy.visit('/');
    cy.window().then((win) =>
      expect(win.innerWidth - win.document.documentElement.clientWidth).to.eq(0),
    );
    const scale = ($bar: JQuery) =>
      $bar[0]!.getBoundingClientRect().width / $bar.parent()[0]!.getBoundingClientRect().width;
    cy.get('[data-testid=scroll-progress] > div').should(($bar) => expect(scale($bar)).to.eq(0));
    cy.scrollTo('bottom');
    cy.get('[data-testid=scroll-progress] > div').should(($bar) =>
      expect(scale($bar)).to.be.closeTo(1, 0.01),
    );
  });
});
