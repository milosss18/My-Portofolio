import { useLocation } from 'react-router-dom';
import { Button } from '../../components/common/Button/Button';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { useLanguage } from '../../hooks/useLanguage';
import styles from '../../components/sections/detail/detail.module.css';
import notFoundStyles from './NotFoundPage.module.css';

/** Alamat tidak dikenal atau slug yang tidak ada di data (FR-19, AC-18). */
export function NotFoundPage() {
  const { t } = useLanguage();
  const { pathname } = useLocation();
  useDocumentMeta(t('meta.notFound.title'), t('notFound.body'));

  return (
    <article className={`container ${styles.page}`} data-testid="not-found">
      <h1 tabIndex={-1} className={styles.title}>
        {t('notFound.title')}
      </h1>
      <p className={styles.lead}>{t('notFound.body')}</p>

      <dl className={notFoundStyles.result}>
        <div className={notFoundStyles.row}>
          <dt>{t('notFound.expectedLabel')}</dt>
          <dd>{t('notFound.expected', { path: pathname })}</dd>
        </div>
        <div className={notFoundStyles.row}>
          <dt>{t('notFound.actualLabel')}</dt>
          <dd className={notFoundStyles.actual}>{t('notFound.actual')}</dd>
        </div>
      </dl>

      <div className={notFoundStyles.actions}>
        <Button to="/" testId="back-home">
          {t('notFound.backHome')}
        </Button>
      </div>
    </article>
  );
}
