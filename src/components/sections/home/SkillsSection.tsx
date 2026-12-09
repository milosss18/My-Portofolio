import type { ReactNode } from 'react';
import { useLanguage } from '../../../hooks/useLanguage';
import { useLocalized } from '../../../hooks/useLocalized';
import type { SkillGroup } from '../../../types/content';
import { SectionHeading } from '../../common/SectionHeading/SectionHeading';
import styles from './home.module.css';

interface SkillsSectionProps {
  groups: SkillGroup[];
}

/** Ikon dekoratif per kelompok; kelompok tanpa ikon khusus memakai ikon pertama. */
const GROUP_ICONS: Record<string, ReactNode> = {
  testing: <path d="M9 12l2 2 4-4M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.800-7-5.500-7-10V6l7-3z" />,
  tools: (
    <path d="M14.500 6.500a3.500 3.500 0 004.600 4.600l-8.300 8.300a2 2 0 01-2.800-2.800l8.300-8.300a3.500 3.500 0 01-1.800-1.800zM17 4l3 3" />
  ),
  languages: <path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.500 6l-3 12" />,
  learning: <path d="M4 18l5-5 3 3 7-8M14 8h5v5" />,
  soft: (
    <path d="M9 11a3 3 0 100-6 3 3 0 000 6zM3.500 19a5.500 5.500 0 0111 0M16 11a2.500 2.500 0 100-5M17 14.500a4.500 4.500 0 013.500 4.500" />
  ),
};

/**
 * Keahlian dalam kartu per kelompok, tanpa skill level (FR-14). Tiap kelompok punya ikon dan
 * warna garis sendiri. Kelompok "sedang dipelajari" dibedakan lewat judulnya, bukan bentuk kartunya.
 */
export function SkillsSection({ groups }: SkillsSectionProps) {
  const { t } = useLanguage();
  const text = useLocalized();

  return (
    <section
      id="keahlian"
      data-nav="keahlian"
      className={`container ${styles.section} ${styles.compactHeading}`}
      aria-labelledby="keahlian-title"
    >
      <SectionHeading label={t('nav.skills')} id="keahlian-title" />
      <div className={styles.skillGroups}>
        {groups.map((group) => (
          <div
            key={group.id}
            className={styles.skillCard}
            data-group={group.id}
            data-testid={`skills-${group.id}`}
          >
            <div className={styles.skillHead}>
              <span className={styles.skillIcon} aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  width="20"
                  height="20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  focusable="false"
                >
                  {GROUP_ICONS[group.id] ?? GROUP_ICONS.testing}
                </svg>
              </span>
              <div>
                <h3 className={styles.groupTitle}>{text(group.title)}</h3>
                <p className={styles.skillCount}>
                  {t('skills.count', { count: group.skills.length })}
                </p>
              </div>
            </div>
            <ul className={styles.chips}>
              {group.skills.map((skill) => {
                const label = typeof skill === 'string' ? skill : text(skill);
                return (
                  <li key={label} className={styles.chip}>
                    {label}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
