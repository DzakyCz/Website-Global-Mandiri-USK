'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage } from '../i18n/LanguageProvider';
import { locales, localePath, stripLocale } from '../i18n/config';
import FlagIcon from './icons/FlagIcon';

// Bendera dan label menunjukkan bahasa yang sedang aktif; tautannya menuju
// bahasa satunya, dijelaskan lewat aria-label/title.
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
      <FlagIcon locale={lang} />
      <span>{lang.toUpperCase()}</span>
    </Link>
  );
}
