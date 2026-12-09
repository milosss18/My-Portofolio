import { useEffect, useState } from 'react';

/** Jarak dari atas viewport tempat sebuah section dianggap "sedang dibaca". */
const ACTIVATION_LINE = 160;

function sectionAtLine(): string | null {
  let current: string | null = null;
  for (const section of document.querySelectorAll<HTMLElement>('[data-nav]')) {
    if (section.getBoundingClientRect().top <= ACTIVATION_LINE) {
      current = section.dataset.nav ?? null;
    }
  }
  return current;
}

/**
 * Link navigasi yang aktif (FR-03): di beranda mengikuti section yang sedang di-scroll
 * (elemen ber-atribut data-nav), di halaman detail mengikuti jenis halamannya.
 */
export function useActiveNav(pathname: string): string | null {
  const [scrolled, setScrolled] = useState<string | null>(null);
  const isHome = pathname === '/';

  useEffect(() => {
    if (!isHome) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(sectionAtLine());
    };
    const schedule = () => {
      if (frame === 0) frame = window.requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      if (frame !== 0) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [isHome]);

  if (isHome) return scrolled;
  return null;
}
