import {
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
  type SyntheticEvent,
} from 'react';
import { playDialogExit } from '../../../utils/dialogMotion';
import styles from './Modal.module.css';

// Cara interaksi terakhir pengguna: keyboard atau pointer (mouse, sentuhan).
let lastInput: 'keyboard' | 'pointer' = 'pointer';
if (typeof document !== 'undefined') {
  document.addEventListener('keydown', () => (lastInput = 'keyboard'), true);
  document.addEventListener('pointerdown', () => (lastInput = 'pointer'), true);
}

interface ModalProps {
  open: boolean;
  onClose: () => void;
  /** Judul di header pop-up, rata kiri di samping tombol tutup. */
  title: ReactNode;
  /** id untuk elemen judul; menjadi nama dialog untuk pembaca layar. */
  labelledBy: string;
  closeLabel: string;
  children: ReactNode;
  testId?: string;
}

/**
 * Pop-up di atas halaman, memakai <dialog> bawaan browser: fokus terkurung di dalamnya,
 * Esc menutup, dan fokus kembali ke tombol pembuka setelah ditutup.
 * Bisa juga ditutup lewat tombol Tutup atau klik area gelap di luar pop-up.
 */
export function Modal({
  open,
  onClose,
  title,
  labelledBy,
  closeLabel,
  children,
  testId,
}: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  // Tombol pembuka pop-up, dan apakah ia dibuka lewat keyboard.
  const ignoreNextClose = useRef(false);
  const openerRef = useRef<{ element: HTMLElement; viaKeyboard: boolean } | null>(null);

  // Isi tetap dirender selama animasi menutup berjalan, walau `open` sudah false.
  const [present, setPresent] = useState(open);
  if (open && !present) setPresent(true);
  // Judul dan isi terakhir: pemilik state mengosongkannya begitu pop-up diminta tutup.
  const [kept, setKept] = useState({ title, children });
  if (open && (kept.title !== title || kept.children !== children)) setKept({ title, children });
  const shown = open ? { title, children } : kept;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      if (!dialog.open) {
        const active = document.activeElement;
        openerRef.current =
          active instanceof HTMLElement && active !== document.body
            ? { element: active, viaKeyboard: lastInput === 'keyboard' }
            : null;
        dialog.showModal();
      }
      return;
    }
    if (!present) return;

    // Menutup: mainkan animasi keluar dulu (kebalikan animasi membuka), baru tutup dialognya.
    let cancelled = false;
    const exit = dialog.open ? playDialogExit(dialog) : null;
    void (exit?.finished ?? Promise.resolve()).then(() => {
      if (cancelled) return;
      if (dialog.open) {
        // Event `close` dari penutupan ini datang belakangan; jangan sampai ia menutup
        // pop-up berikutnya yang keburu dibuka.
        ignoreNextClose.current = true;
        dialog.close();
      }
      exit?.cancel();
      // Browser mengembalikan fokus ke tombol pembuka. Untuk pengguna keyboard itu perlu;
      // untuk klik mouse, fokus dilepas supaya tidak tersisa garis fokus di tombol tadi.
      const opener = openerRef.current;
      openerRef.current = null;
      if (opener && !opener.viaKeyboard && document.activeElement === opener.element) {
        opener.element.blur();
      }
      setPresent(false);
    });
    return () => {
      cancelled = true;
      exit?.cancel();
    };
  }, [open, present]);

  // Halaman di belakang pop-up tidak ikut ter-scroll.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.classList.add('dialog-open');
    return () => root.classList.remove('dialog-open');
  }, [open]);

  // Ditutup browser (Esc): teruskan ke pemilik state. Ditutup lewat prop: sudah ditangani.
  function handleNativeClose(event: SyntheticEvent<HTMLDialogElement>) {
    // Dialog lain di dalam pop-up (gambar bukti yang diperbesar) juga mengirim `close`;
    // itu hanya menutup gambarnya, bukan pop-up ini.
    if (event.target !== event.currentTarget) return;
    if (ignoreNextClose.current) {
      ignoreNextClose.current = false;
      return;
    }
    onClose();
  }

  // Esc: jangan biarkan browser menutup seketika; lewatkan ke pemilik state supaya
  // penutupannya memakai animasi yang sama dengan tombol X.
  function handleCancel(event: SyntheticEvent<HTMLDialogElement>) {
    if (event.target !== event.currentTarget) return;
    event.preventDefault();
    onClose();
  }

  function handleBackdropClick(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === dialogRef.current) onClose();
  }

  return (
    // Klik area gelap menutup pop-up; pengguna keyboard memakai Esc atau tombol Tutup.
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby={labelledBy}
      onClose={handleNativeClose}
      onCancel={handleCancel}
      onClick={handleBackdropClick}
      data-testid={testId}
    >
      {open || present ? (
        <div className={styles.panel}>
          <div className={styles.bar}>
            <h2 id={labelledBy} className={styles.title}>
              {shown.title}
            </h2>
            <button
              type="button"
              className={styles.close}
              onClick={onClose}
              aria-label={closeLabel}
              title={closeLabel}
              data-testid="modal-close"
            >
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
          {shown.children}
        </div>
      ) : null}
    </dialog>
  );
}
