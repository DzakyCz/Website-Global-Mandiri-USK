'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage } from '../i18n/LanguageProvider';
import { locales, localePath, stripLocale } from '../i18n/config';

export default function LanguageSwitcher({ className = 'language-toggle', onNavigate }) {
  const { lang, t } = useLanguage();
  const pathname = usePathname();
  const otherLocale = locales.find((locale) => locale !== lang) ?? lang;
  const target = localePath(otherLocale, stripLocale(pathname || '/'));

  return (
    <Link
      className={className}
      href={target}
      hrefLang={otherLocale}
      aria-label={t.switchLanguage}
      title={t.switchLanguage}
      prefetch={false}
      onClick={onNavigate}
    >
      {otherLocale.toUpperCase()}
    </Link>
  );
}
