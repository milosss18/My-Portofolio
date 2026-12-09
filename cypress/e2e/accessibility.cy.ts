import { PAGES, visitWithPrefs } from '../support/helpers';

// NFR-02: 0 temuan axe serious atau critical di setiap halaman, kedua tema.
const THEMES = ['dark', 'light'] as const;

describe('Aksesibilitas otomatis (axe)', () => {
  for (const theme of THEMES) {
    for (const path of PAGES) {
      it(`${path} — tema ${theme}`, () => {
        visitWithPrefs(path, { theme });
        cy.get('h1').should('exist');
        cy.injectAxe();
        cy.checkA11y(undefined, { includedImpacts: ['serious', 'critical'] });
      });
    }
  }

  for (const theme of THEMES) {
    it(`pop-up studi kasus terbuka — tema ${theme}`, () => {
      visitWithPrefs('/', { theme });
      cy.injectAxe();
      for (const card of ['manual', 'bug']) {
        cy.get(`[data-testid=capability-proof-${card}]`).click();
        // Kontras diukur setelah animasi muncul selesai (saat memudar masuk warnanya belum penuh).
        cy.get('[data-testid=detail-modal]')
          .should('be.visible')
          .and('have.css', 'transform', 'none');
        cy.checkA11y('[data-testid=detail-modal]', { includedImpacts: ['serious', 'critical'] });
        cy.get('[data-testid=modal-close]').click();
      }
    });
  }

  it('beranda di 390 px — tema gelap', () => {
    cy.viewport(390, 844);
    cy.visit('/');
    cy.get('h1').should('exist');
    cy.injectAxe();
    cy.checkA11y(undefined, { includedImpacts: ['serious', 'critical'] });
  });

  it('menu layar penuh di 390 px — tema terang dan gelap', () => {
    cy.viewport(390, 844);
    cy.visit('/');
    cy.get('[data-testid=menu-button]').click();
    cy.get('[data-testid=mobile-nav] li').last().should('have.css', 'opacity', '1');
    cy.injectAxe();
    cy.checkA11y('header', { includedImpacts: ['serious', 'critical'] });
    cy.get('[data-testid=theme-toggle]').click();
    cy.get('[data-testid=mobile-nav] li').last().should('have.css', 'opacity', '1');
    cy.checkA11y('header', { includedImpacts: ['serious', 'critical'] });
  });
});
