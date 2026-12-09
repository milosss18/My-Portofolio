import { useLanguage } from '../../../hooks/useLanguage';
import { localize } from '../../../utils/localize';
import type { Profile } from '../../../types/content';
import { ChannelIcon } from '../../common/ChannelIcon/ChannelIcon';
import { SectionHeading } from '../../common/SectionHeading/SectionHeading';
import styles from './home.module.css';

interface ContactSectionProps {
  profile: Profile;
}

/**
 * Kartu per kanal kontak: logo, nama kanal, dan akunnya. Email membuka aplikasi email,
 * kanal lain membuka tab baru (FR-16, AC-13).
 */
export function ContactSection({ profile }: ContactSectionProps) {
  const { lang, t } = useLanguage();

  return (
    <section
      id="kontak"
      data-nav="kontak"
      className={`container ${styles.section} ${styles.compactHeading}`}
      aria-labelledby="kontak-title"
    >
      <SectionHeading label={t('nav.contact')} id="kontak-title" />
      <ul className={styles.contacts}>
        {profile.contacts.map((channel) => {
          const external = channel.id !== 'email';
          const detail =
            typeof channel.detail === 'string' ? channel.detail : localize(channel.detail, lang);
          return (
            <li key={channel.id}>
              <a
                href={channel.href}
                className={styles.contactCard}
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}
                data-testid={`contact-${channel.id}`}
              >
                <span className={styles.contactIcon} aria-hidden="true">
                  <ChannelIcon id={channel.id} />
                </span>
                <span className={styles.contactText}>
                  <span className={styles.contactName}>{channel.label}</span>
                  <span className={styles.contactDetail}>{detail}</span>
                </span>
                {external ? (
                  <>
                    <svg
                      className={styles.contactArrow}
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <path
                        d="M8 16l8-8M9 8h7v7"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span className="visually-hidden"> {t('link.newTab')}</span>
                  </>
                ) : null}
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
