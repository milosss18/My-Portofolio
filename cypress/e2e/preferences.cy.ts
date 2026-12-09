import { en } from '../../src/i18n/en';
import { id } from '../../src/i18n/id';
import { visitWithPrefs } from '../support/helpers';

describe('Bahasa (FR-17)', () => {
  it('default ID: html lang="id" dan teks antarmuka dari kamus ID', () => {
    cy.visit('/');
    cy.get('html').should('have.attr', 'lang', 'id');
    cy.get('[data-testid=lang-toggle]:visible').should('have.text', 'ID');
    cy.get('[data-testid=desktop-nav]').should('contain.text', id['nav.results']);
  });

  it('AC-14: toggle EN mengganti teks antarmuka dan html lang', () => {
    cy.visit('/');
    cy.get('[data-testid=lang-toggle]:visible').click();
    cy.get('[data-testid=lang-toggle]:visible').should('have.text', 'EN');
    cy.get('html').should('have.attr', 'lang', 'en');
    cy.get('[data-testid=desktop-nav]').should('contain.text', en['nav.results']);
    cy.get('[data-testid=skip-link]').should('have.text', en['skip.toContent']);
    cy.title().should('eq', en['meta.home.title']);
    // Cek "tidak ada teks Indonesia tersisa" di seluruh konten dilakukan di Phase 7 setelah konten lengkap.
  });

  it('AC-15: pilihan EN bertahan setelah reload dan pindah halaman', () => {
    cy.visit('/');
    cy.get('[data-testid=lang-toggle]:visible').click();
    cy.get('[data-testid=lang-toggle]:visible').should('have.text', 'EN');
    cy.reload();
    cy.get('html').should('have.attr', 'lang', 'en');
    cy.visit('/alamat-tidak-ada');
    cy.get('html').should('have.attr', 'lang', 'en');
    cy.get('[data-testid=back-home]').should('contain.text', en['notFound.backHome']);
  });
});

describe('Tema (FR-18)', () => {
  it('AC-16: kunjungan pertama memakai tema gelap', () => {
    cy.visit('/');
    cy.get('html').should('have.attr', 'data-theme', 'dark');
  });

  it('AC-17: tema terang bertahan setelah reload', () => {
    cy.visit('/');
    cy.get('[data-testid=theme-toggle]').click();
    cy.get('html').should('have.attr', 'data-theme', 'light');
    cy.reload();
    cy.get('html').should('have.attr', 'data-theme', 'light');
  });

  it('AC-17: tema terang terpasang sebelum React dirender (tanpa kedipan gelap)', () => {
    let themeBeforeReact: string | null = null;
    cy.visit('/', {
      onBeforeLoad(win) {
        win.localStorage.setItem('theme', 'light');
        // Dibaca saat DOM selesai di-parse: script di <head> sudah jalan, bundle React (module) belum.
        win.document.addEventListener('readystatechange', () => {
          if (win.document.readyState === 'interactive' && themeBeforeReact === null) {
            themeBeforeReact = win.document.documentElement.getAttribute('data-theme');
          }
        });
      },
    });
    cy.get('[data-testid=theme-toggle]').should('exist');
    cy.then(() => expect(themeBeforeReact).to.eq('light'));
  });

  it('preferensi tersimpan dibaca saat kunjungan ulang', () => {
    visitWithPrefs('/alamat-tidak-ada', { theme: 'light', lang: 'en' });
    cy.get('html').should('have.attr', 'data-theme', 'light').and('have.attr', 'lang', 'en');
  });
});
