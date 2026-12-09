import { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { scrollBehavior } from '../../../utils/scroll';
import { BackToTop } from '../BackToTop/BackToTop';
import { ScrollProgress } from '../ScrollProgress/ScrollProgress';
import { SiteFooter } from '../SiteFooter/SiteFooter';
import { SiteHeader } from '../SiteHeader/SiteHeader';
import { MAIN_CONTENT_ID, SkipLink } from '../SkipLink/SkipLink';
import styles from './Layout.module.css';

/**
 * Kerangka semua route. Mengatur perilaku scroll dan fokus (Phase 4, Routing):
 * - membuka atau me-refresh halaman selalu mulai dari puncak halaman;
 * - link anchor (/#kontak) bergulir halus ke section tujuan;
 * - pindah halaman: scroll ke atas lalu fokus ke h1 halaman baru;
 * - klik nama di header saat sudah di halaman itu: bergulir halus ke puncak halaman.
 */
export function Layout() {
  const location = useLocation();
  const lastKey = useRef<string | null>(null);
  const lastPath = useRef<string | null>(null);

  useEffect(() => {
    // Muatan pertama (termasuk efek ganda StrictMode di dev) tidak memindahkan fokus.
    const isInitial = lastKey.current === null || lastKey.current === location.key;
    lastKey.current = location.key;
    const samePage = lastPath.current === location.pathname;
    lastPath.current = location.pathname;

    if (isInitial) {
      // Membuka atau me-refresh halaman selalu mulai dari puncak (beranda), walau alamatnya
      // masih membawa #section dari klik menu sebelumnya atau browser mengingat posisi scroll.
      window.history.scrollRestoration = 'manual';
      window.scrollTo(0, 0);
      if (location.hash) {
        window.history.replaceState(window.history.state, '', location.pathname + location.search);
      }
      return;
    }

    if (location.hash) {
      const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (target) {
        // Klik menu: bergulir halus ke section.
        target.scrollIntoView({ behavior: scrollBehavior() });
        return;
      }
    }
    const heading = document.querySelector<HTMLElement>(`#${MAIN_CONTENT_ID} h1`);
    if (samePage) {
      // Klik nama di header saat sudah di beranda: bergulir halus kembali ke puncak halaman.
      window.scrollTo({ top: 0, behavior: scrollBehavior() });
      heading?.focus({ preventScroll: true });
      return;
    }
    window.scrollTo(0, 0);
    heading?.focus();
  }, [location]);

  return (
    <div className={styles.shell}>
      <SkipLink />
      <SiteHeader />
      <main id={MAIN_CONTENT_ID} tabIndex={-1} className={styles.main}>
        <Outlet />
      </main>
      <SiteFooter />
      <BackToTop />
      <ScrollProgress />
    </div>
  );
}
