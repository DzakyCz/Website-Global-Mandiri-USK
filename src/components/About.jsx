import Link from 'next/link';
import Image from 'next/image';
import ProfileScrollCue from './ProfileScrollCue';
import ArrowIcon from './icons/ArrowIcon';
import { getDictionary } from '../i18n/server';
import { rich } from '../i18n/format';

export default async function About({ isPage = false }) {
  const { t, href } = await getDictionary();
  const Heading = isPage ? 'h1' : 'h2';

  return (
    <section id="about" className={`about-section${isPage ? ' about-profile-section' : ''}`}>
      <div className={`section-shell${isPage ? ' about-profile-shell' : ''}`}>
        <div className="about-preview" data-reveal="rise" style={{ '--reveal-delay': '0ms' }}>
          <div className="about-preview-frame">
            <Image
              src={isPage ? '/Images/gmu.jpg' : '/Images/panorama-kampus-industri.jpg'}
              alt={isPage ? t.about.imageAltPage : t.about.imageAltHome}
              width={1200}
              height={620}
              sizes="(max-width: 760px) 100vw, 50vw"
              loading={isPage ? 'eager' : 'lazy'}
              unoptimized={!isPage}
            />
            {!isPage && <span className="preview-caption">{t.about.caption} <span>&mdash;</span> {t.about.captionPlace}</span>}
          </div>
        </div>
        <div className="about-copy">
          <p className="eyebrow" data-reveal="rise" style={{ '--reveal-delay': '100ms' }}>{t.about.eyebrow}</p>
          <Heading data-reveal="rise" style={{ '--reveal-delay': '180ms' }}>{t.about.title}</Heading>
          <p className="about-text" data-reveal="rise" style={{ '--reveal-delay': '260ms' }}>
            {rich(t.about.paragraph1, {}, 'about-lead')}
          </p>
          <p className="about-text" data-reveal="rise" style={{ '--reveal-delay': '340ms' }}>
            {t.about.paragraph2}
          </p>
          {!isPage && (
            <Link href={href('/about')} className="text-link" data-reveal="rise" style={{ '--reveal-delay': '420ms' }}>
              {t.about.more} <span><ArrowIcon direction="up-right" /></span>
            </Link>
          )}
        </div>
        {isPage && <ProfileScrollCue />}
      </div>
    </section>
  );
}
