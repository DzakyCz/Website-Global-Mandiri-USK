import { newsItems as idNews } from './id';
import { newsItems as enNews } from './en';

const newsByLocale = { id: idNews, en: enNews };

export function getNewsItems(lang) {
  return newsByLocale[lang] ?? idNews;
}

export function findNewsItem(lang, slug) {
  return getNewsItems(lang).find((item) => item.slug === slug);
}

// Slug dipakai sama untuk semua bahasa supaya tautan tetap stabil.
export function getNewsSlugs() {
  return idNews.filter((item) => item.slug).map((item) => item.slug);
}

// Versi ringkas untuk daftar/kartu: tanpa isi artikel, supaya payload halaman
// tidak membawa seluruh teks berita ke klien.
export function getNewsCards(lang) {
  return getNewsItems(lang).map((item) => ({
    slug: item.slug ?? null,
    href: item.href ?? null,
    date: item.date,
    category: item.category,
    title: item.title,
    desc: item.desc,
    image: item.image,
  }));
}
