import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { profile } from '../../../data/profile';
import { useActiveNav } from '../../../hooks/useActiveNav';
import { useLanguage } from '../../../hooks/useLanguage';
import { LanguageToggle } from '../LanguageToggle/LanguageToggle';
import { NAV_ITEMS } from '../navItems';
import { ThemeToggle } from '../ThemeToggle/ThemeToggle';
import styles from './SiteHeader.module.css';

const MENU_ID = 'menu-navigasi';
const DESKTOP_QUERY = '(min-width: 1024px)';

/**
 * Header global satu baris yang menempel di atas (FR-01): nama (link ke beranda), toggle tema,
 * dan navigasi.
 * - 1024 px ke atas: 6 link navigasi di tengah bar, toggle bahasa dan tema di kanan;
 * - di bawah itu: tombol menu membuka menu satu layar penuh berisi 6 link bernomor,
 *   toggle bahasa, dan tombol "Hubungi saya".
 */
export function SiteHeader() {
  const { t } = useLanguage();
  const { pathname, hash } = useLocation();
  const activeId = useActiveNav(pathname);
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  // Pindah halaman atau section menutup menu.
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname, hash]);

  // Selama menu terbuka: halaman di belakangnya tidak ter-scroll, Esc menutup,
  // dan melebarkan layar ke ukuran desktop menutupnya juga.
  useEffect(() => {
    if (!menuOpen) return;
    const root = document.documentElement;
    root.classList.add('dialog-open');
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    const desktop = window.matchMedia(DESKTOP_QUERY);
    const onResize = () => {
      if (desktop.matches) setMenuOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    desktop.addEventListener('change', onResize);
    return () => {
      root.classList.remove('dialog-open');
      document.removeEventListener('keydown', onKeyDown);
      desktop.removeEventListener('change', onResize);
    };
  }, [menuOpen]);

  return (
    <header className={styles.header} data-menu-open={menuOpen}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.bar} data-testid="header-bar">
          <Link to="/" className={styles.brand} data-testid="brand-link" onClick={closeMenu}>
            {profile.name}
          </Link>

          <nav aria-label={t('nav.label')} className={styles.nav} data-testid="desktop-nav">
            <ul className={styles.navList}>
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <Link
                    to={`/#${item.id}`}
                    className={`${styles.navLink} ${item.id === activeId ? styles.navLinkActive : ''}`}
                    aria-current={item.id === activeId ? 'true' : undefined}
                  >
                    {t(item.labelKey)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.controls} data-testid="header-controls">
            <LanguageToggle className={styles.desktopOnly} />
            <ThemeToggle />
            <button
              type="button"
              className={styles.menuButton}
              aria-expanded={menuOpen}
              aria-controls={MENU_ID}
              aria-label={menuOpen ? t('menu.close') : t('menu.open')}
              onClick={() => setMenuOpen((open) => !open)}
              data-testid="menu-button"
            >
              <span className={styles.menuIcon} aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>
      </div>

      <div id={MENU_ID} className={styles.menu} inert={!menuOpen} data-testid="mobile-menu">
        <div className={`container ${styles.menuInner}`}>
          <p className={styles.menuLabel}>{t('menu.label')}</p>
          <nav aria-label={t('nav.label')} data-testid="mobile-nav">
            <ol className={styles.menuList}>
              {NAV_ITEMS.map((item, index) => (
                <li key={item.id}>
                  <Link
                    to={`/#${item.id}`}
                    className={styles.menuLink}
                    aria-current={item.id === activeId ? 'true' : undefined}
                    onClick={closeMenu}
                  >
                    <span className={styles.menuNumber} aria-hidden="true">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className={styles.menuText}>{t(item.labelKey)}</span>
                    <svg
                      className={styles.menuArrow}
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <path
                        d="M6 6l12 12M18 8v10H8"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </Link>
                </li>
              ))}
            </ol>
          </nav>

          <div className={styles.menuFooter}>
            <Link
              to="/#kontak"
              className={styles.menuCta}
              onClick={closeMenu}
              data-testid="menu-contact"
            >
              {t('cta.contact')}
            </Link>
            <LanguageToggle />
          </div>
        </div>
      </div>
    </header>
  );
}
