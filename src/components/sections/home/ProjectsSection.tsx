import { useLanguage } from '../../../hooks/useLanguage';
import { useLocalized } from '../../../hooks/useLocalized';
import type { Project } from '../../../types/content';
import { ExternalLink } from '../../common/ExternalLink/ExternalLink';
import { SectionHeading } from '../../common/SectionHeading/SectionHeading';
import { StatusBadge } from '../../common/StatusBadge/StatusBadge';
import styles from './home.module.css';

interface ProjectsSectionProps {
  projects: Project[];
  numbers: Record<string, number>;
  /** Membuka pop-up detail proyek. */
  onOpen: (slug: string) => void;
}

/** Daftar proyek: label, ringkasan, teknologi, link ke detail dan ke repo (FR-11). */
export function ProjectsSection({ projects, numbers, onOpen }: ProjectsSectionProps) {
  const { t } = useLanguage();
  const text = useLocalized(numbers);

  return (
    <section
      id="proyek"
      data-nav="proyek"
      className={`container ${styles.section} ${styles.compactHeading}`}
      aria-labelledby="proyek-title"
    >
      <SectionHeading label={t('nav.projects')} id="proyek-title" />
      <ul className={styles.projects}>
        {projects.map((project) => {
          const title = text(project.title);
          const hasVisual = Boolean(project.cover ?? project.runResults);
          return (
            <li
              key={project.slug}
              className={`${styles.project} ${hasVisual ? styles.projectWithCover : ''}`}
              data-testid={`project-${project.slug}`}
            >
              <div className={styles.projectBody}>
                <div className={styles.projectTop}>
                  <StatusBadge tone={project.kind === 'practice' ? 'warn' : 'neutral'}>
                    {t(`project.kind.${project.kind}`)}
                    {project.inProgress ? `, ${t('project.inProgress')}` : ''}
                  </StatusBadge>
                </div>
                <h3 className={styles.projectTitle}>{title}</h3>
                <p className={styles.body}>{text(project.summary)}</p>
                <p className={styles.caption}>{project.tech.join(', ')}</p>
                <p className={styles.projectLinks}>
                  <button
                    type="button"
                    className={`${styles.textLink} ${styles.textButton}`}
                    onClick={() => onOpen(project.slug)}
                    data-testid="project-detail-link"
                  >
                    {t('project.detail')}
                    <span className="visually-hidden">: {title}</span>
                    <span className={styles.linkArrow} aria-hidden="true">
                      →
                    </span>
                  </button>
                  <ExternalLink
                    href={project.repoUrl}
                    newTabLabel={`${title} ${t('link.newTab')}`}
                    className={styles.textLink}
                  >
                    {t('project.repoShort')}
                  </ExternalLink>
                </p>
              </div>
              {project.cover ? (
                <img
                  className={styles.projectCover}
                  src={project.cover.src}
                  alt={text(project.cover.alt)}
                  loading="lazy"
                />
              ) : project.runResults ? (
                // Proyek tanpa screenshot: hasil run terakhir tampil sebagai panel terminal.
                <div
                  className={`${styles.terminal} ${styles.projectRun}`}
                  data-testid="project-run"
                >
                  {project.runResults.map((run) => (
                    <p key={run.spec}>
                      {run.passed === run.total ? (
                        <span className={styles.termPass} aria-hidden="true">
                          ✓{' '}
                        </span>
                      ) : null}
                      {run.spec}{' '}
                      <b>
                        {run.passed}/{run.total}
                      </b>
                      {run.retries ? (
                        <span className={styles.termMuted}>
                          {' '}
                          {t('terminal.retry', { count: run.retries })}
                        </span>
                      ) : null}
                    </p>
                  ))}
                </div>
              ) : null}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
