'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import ArrowIcon from './icons/ArrowIcon';
import { useLanguage } from '../i18n/LanguageProvider';
import { format } from '../i18n/format';

const PAGE_SIZE = 5;
const HOME_PREVIEW_SIZE = 3;
// Sama dengan scroll-padding-top pada html di site.css
const HEADER_OFFSET = 92;

export default function News({ isPage = false, items = [] }) {
  const { lang, t, href } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const pageChangedByUser = useRef(false);

  const visibleNewsItems = selectedCategory
    ? items.filter((item) =>
        item.category.toLocaleLowerCase(lang).includes(selectedCategory.toLocaleLowerCase(lang))
      )
    : items;

  const totalPages = Math.max(1, Math.ceil(visibleNewsItems.length / PAGE_SIZE));
  const page = Math.min(currentPage, totalPages);
  const pagedNewsItems = isPage
    ? visibleNewsItems.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)
    : visibleNewsItems.slice(0, HOME_PREVIEW_SIZE);

  const selectCategory = (category) => {
    setSelectedCategory(category);
    setCurrentPage(1);
  };

  const goToPage = (nextPage) => {
    if (nextPage === page) return;
    pageChangedByUser.current = true;
    setCurrentPage(nextPage);
  };

  // Gulirkan setelah daftar baru dirender, dan hanya jika awal daftar sudah
  // terlewat ke atas. Kalau awal daftar masih terlihat, biarkan posisi pembaca.
  useEffect(() => {
    if (!pageChangedByUser.current) return;
    pageChangedByUser.current = false;

    const news = document.getElementById('news');
    if (!news) return;
    if (news.getBoundingClientRect().top < HEADER_OFFSET) news.scrollIntoView();
  }, [page]);

  return (
    <section id="news" className={`news-section${isPage ? ' news-page-section' : ''}`}>
      <div className="section-shell">
        {isPage ? (
          <div className="section-heading">
            <p className="eyebrow" data-reveal="rise" style={{ '--reveal-delay': '0ms' }}>{t.news.eyebrow}</p>
            <h2 data-reveal="rise" style={{ '--reveal-delay': '100ms' }}>{t.news.title}</h2>
            <span className="heading-rule" data-reveal="rise" style={{ '--reveal-delay': '160ms' }} />
            <p className="news-page-intro" data-reveal="rise" style={{ '--reveal-delay': '200ms' }}>
              {t.news.intro}
            </p>
          </div>
        ) : (
          <div className="news-heading">
            <div>
              <p className="eyebrow" data-reveal="rise" style={{ '--reveal-delay': '0ms' }}>{t.news.eyebrow}</p>
              <h2 data-reveal="rise" style={{ '--reveal-delay': '100ms' }}>{t.news.title}</h2>
            </div>
            <Link href={href('/kabar')} className="text-link" data-reveal="rise" style={{ '--reveal-delay': '200ms' }}>{t.news.viewAll} <span><ArrowIcon direction="up-right" /></span></Link>
          </div>
        )}
        {isPage && (
          <div className="news-filter" data-reveal="rise" style={{ '--reveal-delay': '240ms' }}>
            <p className="news-filter-label" id="news-filter-label">{t.news.filterLabel}</p>
            <div className="news-filter-list" role="group" aria-labelledby="news-filter-label">
              <button
                type="button"
                className={selectedCategory === null ? 'is-active' : ''}
                aria-pressed={selectedCategory === null}
                onClick={() => selectCategory(null)}
              >
                {t.news.allCategories}
              </button>
              {t.news.categories.map((category) => (
                <button
                  type="button"
                  key={category}
                  className={selectedCategory === category ? 'is-active' : ''}
                  aria-pressed={selectedCategory === category}
                  onClick={() => selectCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        )}
        {pagedNewsItems.length > 0 ? (
          <div className="news-featured">
            {pagedNewsItems.map((item, index) => {
              const itemHref = item.slug ? href(`/kabar/${item.slug}`) : item.href;
              return (
                <article className="news-card" key={item.title} data-reveal="rise" style={{ '--reveal-delay': `${300 + index * 120}ms` }}>
                  <Link href={itemHref} className="news-image">
                    <Image
                      src={item.image}
                      alt={item.title}
                      width={640}
                      height={400}
                      sizes="(max-width: 760px) 90vw, 30vw"
                      priority={index === 0}
                      loading={index === 0 ? undefined : 'lazy'}
                    />
                  </Link>
                  <div className="news-meta"><span>{item.date}</span><span>{item.category}</span></div>
                  <h3><Link href={itemHref}>{item.title}</Link></h3>
                  <p>{item.desc}</p>
                  <Link href={itemHref} className="news-read-more">{t.news.readMore} <span><ArrowIcon direction="up-right" /></span></Link>
                </article>
              );
            })}
          </div>
        ) : (
          <p className="news-filter-empty" role="status">
            {format(t.news.empty, { category: selectedCategory })}
          </p>
        )}
        {isPage && totalPages > 1 && (
          <nav className="news-pagination" aria-label={t.news.paginationAria}>
            <button
              type="button"
              className="news-pagination-nav"
              onClick={() => goToPage(page - 1)}
              disabled={page === 1}
              aria-label={t.news.previousPage}
            >
              <span aria-hidden="true"><ArrowIcon direction="left" /></span> <span className="news-pagination-nav-label">{t.news.previous}</span>
            </button>
            <div className="news-pagination-pages">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNumber) => (
                <button
                  type="button"
                  key={pageNumber}
                  className={pageNumber === page ? 'is-active' : ''}
                  aria-current={pageNumber === page ? 'page' : undefined}
                  onClick={() => goToPage(pageNumber)}
                >
                  {pageNumber}
                </button>
              ))}
            </div>
            <button
              type="button"
              className="news-pagination-nav"
              onClick={() => goToPage(page + 1)}
              disabled={page === totalPages}
              aria-label={t.news.nextPage}
            >
              <span className="news-pagination-nav-label">{t.news.next}</span> <span aria-hidden="true"><ArrowIcon direction="right" /></span>
            </button>
          </nav>
        )}
      </div>
    </section>
  );
}
