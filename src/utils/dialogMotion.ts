const EXIT_MS = 220;
const EXIT_FRAMES: Keyframe[] = [
  { opacity: 1, transform: 'none' },
  { opacity: 0, transform: 'translateY(12px) scale(0.96)' },
];

export interface DialogExit {
  /** Selesai saat animasi menutup rampung (atau dibatalkan). */
  finished: Promise<void>;
  /** Melepas animasi dari dialog; dipanggil setelah dialog benar-benar ditutup. */
  cancel: () => void;
}

/**
 * Animasi menutup pop-up: kebalikan dari animasi membukanya (mengecil sedikit sambil memudar,
 * latar gelap ikut memudar). Mengembalikan null bila browser tidak mendukung atau pengguna
 * meminta gerakan dikurangi; pemanggil lalu menutup dialog seketika.
 */
export function playDialogExit(dialog: HTMLDialogElement): DialogExit | null {
  if (typeof dialog.animate !== 'function') return null;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return null;

  const options = { duration: EXIT_MS, easing: 'ease', fill: 'forwards' } as const;
  const animations: Animation[] = [dialog.animate(EXIT_FRAMES, options)];
  try {
    animations.push(
      dialog.animate([{ opacity: 1 }, { opacity: 0 }], { ...options, pseudoElement: '::backdrop' }),
    );
  } catch {
    // Browser yang tidak bisa menganimasikan ::backdrop: latar gelap hilang seketika.
  }

  return {
    finished: Promise.all(animations.map((animation) => animation.finished)).then(
      () => undefined,
      () => undefined,
    ),
    cancel: () => animations.forEach((animation) => animation.cancel()),
  };
}
