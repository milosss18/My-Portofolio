import { useLanguage } from '../../../hooks/useLanguage';
import { useLocalized } from '../../../hooks/useLocalized';
import type { Profile } from '../../../types/content';
import { Button } from '../../common/Button/Button';
import { CvDownloadButton } from '../../common/CvDownloadButton/CvDownloadButton';
import styles from './home.module.css';

interface HeroProps {
  profile: Profile;
  /** Angka dari data untuk mengisi penanda {nama} di pitch. */
  numbers: Record<string, number>;
}

/** Hero beranda: judul dua gaya, pitch, CTA, dan kartu profil (FR-04). */
export function Hero({ profile, numbers }: HeroProps) {
  const { lang, t } = useLanguage();
  const text = useLocalized(numbers);

  return (
    <section className={`container ${styles.hero}`} aria-labelledby="hero-title">
      <div className={styles.heroText}>
        <h1 id="hero-title" tabIndex={-1}>
          {text(profile.headline.strong)},{' '}
          <em className="title-accent">{text(profile.headline.light)}</em>
        </h1>
        <p className={styles.pitch} data-testid="hero-pitch">
          {text(profile.pitch)}
        </p>
        <div className={styles.actions}>
          <CvDownloadButton
            href={profile.cv[lang]}
            label={t('cv.download')}
            hint={t('cv.downloadHint')}
            variant="solid"
            fullWidthOnMobile
          />
          <Button to="/#kontak" variant="secondary" testId="cta-contact">
            {t('cta.contact')}
          </Button>
        </div>
      </div>

      <aside className={styles.profileCard} data-testid="profile-card">
        <img
          className={styles.photo}
          src={profile.photo.src}
          alt={text(profile.photo.alt)}
          width={profile.photo.width}
          height={profile.photo.height}
        />
        <div>
          <p className={styles.profileName}>{profile.name}</p>
          <p className={styles.caption}>{text(profile.role)}</p>
        </div>
        <dl className={styles.profileFacts}>
          {profile.facts.map((fact) => (
            <div key={fact.label.id}>
              <dt>{text(fact.label)}</dt>
              <dd>{text(fact.value)}</dd>
            </div>
          ))}
        </dl>
      </aside>
    </section>
  );
}
