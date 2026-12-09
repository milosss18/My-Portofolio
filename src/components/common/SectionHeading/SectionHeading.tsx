import styles from './SectionHeading.module.css';

interface SectionHeadingProps {
  id?: string;
  /** Label pil kecil di atas judul, misalnya "Hasil kerja". Tanpa `title`, label ini menjadi judul section. */
  label?: string;
  title?: string;
  /** Bagian kedua judul dua gaya (italic tipis), misalnya "beserta buktinya." */
  accent?: string;
  description?: string;
}

export function SectionHeading({ id, label, title, accent, description }: SectionHeadingProps) {
  return (
    <div className={styles.heading}>
      {title ? (
        <>
          {label ? <p className={styles.label}>{label}</p> : null}
          <h2 id={id}>
            {title}
            {accent ? (
              <>
                , <em className="title-accent">{accent}</em>
              </>
            ) : null}
          </h2>
        </>
      ) : (
        <h2 id={id} className={`${styles.label} ${styles.labelOnly}`}>
          {label}
        </h2>
      )}
      {description ? <p className={styles.description}>{description}</p> : null}
    </div>
  );
}
