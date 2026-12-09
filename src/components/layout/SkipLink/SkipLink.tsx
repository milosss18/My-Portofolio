import type { MouseEvent } from 'react';
import { useLanguage } from '../../../hooks/useLanguage';
import styles from './SkipLink.module.css';

export const MAIN_CONTENT_ID = 'konten';

/** Elemen fokus pertama di setiap halaman (NFR-02, AC-19). */
export function SkipLink() {
  const { t } = useLanguage();

  // Pindahkan fokus tanpa menambah #konten ke URL, supaya routing dan tombol back tidak terganggu.
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    const main = document.getElementById(MAIN_CONTENT_ID);
    if (!main) return;
    event.preventDefault();
    main.focus();
    main.scrollIntoView();
  }

  return (
    <a
      href={`#${MAIN_CONTENT_ID}`}
      className={styles.skipLink}
      onClick={handleClick}
      data-testid="skip-link"
    >
      {t('skip.toContent')}
    </a>
  );
}
