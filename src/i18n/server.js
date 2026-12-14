import { lang } from 'next/root-params';
import { notFound } from 'next/navigation';
import id from './dictionaries/id';
import en from './dictionaries/en';
import { localePath } from './config';

const dictionaries = { id, en };

// Dipakai Server Component mana pun tanpa prop drilling: [lang] adalah root
// param karena root layout berada di src/app/[lang]/layout.jsx.
export async function getLocale() {
  const value = await lang();
  if (!value || !(value in dictionaries)) notFound();
  return value;
}

export async function getDictionary() {
  const locale = await getLocale();
  return {
    lang: locale,
    t: dictionaries[locale],
    href: (path) => localePath(locale, path),
  };
}

export function getDictionaryFor(locale) {
  return dictionaries[locale] ?? dictionaries.id;
}

// Metadata per halaman sekaligus tautan alternatif antar bahasa (hreflang).
export async function pageMetadata(key, path = '/') {
  const { t } = await getDictionary();
  const meta = t.meta[key];
  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      languages: {
        id: localePath('id', path),
        en: localePath('en', path),
        'x-default': localePath('id', path),
      },
    },
  };
}
