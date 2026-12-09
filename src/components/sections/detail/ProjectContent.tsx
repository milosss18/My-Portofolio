import { useLanguage } from '../../../hooks/useLanguage';
import { useLocalized } from '../../../hooks/useLocalized';
import type { Project } from '../../../types/content';
import { projectNumbers } from '../../../utils/results';
import { Button } from '../../common/Button/Button';
import { EvidenceGallery } from '../../common/EvidenceGallery/EvidenceGallery';
import { FactList } from '../../common/FactList/FactList';
import { ResultsTable } from '../../common/ResultsTable/ResultsTable';
import { SectionHeading } from '../../common/SectionHeading/SectionHeading';
import { StatusBadge } from '../../common/StatusBadge/StatusBadge';
import styles from './detail.module.css';

interface ProjectContentProps {
  project: Project;
  numbers: Record<string, number>;
}

/** Isi detail proyek (FR-12): hasil run atau kontribusi, cakupan, teknik, catatan. */
export function ProjectContent({ project, numbers }: ProjectContentProps) {
  const { t } = useLanguage();
  const text = useLocalized(numbers);
  const summary = text(project.summary);

  const run = projectNumbers(project);
  const hasLeftColumn = Boolean(project.runResults || project.contributions);
  const hasRightColumn = Boolean(project.coverage || project.techniques || project.note);

  return (
    <article className={styles.detail}>
      <header className={`container ${styles.page}`}>
        <StatusBadge tone={project.kind === 'practice' ? 'warn' : 'neutral'}>
          {t(`project.kind.${project.kind}`)}
          {project.inProgress ? `, ${t('project.inProgress')}` : ''}
        </StatusBadge>
        <p className={styles.lead}>{summary}</p>
        <Button href={project.repoUrl} newTabLabel={t('link.newTab')} testId="repo-link">
          {t('project.repo')}
        </Button>
        <FactList
          facts={project.facts.map((fact) => ({
            label: text(fact.label),
            value: text(fact.value),
          }))}
        />
      </header>

      {hasLeftColumn || hasRightColumn ? (
        <section className={`container ${styles.block} ${styles.columns}`}>
          {hasLeftColumn ? (
            <div className={styles.stack}>
              {project.runResults ? (
                <>
                  <SectionHeading
                    title={t('project.run.title')}
                    description={t('project.run.summary', {
                      passed: run.testsPassed ?? 0,
                      tests: run.tests ?? 0,
                    })}
                  />
                  <ResultsTable
                    caption={t('project.run.title')}
                    columns={[
                      { label: t('table.spec'), mono: true },
                      { label: t('table.tests'), numeric: true },
                      { label: t('table.passedTests'), numeric: true, pass: true },
                      { label: t('table.note') },
                    ]}
                    rows={project.runResults.map((result) => [
                      result.spec,
                      result.total,
                      result.passed,
                      result.note ? text(result.note) : '—',
                    ])}
                    testId="run-table"
                  />
                </>
              ) : null}
              {project.contributions ? (
                <>
                  <h2>{t('project.contributions')}</h2>
                  <ul className={styles.list}>
                    {project.contributions.map((item) => (
                      <li key={item.id}>{text(item)}</li>
                    ))}
                  </ul>
                </>
              ) : null}
            </div>
          ) : null}

          {hasRightColumn ? (
            <div className={styles.stack}>
              {project.coverage ? (
                <>
                  <h2>{t('project.coverage')}</h2>
                  <dl className={styles.coverage}>
                    {project.coverage.map((item) => (
                      <div key={item.name}>
                        <dt>
                          {item.name}
                          {item.inProgress ? (
                            <span className={styles.wip}>{t('project.coverage.inProgress')}</span>
                          ) : null}
                        </dt>
                        <dd>{text(item.detail)}</dd>
                      </div>
                    ))}
                  </dl>
                </>
              ) : null}
              {project.techniques ? (
                <>
                  <h3 className={styles.subheading}>{t('project.techniques')}</h3>
                  <ul className={styles.list}>
                    {project.techniques.map((item) => (
                      <li key={item.id}>{text(item)}</li>
                    ))}
                  </ul>
                </>
              ) : null}
              {project.note ? (
                <>
                  <h2>{t('project.note')}</h2>
                  <p className={styles.text} data-testid="project-note">
                    {text(project.note)}
                  </p>
                </>
              ) : null}
            </div>
          ) : null}
        </section>
      ) : null}

      {project.evidence.length > 0 ? (
        <section className={`container ${styles.block}`} aria-labelledby="bukti-title">
          <SectionHeading
            id="bukti-title"
            title={t('evidence.projectTitle')}
            description={t('evidence.projectBody')}
          />
          <EvidenceGallery
            items={project.evidence.map((item) => ({
              src: item.src,
              alt: text(item.alt),
              caption: text(item.caption),
            }))}
            enlargeLabel={t('evidence.enlarge')}
            closeLabel={t('evidence.close')}
          />
        </section>
      ) : null}
    </article>
  );
}
