import type { ReactNode } from 'react';
import { useLanguage } from '../../../hooks/useLanguage';
import { useLocalized } from '../../../hooks/useLocalized';
import type { BugReport, RunResult } from '../../../types/content';
import { CountUp } from '../../common/CountUp/CountUp';
import { SectionHeading } from '../../common/SectionHeading/SectionHeading';
import styles from './home.module.css';

interface CapabilitiesProps {
  numbers: Record<string, number>;
  bug: BugReport | undefined;
  runResults: RunResult[];
  /** Membuka pop-up studi kasus (bukti kartu manual testing). */
  onOpenCaseStudy: () => void;
  /** Membuka pop-up studi kasus langsung pada bagian bug report. */
  onOpenBugReports: () => void;
  /** Membuka pop-up proyek automation (bukti kartu automation). */
  onOpenAutomation: () => void;
}

function Check() {
  return (
    <span className={styles.termPass} aria-hidden="true">
      ✓{' '}
    </span>
  );
}

interface CapabilityCardProps {
  id: string;
  /** Angka kunci kartu dan satuannya, misalnya 321 "skenario dieksekusi". */
  metric: number | undefined;
  unit: string;
  title: string;
  body: string;
  proofLabel: string;
  onProof: () => void;
  children: ReactNode;
}

function CapabilityCard({
  id,
  metric,
  unit,
  title,
  body,
  proofLabel,
  onProof,
  children,
}: CapabilityCardProps) {
  return (
    <li className={styles.capability} data-testid={`capability-${id}`}>
      <div className={styles.capabilityText}>
        <p className={styles.metric}>
          <CountUp value={metric} name={`card-${id}`} /> {unit}
        </p>
        <h3>{title}</h3>
        <p className={styles.caption}>{body}</p>
      </div>
      <div className={styles.terminal}>{children}</div>
      <button
        type="button"
        className={`${styles.textLink} ${styles.textButton} ${styles.capabilityProof}`}
        onClick={onProof}
        data-testid={`capability-proof-${id}`}
      >
        {proofLabel}
        <span className="visually-hidden">: {title}</span>
        <span className={styles.linkArrow} aria-hidden="true">
          →
        </span>
      </button>
    </li>
  );
}

/**
 * Tiga kartu berisi data uji asli: angka kunci, rincian bergaya terminal (hasil SIT, satu bug
 * report, run Cypress terakhir), dan tombol yang membuka buktinya di pop-up.
 */
export function Capabilities({
  numbers,
  bug,
  runResults,
  onOpenCaseStudy,
  onOpenBugReports,
  onOpenAutomation,
}: CapabilitiesProps) {
  const { t } = useLanguage();
  const text = useLocalized(numbers);

  return (
    <section
      id="hasil"
      data-nav="hasil"
      className={`container ${styles.section} ${styles.compactHeading}`}
      aria-labelledby="hasil-title"
    >
      <SectionHeading
        id="hasil-title"
        label={t('nav.results')}
        title={t('capabilities.title')}
        accent={t('capabilities.accent')}
        description={t('capabilities.context')}
      />
      <ul className={styles.capabilities}>
        <CapabilityCard
          id="manual"
          metric={numbers.total}
          unit={t('capabilities.manual.unit')}
          title={t('capabilities.manual.title')}
          body={t('capabilities.manual.body')}
          proofLabel={t('capabilities.proof')}
          onProof={onOpenCaseStudy}
        >
          <p>
            SIT {t('terminal.userWeb')} <b>{numbers.sit}</b>
          </p>
          <p>
            CMS {t('terminal.cmsPages', numbers)} <b>{numbers.cms}</b>
          </p>
          <p className={styles.termMuted}>{t('results.split', numbers)}</p>
          <p>
            <span className={styles.termPass}>
              <span aria-hidden="true">✓ </span>
              {t('status.passed')} {numbers.passed}
            </span>{' '}
            <span className={styles.termMuted}>
              <span aria-hidden="true">✗ </span>
              {t('status.failed')} {numbers.failed}
            </span>
          </p>
        </CapabilityCard>

        <CapabilityCard
          id="bug"
          metric={numbers.bugs}
          unit={t('capabilities.bug.unit')}
          title={t('capabilities.bug.title')}
          body={t('capabilities.bug.body')}
          proofLabel={t('capabilities.proof')}
          onProof={onOpenBugReports}
        >
          <p>
            Desktop <b>{numbers.bugsDesktop}</b> <span aria-hidden="true">·</span> Mobile{' '}
            <b>{numbers.bugsMobile}</b>
          </p>
          {bug ? (
            <>
              <p>
                {bug.id}{' '}
                {bug.priority ? (
                  <span className={styles.termWarn}>{t(`priority.${bug.priority}`)}</span>
                ) : null}
              </p>
              <p>
                {t('terminal.retest')}:{' '}
                <span className={styles.termPass}>{t(`status.${bug.status}`)}</span>
              </p>
              <p>{text(bug.title)}</p>
            </>
          ) : null}
        </CapabilityCard>

        <CapabilityCard
          id="automation"
          metric={numbers.tests}
          unit={t('capabilities.automation.unit')}
          title={t('capabilities.automation.title')}
          body={t('capabilities.automation.body', numbers)}
          proofLabel={t('capabilities.proof')}
          onProof={onOpenAutomation}
        >
          {runResults.map((run) => (
            <p key={run.spec}>
              {run.passed === run.total ? <Check /> : null}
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
        </CapabilityCard>
      </ul>
    </section>
  );
}
