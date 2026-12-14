export const locales = ['id', 'en'];
export const defaultLocale = 'id';

export const localeNames = {
  id: 'Indonesia',
  en: 'English',
};

export function isLocale(value) {
  return locales.includes(value);
}

// Bahasa default tidak memakai prefiks: "/about" (id) vs "/en/about" (en).
export function localePath(lang, path = '/') {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (lang === defaultLocale) return normalized;
  return normalized === '/' ? `/${lang}` : `/${lang}${normalized}`;
}

// Kebalikan dari localePath: buang prefiks bahasa dari pathname.
// Prefiks bahasa default ikut dibuang karena di server pathname-nya adalah
// hasil rewrite proxy (/id/about), bukan URL publik (/about).
export function stripLocale(pathname) {
  for (const locale of locales) {
    if (pathname === `/${locale}`) return '/';
    if (pathname.startsWith(`/${locale}/`)) return pathname.slice(locale.length + 1);
  }
  return pathname;
}
