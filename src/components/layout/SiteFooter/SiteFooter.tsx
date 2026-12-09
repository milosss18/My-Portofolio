import { useEffect, useState } from 'react';
import { profile } from '../../../data/profile';
import { useLanguage } from '../../../hooks/useLanguage';
import { formatMonth, localize } from '../../../utils/localize';
import { ChannelIcon } from '../../common/ChannelIcon/ChannelIcon';
import styles from './SiteFooter.module.css';

/** Jam saat ini di Jakarta, misalnya "04:28"; diperbarui tiap setengah menit. */
function useJakartaTime(): string {
  const read = () =>
    new Intl.DateTimeFormat('id-ID', {
      timeZone: 'Asia/Jakarta',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    })
      .format(new Date())
      .replace('.', ':');
  const [time, setTime] = useState(read);
  useEffect(() => {
    const id = window.setInterval(() => setTime(read()), 30_000);
    return () => window.clearInterval(id);
  }, []);
  return time;
}

/**
 * Footer: panel ajakan menghubungi (judul dua gaya, tombol email dan WhatsApp, foto dan jam
 * Jakarta), lalu baris tipis berisi hak cipta, tanggal pembaruan, dan ikon kanal kontak (FR-21).
 */
export function SiteFooter() {
  const { lang, t } = useLanguage();
  const time = useJakartaTime();
  const year = profile.updated.slice(0, 4);
  const channel = (id: string) => profile.contacts.find((item) => item.id === id);
  const email = channel('email');
  const whatsapp = channel('whatsapp');
  const linkedin = channel('linkedin');
  const newTab = { target: '_blank', rel: 'noopener noreferrer' } as const;

  return (
    <footer className={styles.footer}>
      <div className={styles.panel} data-testid="footer-cta">
        <div className={`container ${styles.panelInner}`}>
          <div className={styles.pitch}>
            <h2 className={styles.title}>
              {t('footer.title')} <em className="title-accent">{t('footer.accent')}</em>
            </h2>
            <p className={styles.body}>{t('footer.body')}</p>
            <div className={styles.actions}>
              {email ? (
                <a href={email.href} className={styles.primary} data-testid="footer-email">
                  <ChannelIcon id="email" size={18} />
                  {t('footer.email')}
                </a>
              ) : null}
              {whatsapp ? (
                <a href={whatsapp.href} className={styles.ghost} {...newTab}>
                  <ChannelIcon id="whatsapp" size={18} />
                  {t('footer.whatsapp')}
                  <span className="visually-hidden"> {t('link.newTab')}</span>
                </a>
              ) : null}
              {linkedin ? (
                <a href={linkedin.href} className={styles.round} {...newTab}>
                  <ChannelIcon id="linkedin" size={18} />
                  <span className="visually-hidden">
                    {linkedin.label} {t('link.newTab')}
                  </span>
                </a>
              ) : null}
            </div>
          </div>

          <div className={styles.person}>
            <span className={styles.avatar}>
              <img
                src={profile.photo.src}
                alt=""
                width={profile.photo.width}
                height={profile.photo.height}
                loading="lazy"
              />
            </span>
            <p className={styles.name}>{profile.name}</p>
            <p className={styles.meta}>{localize(profile.role, lang)}</p>
            <p className={styles.meta} data-testid="footer-time">
              {t('footer.time', { time })}
            </p>
          </div>
        </div>
      </div>

      <div className={`container ${styles.bottom}`}>
        <p>
          © {year} {profile.name} <span aria-hidden="true">·</span>{' '}
          {localize(profile.location, lang)} <span aria-hidden="true">·</span>{' '}
          {t('footer.updated', { month: formatMonth(profile.updated, lang) })}
        </p>
        <ul className={styles.icons} aria-label={t('footer.contactLabel')}>
          {profile.contacts.map((item) => (
            <li key={item.id}>
              <a
                href={item.href}
                className={styles.icon}
                {...(item.id === 'email' ? {} : newTab)}
                data-testid={`footer-${item.id}-icon`}
              >
                <ChannelIcon id={item.id} size={18} />
                <span className="visually-hidden">
                  {item.label}
                  {item.id === 'email' ? '' : ` ${t('link.newTab')}`}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
