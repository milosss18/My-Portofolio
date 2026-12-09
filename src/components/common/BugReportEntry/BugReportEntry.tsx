import type { ReactNode } from 'react';
import type { BadgeTone } from '../../../utils/results';
import { StatusBadge } from '../StatusBadge/StatusBadge';
import styles from './BugReportEntry.module.css';

interface BugReportEntryProps {
  id: string;
  status: { label: string; tone: BadgeTone };
  priority?: { label: string; tone: BadgeTone };
  area?: string;
  title: string;
  impact: string;
  stepsLabel: string;
  steps?: string[];
  /** Judul kecil dan isi bagian bukti screenshot; tanpa children bagian ini tidak dirender. */
  evidenceLabel?: string;
  children?: ReactNode;
}

/** Satu entri bug report, tampil seperti entri dokumen QA (FR-08). */
export function BugReportEntry({
  id,
  status,
  priority,
  area,
  title,
  impact,
  stepsLabel,
  steps,
  evidenceLabel,
  children,
}: BugReportEntryProps) {
  return (
    <article className={styles.entry} data-testid="bug-report">
      <header className={styles.header}>
        <span className={styles.id}>{id}</span>
        <StatusBadge tone={status.tone}>{status.label}</StatusBadge>
        {priority ? <StatusBadge tone={priority.tone}>{priority.label}</StatusBadge> : null}
        {area ? <span className={styles.area}>{area}</span> : null}
      </header>
      <div className={styles.body}>
        <h4 className={styles.title}>{title}</h4>
        <p className={styles.impact}>{impact}</p>
        {steps && steps.length > 0 ? (
          <>
            <p className={styles.stepsLabel}>{stepsLabel}</p>
            <ol className={styles.steps}>
              {steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </>
        ) : null}
        {children ? (
          <div className={styles.evidence} data-testid="bug-evidence">
            {evidenceLabel ? <p className={styles.stepsLabel}>{evidenceLabel}</p> : null}
            {children}
          </div>
        ) : null}
      </div>
    </article>
  );
}
