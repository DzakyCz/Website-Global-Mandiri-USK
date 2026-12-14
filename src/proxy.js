import { NextResponse } from 'next/server';
import { defaultLocale, locales } from './i18n/config';

const prefixedLocales = locales.filter((locale) => locale !== defaultLocale);

export function proxy(request) {
  const { pathname } = request.nextUrl;

  // Bahasa berprefiks (/en, /en/about, ...) dilayani apa adanya.
  if (prefixedLocales.some((locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`))) {
    return NextResponse.next();
  }

  // Bahasa default tidak berprefiks. Kalau ada yang membuka /id/... arahkan
  // ke URL kanoniknya supaya tidak ada dua URL untuk satu halaman.
  if (pathname === `/${defaultLocale}` || pathname.startsWith(`/${defaultLocale}/`)) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(defaultLocale.length + 1) || '/';
    return NextResponse.redirect(url);
  }

  // Sisanya dirender oleh rute [lang] bahasa default tanpa mengubah URL.
  const url = request.nextUrl.clone();
  url.pathname = `/${defaultLocale}${pathname === '/' ? '' : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Lewati aset internal Next, serta berkas statis di /public (mengandung titik).
  matcher: ['/((?!_next/static|_next/image|api|.*\\..*).*)'],
};
