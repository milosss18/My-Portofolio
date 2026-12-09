import styles from './FactList.module.css';

interface FactListProps {
  facts: { label: string; value: string }[];
}

/** Baris fakta ringkas di bawah judul halaman detail: 2 kolom di mobile, 4 kolom mulai 900 px. */
export function FactList({ facts }: FactListProps) {
  return (
    <dl className={styles.list}>
      {facts.map((fact) => (
        <div key={fact.label}>
          <dt>{fact.label}</dt>
          <dd>{fact.value}</dd>
        </div>
      ))}
    </dl>
  );
}
