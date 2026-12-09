import { useEffect, useRef } from 'react';
import styles from './ScrollProgress.module.css';

/**
 * Garis tipis di tepi atas layar yang terisi sesuai posisi scroll halaman.
 * Menggantikan scroll bar bawaan browser yang disembunyikan; murni dekoratif.
 */
export function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const update = () => {
      const root = document.documentElement;
      const max = root.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      barRef.current?.style.setProperty('--scroll-progress', progress.toFixed(4));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    // Tinggi halaman berubah saat bahasa diganti atau gambar selesai dimuat.
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      observer.disconnect();
    };
  }, []);

  return (
    <div className={styles.track} aria-hidden="true" data-testid="scroll-progress">
      <div ref={barRef} className={styles.bar} />
    </div>
  );
}
