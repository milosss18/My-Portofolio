import { flushSync } from 'react-dom';

/**
 * Menjalankan perubahan tampilan besar (ganti bahasa, ganti tema) dengan pudar silang
 * (View Transitions), supaya tidak terasa menyentak. Browser tanpa fitur ini, atau pengguna
 * yang meminta gerakan dikurangi, langsung berganti seperti biasa.
 */
export function softTransition(update: () => void): void {
  const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  if (typeof document.startViewTransition !== 'function' || reduceMotion) {
    update();
    return;
  }
  const root = document.documentElement;
  root.classList.add('soft-switch');
  const transition = document.startViewTransition(() => {
    flushSync(update);
  });
  void transition.finished.finally(() => {
    root.classList.remove('soft-switch');
  });
}
