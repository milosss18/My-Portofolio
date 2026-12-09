import { useLanguage } from '../../../hooks/useLanguage';
import { useLocalized } from '../../../hooks/useLocalized';
import type { Experience } from '../../../types/content';
import { SectionHeading } from '../../common/SectionHeading/SectionHeading';
import styles from './home.module.css';

interface ExperienceSectionProps {
  items: Experience[];
  numbers: Record<string, number>;
}

/** Timeline pengalaman dengan kolom tahun (FR-13). */
export function ExperienceSection({ items, numbers }: ExperienceSectionProps) {
  const { t } = useLanguage();
  const text = useLocalized(numbers);

  return (
    <section
      id="pengalaman"
      data-nav="pengalaman"
      className={`container ${styles.section} ${styles.compactHeading}`}
      aria-labelledby="pengalaman-title"
    >
      <SectionHeading label={t('nav.experience')} id="pengalaman-title" />
      <ol className={styles.timeline}>
        {items.map((item) => (
          <li
            key={item.id}
            className={`${styles.timelineItem} ${item.kind === 'education' ? styles.timelineMinor : ''}`}
            data-testid={`experience-${item.id}`}
          >
            <p className={styles.years}>{item.years}</p>
            <div className={styles.timelineBody}>
              <h3 className={styles.timelineTitle}>
                {text(item.role)}{' '}
                <em className="title-accent">
                  {t('experience.at')} {item.organization}
                </em>
              </h3>
              <p className={styles.caption}>{text(item.period)}</p>
              {item.summary ? <p className={styles.body}>{text(item.summary)}</p> : null}
              {item.highlights.length > 0 ? (
                <ul className={styles.bullets}>
                  {item.highlights.map((highlight) => (
                    <li key={highlight.id}>{text(highlight)}</li>
                  ))}
                </ul>
              ) : null}
              {item.skills.length > 0 ? (
                <p className={styles.caption}>{item.skills.join(', ')}</p>
              ) : null}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
