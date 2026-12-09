import { Fragment } from 'react';
import { useLanguage } from '../../../hooks/useLanguage';
import { useLocalized } from '../../../hooks/useLocalized';
import type { Profile } from '../../../types/content';
import { SectionHeading } from '../../common/SectionHeading/SectionHeading';
import styles from './home.module.css';

interface AboutSectionProps {
  about: Profile['about'];
  numbers: Record<string, number>;
}

/** Mengubah teks dengan penanda **tebal** menjadi potongan teks biasa dan <strong>. */
function withEmphasis(text: string) {
  return text
    .split(/\*\*(.+?)\*\*/g)
    .map((part, index) =>
      index % 2 === 1 ? (
        <strong key={index}>{part}</strong>
      ) : (
        <Fragment key={index}>{part}</Fragment>
      ),
    );
}

/** Section "Tentang saya": judul di kiri; paragraf dan baris fakta di kanan. */
export function AboutSection({ about, numbers }: AboutSectionProps) {
  const { t } = useLanguage();
  const text = useLocalized(numbers);

  return (
    <section
      id="tentang"
      data-nav="tentang"
      className={`container ${styles.section} ${styles.split} ${styles.lightHeading}`}
      aria-labelledby="tentang-title"
    >
      <div>
        <SectionHeading
          id="tentang-title"
          label={t('nav.about')}
          title={text(about.headline.strong)}
          accent={text(about.headline.light)}
        />
      </div>
      <div className={styles.about}>
        {about.paragraphs.map((paragraph) => (
          <p key={paragraph.id} className={styles.aboutText}>
            {withEmphasis(text(paragraph))}
          </p>
        ))}
        <dl className={styles.aboutFacts}>
          {about.facts.map((fact) => (
            <div key={fact.label.id}>
              <dt>{text(fact.label)}</dt>
              <dd>{text(fact.value)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
