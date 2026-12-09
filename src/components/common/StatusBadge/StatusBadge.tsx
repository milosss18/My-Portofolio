import type { ReactNode } from 'react';
import type { BadgeTone } from '../../../utils/results';
import styles from './StatusBadge.module.css';

interface StatusBadgeProps {
  /** Warna hanya untuk arti status uji dan selalu disertai teks (Phase 3). */
  tone: BadgeTone;
  children: ReactNode;
}

export function StatusBadge({ tone, children }: StatusBadgeProps) {
  return <span className={`${styles.badge} ${styles[tone]}`}>{children}</span>;
}
