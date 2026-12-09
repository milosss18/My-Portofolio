import { Button, type ButtonVariant } from '../Button/Button';

interface CvDownloadButtonProps {
  /** Path PDF untuk bahasa aktif; null = PDF belum tersedia, tombol tidak dirender (FR-06). */
  href: string | null;
  /** Teks yang terlihat, misalnya "Download CV". */
  label: string;
  /** Format dan bahasa file untuk pembaca layar, misalnya "(PDF, English)". */
  hint?: string;
  variant?: ButtonVariant;
  fullWidthOnMobile?: boolean;
}

export function CvDownloadButton({
  href,
  label,
  hint,
  variant = 'primary',
  fullWidthOnMobile,
}: CvDownloadButtonProps) {
  if (!href) return null;
  return (
    <Button
      href={href}
      download
      variant={variant}
      fullWidthOnMobile={fullWidthOnMobile}
      testId="cv-download"
    >
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
        <path
          d="M12 4v11m0 0l-4-4m4 4l4-4M5 19h14"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {label}
      {hint ? <span className="visually-hidden"> {hint}</span> : null}
    </Button>
  );
}
