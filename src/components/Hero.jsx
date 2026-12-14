import HeroScrollCue from './HeroScrollCue';
import { getDictionary } from '../i18n/server';

export default async function Hero() {
  const { t } = await getDictionary();

  return (
    <section id="home" className="hero">
      <div className="hero-image" aria-hidden="true" />
      <div className="hero-wash" aria-hidden="true" />
      <div className="hero-content">
        <p className="hero-eyebrow" data-reveal="rise">{t.hero.eyebrow}</p>
        <h1>PT GLOBAL<br />MANDIRI USK</h1>
        <p className="hero-slogan" data-reveal="rise">{t.hero.slogan}</p>
        <HeroScrollCue />
      </div>
    </section>
  );
}
