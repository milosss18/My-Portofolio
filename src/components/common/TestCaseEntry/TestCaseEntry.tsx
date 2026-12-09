import type { ReactNode } from 'react';
import type { BadgeTone } from '../../../utils/results';
import entryStyles from '../BugReportEntry/BugReportEntry.module.css';
import { StatusBadge } from '../StatusBadge/StatusBadge';
import styles from './TestCaseEntry.module.css';

interface TestCaseEntryProps {
  id: string;
  status: { label: string; tone: BadgeTone };
  type: string;
  labels: { goal: string; data: string; steps: string; expected: string; evidence: string };
  goal: string;
  testData?: string;
  steps: string[];
  expected: string;
  /** Galeri bukti screenshot; tanpa children bagian ini tidak dirender. */
  children?: ReactNode;
}

/** Satu entri test case: ID, tipe, tujuan, data uji, langkah, hasil yang diharapkan, status (FR-09). */
export function TestCaseEntry({
  id,
  status,
  type,
  labels,
  goal,
  testData,
  steps,
  expected,
  children,
}: TestCaseEntryProps) {
  return (
    <article className={entryStyles.entry} data-testid="test-case">
      <header className={entryStyles.header}>
        <span className={entryStyles.id}>{id}</span>
        <StatusBadge tone={status.tone}>{status.label}</StatusBadge>
        <StatusBadge tone="neutral">{type}</StatusBadge>
      </header>
      <dl className={styles.fields}>
        <div>
          <dt>{labels.goal}</dt>
          <dd className={styles.title}>{goal}</dd>
        </div>
        {testData ? (
          <div>
            <dt>{labels.data}</dt>
            <dd className={styles.data}>{testData}</dd>
          </div>
        ) : null}
        <div>
          <dt>{labels.steps}</dt>
          <dd>
            <ol className={styles.steps}>
              {steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </dd>
        </div>
        <div>
          <dt>{labels.expected}</dt>
          <dd>{expected}</dd>
        </div>
        {children ? (
          <div data-testid="test-case-evidence">
            <dt>{labels.evidence}</dt>
            <dd>{children}</dd>
          </div>
        ) : null}
      </dl>
    </article>
  );
}
