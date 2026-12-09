import { CountUp } from '../../common/CountUp/CountUp';
import { useLanguage } from '../../../hooks/useLanguage';
import { useLocalized } from '../../../hooks/useLocalized';
import type { BugReport, CaseStudy, ResultRow } from '../../../types/content';
import { priorityTone, rowTotal, statusTone, sumRows } from '../../../utils/results';
import { BugReportEntry } from '../../common/BugReportEntry/BugReportEntry';
import { EvidenceGallery } from '../../common/EvidenceGallery/EvidenceGallery';
import { FactList } from '../../common/FactList/FactList';
import { ScenarioGrid } from '../../common/ScenarioGrid/ScenarioGrid';
import { ResultsTable, type TableColumn } from '../../common/ResultsTable/ResultsTable';
import { SectionHeading } from '../../common/SectionHeading/SectionHeading';
import { StatusBadge } from '../../common/StatusBadge/StatusBadge';
import { TestCaseEntry } from '../../common/TestCaseEntry/TestCaseEntry';
import styles from './detail.module.css';

interface CaseStudyContentProps {
  caseStudy: CaseStudy;
  /** Angka dari data untuk mengisi penanda {nama} di teks. */
  numbers: Record<string, number>;
  /**
   * Bagian yang ditampilkan di pop-up: 'manual' = pengujian manual (ringkasan, test case,
   * tabel hasil, konteks) tanpa bug report; 'bugs' = hanya bug report.
   */
  view: 'manual' | 'bugs';
}

/** Isi studi kasus (FR-07): konteks, cakupan, metodologi, tabel hasil, bug report, test case. */
export function CaseStudyContent({ caseStudy, numbers, view }: CaseStudyContentProps) {
  const { t } = useLanguage();
  const text = useLocalized(numbers);
  const summary = text(caseStudy.summary);
  const showManual = view === 'manual';
  const showBugs = view === 'bugs';

  const sit = sumRows(caseStudy.sitResults);
  const cms = sumRows(caseStudy.cmsResults);

  const resultColumns = (first: string): TableColumn[] => [
    { label: first },
    { label: t('table.positive'), numeric: true },
    { label: t('table.negative'), numeric: true },
    { label: t('table.total'), numeric: true },
    { label: t('table.passed'), numeric: true, pass: true },
    { label: t('table.failed'), numeric: true },
  ];
  const resultRows = (rows: ResultRow[]) =>
    rows.map((row) => [
      text(row.label),
      row.positive,
      row.negative,
      rowTotal(row),
      row.passed,
      row.failed,
    ]);

  const renderBugs = (platform: BugReport['platform']) =>
    caseStudy.bugReports
      .filter((bug) => bug.platform === platform)
      .map((bug) => (
        <BugReportEntry
          key={bug.id}
          id={bug.id}
          status={{ label: t(`status.${bug.status}`), tone: statusTone(bug.status) }}
          priority={
            bug.priority
              ? { label: t(`priority.${bug.priority}`), tone: priorityTone(bug.priority) }
              : undefined
          }
          area={bug.area ? text(bug.area) : undefined}
          title={text(bug.title)}
          impact={text(bug.impact)}
          stepsLabel={t('bug.steps')}
          steps={bug.steps?.map(text)}
          evidenceLabel={t('bug.evidence')}
        >
          {bug.evidence && bug.evidence.length > 0 ? (
            <EvidenceGallery
              items={bug.evidence.map((item) => ({
                src: item.src,
                alt: text(item.alt),
                caption: text(item.caption),
              }))}
              enlargeLabel={t('evidence.enlarge')}
              closeLabel={t('evidence.close')}
            />
          ) : null}
        </BugReportEntry>
      ));

  return (
    <article className={styles.detail}>
      <header className={`container ${styles.page}`}>
        <p className={styles.lead}>{summary}</p>
        <FactList
          facts={caseStudy.facts.map((fact) => ({
            label: text(fact.label),
            value: text(fact.value),
          }))}
        />
      </header>

      {showManual ? (
        <>
          <section className={`container ${styles.block}`} aria-label={t('results.label')}>
            <div className={styles.summary} data-testid="results-summary">
              <p className={styles.note}>{t('results.label')}</p>
              <h2 className={styles.summaryTitle}>{t('results.headline', numbers)}</h2>
              <div className={styles.grids}>
                <div>
                  <p className={styles.gridLabel}>
                    <CountUp value={sit.total} name="popup-sit" /> {t('results.sit')}
                  </p>
                  <ScenarioGrid positive={sit.positive} negative={sit.negative} />
                  <p className={styles.note}>{t('results.split', { ...sit })}</p>
                </div>
                <div>
                  <p className={styles.gridLabel}>
                    <CountUp value={cms.total} name="popup-cms" /> {t('results.cms', numbers)}
                  </p>
                  <ScenarioGrid positive={cms.positive} negative={cms.negative} />
                  <p className={styles.note}>{t('results.split', { ...cms })}</p>
                </div>
              </div>
              <p className={styles.note}>{t('results.legend')}</p>
              <p className={styles.summaryBugs}>{t('results.finalStatus', numbers)}</p>
            </div>
          </section>

          <section className={`container ${styles.block}`} aria-labelledby="test-case-title">
            <SectionHeading
              id="test-case-title"
              title={t('caseStudy.testCases.title')}
              description={text(caseStudy.testCaseIntro)}
            />
            <div className={styles.entries}>
              {caseStudy.testCases.map((testCase) => (
                <TestCaseEntry
                  key={testCase.id}
                  id={testCase.id}
                  status={{
                    label: t(`status.${testCase.status}`),
                    tone: statusTone(testCase.status),
                  }}
                  type={text(testCase.type)}
                  labels={{
                    goal: t('testCase.goal'),
                    data: t('testCase.data'),
                    steps: t('testCase.steps'),
                    expected: t('testCase.expected'),
                    evidence: t('bug.evidence'),
                  }}
                  goal={text(testCase.goal)}
                  testData={testCase.testData}
                  steps={testCase.steps.map(text)}
                  expected={text(testCase.expected)}
                >
                  {testCase.evidence && testCase.evidence.length > 0 ? (
                    <EvidenceGallery
                      items={testCase.evidence.map((item) => ({
                        src: item.src,
                        alt: text(item.alt),
                        caption: text(item.caption),
                      }))}
                      enlargeLabel={t('evidence.enlarge')}
                      closeLabel={t('evidence.close')}
                    />
                  ) : null}
                </TestCaseEntry>
              ))}
            </div>
          </section>

          <section className={`container ${styles.block} ${styles.columns}`}>
            <div className={styles.stack}>
              <SectionHeading
                title={t('caseStudy.sit.title')}
                description={t('caseStudy.sit.summary', {
                  count: sit.total,
                  groups: caseStudy.sitResults.length,
                  failed: sit.failed,
                })}
              />
              <ResultsTable
                caption={t('caseStudy.sit.title')}
                columns={resultColumns(t('table.feature'))}
                rows={resultRows(caseStudy.sitResults)}
                totals={[
                  t('table.total'),
                  sit.positive,
                  sit.negative,
                  sit.total,
                  sit.passed,
                  sit.failed,
                ]}
                testId="sit-table"
              />
              <p className={styles.note}>{text(caseStudy.sitNote)}</p>
            </div>
            <div className={styles.stack}>
              <SectionHeading
                title={t('caseStudy.cms.title')}
                description={t('caseStudy.cms.summary', {
                  count: cms.total,
                  groups: caseStudy.cmsResults.length,
                  failed: cms.failed,
                })}
              />
              <ResultsTable
                caption={t('caseStudy.cms.title')}
                columns={resultColumns(t('table.cmsPage'))}
                rows={resultRows(caseStudy.cmsResults)}
                totals={[
                  t('table.total'),
                  cms.positive,
                  cms.negative,
                  cms.total,
                  cms.passed,
                  cms.failed,
                ]}
                testId="cms-table"
              />
            </div>
          </section>
        </>
      ) : null}

      {showBugs ? (
        <section className={`container ${styles.block}`} aria-labelledby="bug-title">
          <SectionHeading
            id="bug-title"
            title={t('caseStudy.bugs.title')}
            description={text(caseStudy.bugIntro)}
          />
          <div className={styles.areas}>
            <span className={styles.note}>{t('caseStudy.areas')}:</span>
            <ul className={styles.badges}>
              {caseStudy.testedAreas.map((area) => (
                <li key={area.id}>
                  <StatusBadge tone="neutral">{text(area)}</StatusBadge>
                </li>
              ))}
            </ul>
          </div>
          <h3 className={styles.groupHeading}>{t('caseStudy.bugs.desktop')}</h3>
          <div className={styles.entries}>{renderBugs('desktop')}</div>
          <h3 className={styles.groupHeading}>{t('caseStudy.bugs.mobile')}</h3>
          <div className={styles.entries}>{renderBugs('mobile')}</div>
        </section>
      ) : null}

      {showManual ? (
        <>
          <section className={`container ${styles.block} ${styles.columns}`}>
            <div className={styles.stack}>
              <h2>{t('caseStudy.context')}</h2>
              {caseStudy.context.map((paragraph) => (
                <p key={paragraph.id} className={styles.text}>
                  {text(paragraph)}
                </p>
              ))}
            </div>
            <div className={styles.stack}>
              <h2>{t('caseStudy.scope')}</h2>
              <h3 className={styles.subheading}>{t('caseStudy.inScope')}</h3>
              <ul className={styles.list}>
                {caseStudy.inScope.map((item) => (
                  <li key={item.id}>{text(item)}</li>
                ))}
              </ul>
              <h3 className={styles.subheading}>{t('caseStudy.outOfScope')}</h3>
              <ul className={styles.list}>
                {caseStudy.outOfScope.map((item) => (
                  <li key={item.id}>{text(item)}</li>
                ))}
              </ul>
            </div>
          </section>

          <section className={`container ${styles.block}`} aria-labelledby="metode-title">
            <div className={styles.panel} data-testid="method-note">
              <h2 id="metode-title" className={styles.panelTitle}>
                {t('caseStudy.method')}
              </h2>
              <ul className={styles.list}>
                {caseStudy.methodNotes.map((note) => (
                  <li key={note.id}>{text(note)}</li>
                ))}
              </ul>
            </div>
          </section>
        </>
      ) : null}

      {caseStudy.evidence.length > 0 ? (
        <section className={`container ${styles.block}`} aria-labelledby="bukti-title">
          <SectionHeading
            id="bukti-title"
            title={t('evidence.title')}
            description={t('evidence.body')}
          />
          <EvidenceGallery
            items={caseStudy.evidence.map((item) => ({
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
