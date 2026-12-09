import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { LanguageProvider } from '../../../context/LanguageContext';
import { ThemeProvider } from '../../../context/ThemeContext';
import { ThemeToggle } from './ThemeToggle';

function renderToggle() {
  return render(
    <ThemeProvider>
      <LanguageProvider>
        <ThemeToggle />
      </LanguageProvider>
    </ThemeProvider>,
  );
}

describe('ThemeToggle (FR-18)', () => {
  it('default gelap; label menyebut tema tujuan', () => {
    renderToggle();
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    expect(screen.getByTestId('theme-toggle')).toHaveAccessibleName('Ganti ke tema terang');
  });

  it('klik mengganti ke terang dan menyimpan pilihan', () => {
    renderToggle();
    fireEvent.click(screen.getByTestId('theme-toggle'));
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
    expect(window.localStorage.getItem('theme')).toBe('light');
    expect(screen.getByTestId('theme-toggle')).toHaveAccessibleName('Ganti ke tema gelap');
  });

  it('mengikuti atribut yang dipasang script index.html', () => {
    document.documentElement.setAttribute('data-theme', 'light');
    renderToggle();
    expect(screen.getByTestId('theme-toggle')).toHaveAccessibleName('Ganti ke tema gelap');
  });
});
