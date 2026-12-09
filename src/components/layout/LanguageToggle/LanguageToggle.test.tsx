import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { LanguageProvider } from '../../../context/LanguageContext';
import { LanguageToggle } from './LanguageToggle';

function renderToggle() {
  return render(
    <LanguageProvider>
      <LanguageToggle />
    </LanguageProvider>,
  );
}

describe('LanguageToggle (FR-17)', () => {
  it('default menampilkan ID dan html lang="id"', () => {
    renderToggle();
    expect(screen.getByTestId('lang-toggle')).toHaveTextContent('ID');
    expect(document.documentElement.lang).toBe('id');
  });

  it('klik mengganti teks menjadi EN, html lang, dan menyimpan pilihan; klik lagi kembali ke ID', () => {
    renderToggle();
    fireEvent.click(screen.getByTestId('lang-toggle'));
    expect(screen.getByTestId('lang-toggle')).toHaveTextContent('EN');
    expect(document.documentElement.lang).toBe('en');
    expect(window.localStorage.getItem('lang')).toBe('en');
    fireEvent.click(screen.getByTestId('lang-toggle'));
    expect(screen.getByTestId('lang-toggle')).toHaveTextContent('ID');
    expect(window.localStorage.getItem('lang')).toBe('id');
  });

  it('memakai pilihan yang tersimpan saat dimuat ulang', () => {
    window.localStorage.setItem('lang', 'en');
    renderToggle();
    expect(screen.getByTestId('lang-toggle')).toHaveTextContent('EN');
    expect(screen.getByRole('button')).toHaveAccessibleName('EN, switch language to Indonesian');
  });
});
