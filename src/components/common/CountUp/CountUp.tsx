import { useEffect, useRef } from 'react';
import styles from './CountUp.module.css';

const DURATION = 1600;

// Angka yang sudah pernah menghitung sejak halaman dimuat; baru kosong lagi saat di-refresh.
const played = new Set<string>();

interface CountUpProps {
  value: number | undefined;
  /** Nama unik angka ini; tiap nama hanya menghitung sekali per muat halaman. */
  name: string;
}

/**
 * Angka yang menghitung naik dari 0 saat pertama kali terlihat di layar: sekali saja sejak
 * halaman dibuka atau di-refresh, tidak diulang saat di-scroll lagi atau pop-up dibuka ulang.
 * Teks aslinya selalu angka akhir (untuk pembaca layar dan pencarian); hitungannya hanya
 * lapisan visual di atasnya, jadi lebar angka tidak berubah selama animasi.
 */
export function CountUp({ value, name }: CountUpProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || value === undefined || typeof IntersectionObserver !== 'function') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    if (played.has(name)) return;

    let frame = 0;
    const finish = () => {
      delete el.dataset.shown;
      delete el.dataset.counting;
    };
    el.dataset.shown = '0';
    el.dataset.counting = 'true';

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        played.add(name);
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min((now - start) / DURATION, 1);
          // Cepat di awal, melambat menjelang angka akhir.
          const eased = 1 - (1 - progress) ** 2;
          el.dataset.shown = String(Math.round(value * eased));
          if (progress < 1) frame = requestAnimationFrame(tick);
          else finish();
        };
        frame = requestAnimationFrame(tick);
      },
      // Mulai setelah angkanya utuh dan sudah agak masuk dari tepi bawah layar.
      { threshold: 1, rootMargin: '0px 0px -12% 0px' },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      finish();
    };
  }, [value, name]);

  return (
    <b ref={ref} className={styles.count}>
      {value}
    </b>
  );
}
