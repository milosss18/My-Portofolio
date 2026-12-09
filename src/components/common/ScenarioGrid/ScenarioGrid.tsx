import styles from './ScenarioGrid.module.css';

interface ScenarioGridProps {
  positive: number;
  negative: number;
}

/**
 * Satu kotak per skenario uji: kotak penuh = positif, kotak garis = negatif.
 * Dekoratif (aria-hidden); angka yang sama selalu ditulis sebagai teks di sampingnya.
 */
export function ScenarioGrid({ positive, negative }: ScenarioGridProps) {
  return (
    <div className={styles.grid} aria-hidden="true" data-testid="scenario-grid">
      {Array.from({ length: positive }, (_, index) => (
        <span key={`p${index}`} className={styles.positive} />
      ))}
      {Array.from({ length: negative }, (_, index) => (
        <span key={`n${index}`} className={styles.negative} />
      ))}
    </div>
  );
}
