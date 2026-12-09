import { useRef, useState } from 'react';
import { playDialogExit } from '../../../utils/dialogMotion';
import styles from './EvidenceGallery.module.css';

interface EvidenceItem {
  src: string;
  alt: string;
  caption: string;
}

interface EvidenceGalleryProps {
  items: EvidenceItem[];
  enlargeLabel: string;
  closeLabel: string;
}

/**
 * Galeri screenshot yang sudah disamarkan (FR-10). Tidak dirender bila belum ada gambar.
 * Klik gambar membuka versi besar di <dialog>; Esc atau tombol X menutupnya.
 */
export function EvidenceGallery({ items, enlargeLabel, closeLabel }: EvidenceGalleryProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<EvidenceItem | null>(null);
  const closing = useRef(false);

  if (items.length === 0) return null;

  function open(item: EvidenceItem) {
    setActive(item);
    dialogRef.current?.showModal();
    // Fokus awal di dialognya sendiri, supaya tombol X tidak langsung bergaris fokus.
    dialogRef.current?.focus();
  }

  // Menutup dengan animasi kebalikan dari saat membuka, baru dialognya benar-benar ditutup.
  function close() {
    const dialog = dialogRef.current;
    if (!dialog?.open || closing.current) return;
    const exit = playDialogExit(dialog);
    if (!exit) {
      dialog.close();
      return;
    }
    closing.current = true;
    void exit.finished.then(() => {
      dialog.close();
      exit.cancel();
      closing.current = false;
    });
  }

  return (
    <>
      <ul className={styles.gallery} data-testid="evidence-gallery">
        {items.map((item) => (
          <li key={item.src}>
            <figure className={styles.figure}>
              <button type="button" className={styles.thumb} onClick={() => open(item)}>
                <img src={item.src} alt={item.alt} loading="lazy" />
                <span className="visually-hidden">{enlargeLabel}</span>
              </button>
              <figcaption>{item.caption}</figcaption>
            </figure>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        className={styles.dialog}
        tabIndex={-1}
        onClose={() => setActive(null)}
        onCancel={(event) => {
          // Esc: tutup dengan animasi yang sama seperti tombol X.
          event.preventDefault();
          close();
        }}
      >
        <div className={styles.close}>
          <button type="button" onClick={close} aria-label={closeLabel} title={closeLabel}>
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
              <path
                d="M6 6l12 12M18 6L6 18"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
        {active ? (
          <figure className={styles.figure}>
            <img src={active.src} alt={active.alt} />
            <figcaption>{active.caption}</figcaption>
          </figure>
        ) : null}
      </dialog>
    </>
  );
}
