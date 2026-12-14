import Image from 'next/image';
import HomeLink from './HomeLink';
import { getDictionary } from '../i18n/server';

export default async function PageHero({ id, page }) {
  const { t } = await getDictionary();
  const copy = t.pageHero[page];

  return (
    <section id={`${id}-hero`} className="about-hero-banner" aria-labelledby={`${id}-hero-title`}>
      <Image
        className="about-hero-image"
        src="/Images/plaza-kampus-monumen.jpg"
        alt=""
        fill
        priority
        fetchPriority="high"
        quality={70}
        sizes="100vw"
      />
      <div className="about-hero-wash" aria-hidden="true" />
      <div className="about-hero-content">
        <h1 id={`${id}-hero-title`}>{copy.title}</h1>
        <nav className="about-breadcrumb" aria-label="Breadcrumb">
          <HomeLink>{t.nav.breadcrumbHome}</HomeLink>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{copy.breadcrumb}</span>
        </nav>
      </div>
    </section>
  );
}
