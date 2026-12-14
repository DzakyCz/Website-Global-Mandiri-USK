'use client';

import dynamic from 'next/dynamic';
import { useLanguage } from '../i18n/LanguageProvider';

const SectorsDirectory = dynamic(() => import('./SectorsDirectory'));

export default function Sectors() {
  const { t } = useLanguage();

  return (
    <section id="sectors" className="sectors-section sectors-page-section">
      <div className="section-shell">
        <div className="section-heading">
          <p className="eyebrow" data-reveal="rise" style={{ '--reveal-delay': '0ms' }}>
            {t.sectors.eyebrow}
          </p>
          <h2 data-reveal="rise" style={{ '--reveal-delay': '100ms' }}>
            {t.sectors.title}
          </h2>
          <span className="heading-rule" data-reveal="rise" style={{ '--reveal-delay': '160ms' }} />
          <p className="sectors-page-intro" data-reveal="rise" style={{ '--reveal-delay': '200ms' }}>
            {t.sectors.intro}
          </p>
        </div>
        <SectorsDirectory />
      </div>
    </section>
  );
}
