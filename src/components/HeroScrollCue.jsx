'use client';

import ArrowIcon from './icons/ArrowIcon';
import { useLanguage } from '../i18n/LanguageProvider';

export default function HeroScrollCue() {
  const { t } = useLanguage();

  return (
    <a
      href="#about"
      className="hero-scroll"
      data-reveal="rise"
      onClick={(event) => {
        const about = document.getElementById('about');
        if (!about) return;
        event.preventDefault();
        about.scrollIntoView();
      }}
    >
      <span className="scroll-mark"><ArrowIcon direction="down" /></span><span>{t.hero.scroll}</span>
    </a>
  );
}
