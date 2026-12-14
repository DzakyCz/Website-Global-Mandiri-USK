import Image from 'next/image';
import ProfileScrollCue from './ProfileScrollCue';
import { getDictionary } from '../i18n/server';
import { rich } from '../i18n/format';

export default async function SectorProfile() {
  const { t } = await getDictionary();

  return (
    <section className="sector-profile-section" aria-labelledby="sector-profile-title">
      <div className="section-shell sector-profile-shell">
        <div className="sector-profile-preview" data-reveal="rise">
          <div className="sector-profile-frame">
            <Image
              src="/Images/gmu.jpg"
              alt={t.sectorProfile.imageAlt}
              width={1200}
              height={620}
              sizes="(max-width: 760px) 100vw, 55vw"
              priority
            />
          </div>
        </div>
        <div className="sector-profile-copy">
          <p className="eyebrow" data-reveal="rise">{t.sectorProfile.eyebrow}</p>
          <h2 id="sector-profile-title" data-reveal="rise">{t.sectorProfile.title}</h2>
          <p className="sector-profile-text" data-reveal="rise">
            {rich(t.sectorProfile.text)}
          </p>
        </div>
        <ProfileScrollCue />
      </div>
    </section>
  );
}
