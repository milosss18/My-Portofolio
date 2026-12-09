import { useEffect, useState } from 'react';
import { scrollBehavior } from '../../../utils/scroll';
import { useLanguage } from '../../../hooks/useLanguage';
import styles from './BackToTop.module.css';

const SHOW_AFTER = 200;

/** Tombol kembali ke atas, tampil setelah scroll 200 px (FR-22). */
export function BackToTop() {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => setVisible(window.scrollY > SHOW_AFTER);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      className={styles.button}
      aria-label={t('backToTop')}
      title={t('backToTop')}
      onClick={() => window.scrollTo({ top: 0, behavior: scrollBehavior() })}
      data-testid="back-to-top"
    >
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false">
        <path
          d="M12 19V5m0 0l-6 6m6-6l6 6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
