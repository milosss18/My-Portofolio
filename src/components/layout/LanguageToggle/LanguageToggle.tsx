import { useLanguage } from '../../../hooks/useLanguage';
import styles from './LanguageToggle.module.css';

interface LanguageToggleProps {
  className?: string;
}

/**
 * Satu tombol berbingkai yang menampilkan bahasa aktif (ID atau EN).
 * Diklik, bahasa berganti ke yang satunya dan teks tombol ikut berubah (FR-17).
 */
export function LanguageToggle({ className }: LanguageToggleProps) {
  const { lang, setLang, t } = useLanguage();
  const next = lang === 'id' ? 'en' : 'id';

  return (
    <button
      type="button"
      className={[styles.toggle, className].filter(Boolean).join(' ')}
      aria-label={lang === 'id' ? t('lang.toEn') : t('lang.toId')}
      onClick={() => setLang(next)}
      data-testid="lang-toggle"
      data-lang={lang}
    >
      {/* key membuat teks baru meluncur masuk setiap kali bahasa diganti */}
      <span key={lang} className={styles.code} aria-hidden="true">
        {lang.toUpperCase()}
      </span>
    </button>
  );
}
