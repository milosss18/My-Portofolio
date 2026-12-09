import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CvDownloadButton } from './CvDownloadButton';

describe('CvDownloadButton (FR-06)', () => {
  it('tidak dirender saat path PDF null', () => {
    const { container } = render(
      <CvDownloadButton href={null} label="Download CV (PDF, Bahasa Indonesia)" />,
    );
    expect(container).toBeEmptyDOMElement();
  });

  it('menjadi link unduhan ke PDF dengan label yang menyebut format', () => {
    render(
      <CvDownloadButton
        href="/resume/CV-Farhan-Ikmal-EN.pdf"
        label="Download CV"
        hint="(PDF, English)"
      />,
    );
    const link = screen.getByRole('link', { name: 'Download CV (PDF, English)' });
    expect(link).toHaveAttribute('href', '/resume/CV-Farhan-Ikmal-EN.pdf');
    expect(link).toHaveAttribute('download');
    expect(link).toHaveAttribute('data-testid', 'cv-download');
  });
});
