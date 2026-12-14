"use client";
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import HomeLink from './HomeLink';
import LanguageSwitcher from './LanguageSwitcher';
import { useLanguage } from '../i18n/LanguageProvider';
import { stripLocale } from '../i18n/config';

export default function Header() {
  const pathname = usePathname();
  const { t, href } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navItems = [
    ['01', t.nav.home, '/'],
    ['02', t.nav.about, '/about'],
    ['03', t.nav.sectors, '/bidang'],
    ['04', t.nav.news, '/kabar'],
    ['05', t.nav.careers, '/karir'],
  ];

  const isExternalHref = (target) => target.startsWith('http');

  // Bandingkan tanpa prefiks bahasa supaya tautan aktif tetap benar di /en.
  const currentPath = stripLocale(pathname || '/');

  const isNavItemActive = (target) => {
    if (isExternalHref(target)) return false;
    const routePath = target.split('#')[0] || '/';
    return routePath === currentPath && (routePath !== '/' || target === '/');
  };

  useEffect(() => {
    let animationFrame = null;

    const handleScroll = () => {
      if (animationFrame !== null) return;

      animationFrame = window.requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        setIsScrolled((scrolled) => (scrolled ? scrollY > 8 : scrollY > 36));
        animationFrame = null;
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (animationFrame !== null) window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setIsMenuOpen(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen]);

  return (
    <>
      <header className={`site-header ${isScrolled ? 'is-scrolled' : ''}`}>
        <div className="header-inner">
          <HomeLink className="brand" aria-label={t.nav.brandAria}>
            <Image src="/Images/Logo.png?v=2" alt="Global Mandiri USK" width={224} height={54} quality={70} priority />
          </HomeLink>
          <nav className="header-nav">
            {navItems.map(([number, label, target]) => {
              const className = `header-nav-link${isNavItemActive(target) ? ' is-active' : ''}`;
              if (target === '/') {
                return <HomeLink className={className} key={number}>{label}</HomeLink>;
              }
              if (isExternalHref(target)) {
                return (
                  <a className={className} href={target} key={number} target="_blank" rel="noopener noreferrer">
                    {label}
                  </a>
                );
              }
              return <Link className={className} href={href(target)} key={number}>{label}</Link>;
            })}
          </nav>
          <div className="header-actions">
            <LanguageSwitcher />
            <button
              className={`menu-toggle${isMenuOpen ? ' is-open' : ''}`}
              type="button"
              aria-label={isMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setIsMenuOpen((open) => !open)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>
      {isMenuOpen && (
        <div
          className="menu-backdrop"
          role="presentation"
          onClick={(event) => {
            if (event.target === event.currentTarget) setIsMenuOpen(false);
          }}
        >
          <nav className="menu-panel" id="mobile-navigation" aria-label={t.nav.mobileNavAria}>
            <p className="menu-kicker">{t.nav.kicker}</p>
            {navItems.map(([number, label, target]) => {
              const className = `menu-link${isNavItemActive(target) ? ' is-active' : ''}`;
              return isExternalHref(target) ? (
                <a
                  className={className}
                  href={target}
                  key={number}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <span>{number}</span>
                  {label}
                </a>
              ) : (
                <Link
                  className={className}
                  href={href(target)}
                  key={number}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <span>{number}</span>
                  {label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </>
  );
}
