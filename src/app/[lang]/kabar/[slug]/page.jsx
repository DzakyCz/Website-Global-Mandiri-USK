import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import HomeLink from '../../../../components/HomeLink';
import ShareButtons from '../../../../components/ShareButtons';
import ArrowIcon from '../../../../components/icons/ArrowIcon';
import { findNewsItem, getNewsItems, getNewsSlugs } from '../../../../data/news';
import { getDictionary } from '../../../../i18n/server';
import { localePath } from '../../../../i18n/config';
import { format } from '../../../../i18n/format';

// Slug sama untuk semua bahasa, jadi daftarnya tidak bergantung pada params.lang.
export function generateStaticParams() {
  return getNewsSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const { lang } = await getDictionary();
  const item = findNewsItem(lang, slug);
  if (!item?.article) return {};

  return {
    title: `${item.article.headline} | PT Global Mandiri USK`,
    description: item.desc,
    alternates: {
      languages: {
        id: localePath('id', `/kabar/${slug}`),
        en: localePath('en', `/kabar/${slug}`),
        'x-default': localePath('id', `/kabar/${slug}`),
      },
    },
  };
}

export default async function KabarArticlePage({ params }) {
  const { slug } = await params;
  const { lang, t, href } = await getDictionary();
  const item = findNewsItem(lang, slug);
  if (!item?.article) notFound();

  const { article } = item;
  const relatedItems = getNewsItems(lang).filter((entry) => entry.slug !== item.slug);

  return (
    <section className="article-section">
      <div className="section-shell article-shell">
        <Link href={href('/kabar')} className="article-back">
          <span aria-hidden="true"><ArrowIcon direction="left" /></span> {t.article.back}
        </Link>

        <nav className="about-breadcrumb article-breadcrumb" aria-label="Breadcrumb">
          <HomeLink>{t.nav.breadcrumbHome}</HomeLink>
          <span aria-hidden="true">/</span>
          <Link href={href('/kabar')}>{t.article.breadcrumb}</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{item.title}</span>
        </nav>

        <div className="article-layout">
          <div className="article-main">
            <p className="article-category" data-reveal="rise" style={{ '--reveal-delay': '0ms' }}>{item.category}</p>
            <h1 className="article-title" data-reveal="rise" style={{ '--reveal-delay': '80ms' }}>{article.headline}</h1>
            <p className="article-date" data-reveal="rise" style={{ '--reveal-delay': '140ms' }}>{item.date}</p>

            <div className="article-image" data-reveal="rise" style={{ '--reveal-delay': '200ms' }}>
              <Image
                src={item.image}
                alt={article.headline}
                width={1200}
                height={700}
                sizes="(max-width: 820px) 100vw, 760px"
                priority
              />
            </div>

            <div className="article-body" data-reveal="rise" style={{ '--reveal-delay': '280ms' }}>
              <p className="article-lead">{article.lead}</p>
              {article.body.map((block, index) => {
                if (block.type === 'quote') {
                  return (
                    <blockquote className="article-quote" key={index}>
                      <p>&ldquo;{block.text}&rdquo;</p>
                      <cite>{block.attribution}</cite>
                    </blockquote>
                  );
                }
                if (block.type === 'image') {
                  return (
                    <div className="article-inline-image" key={index}>
                      <Image
                        src={block.src}
                        alt={block.alt || ''}
                        width={1200}
                        height={700}
                        sizes="(max-width: 820px) 100vw, 760px"
                      />
                    </div>
                  );
                }
                return <p key={index}>{block.text}</p>;
              })}
            </div>

            {article.source && (
              <div className="article-source" data-reveal="rise" style={{ '--reveal-delay': '340ms' }}>
                <p>
                  {format(t.article.source, { name: article.source.name, title: article.source.articleTitle })}
                </p>
                <Link
                  href={article.source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="article-source-button"
                >
                  {t.article.openSource} <span aria-hidden="true"><ArrowIcon direction="up-right" /></span>
                </Link>
              </div>
            )}

            <div data-reveal="rise" style={{ '--reveal-delay': '380ms' }}>
              <ShareButtons title={article.headline} />
            </div>
          </div>

          <aside className="article-sidebar" aria-label={t.article.sidebarAria}>
            <p className="article-sidebar-heading" data-reveal="rise" style={{ '--reveal-delay': '240ms' }}>{t.article.sidebarHeading}</p>
            <div className="article-sidebar-list">
              {relatedItems.map((related, index) => {
                const relatedHref = related.slug ? href(`/kabar/${related.slug}`) : related.href;
                return (
                  <Link
                    href={relatedHref}
                    className="article-related-card"
                    key={related.title}
                    data-reveal="rise"
                    style={{ '--reveal-delay': `${300 + index * 100}ms` }}
                  >
                    <div className="article-related-image">
                      <Image
                        src={related.image}
                        alt={related.title}
                        width={160}
                        height={100}
                        sizes="96px"
                      />
                    </div>
                    <div>
                      <span className="article-related-date">{related.date}</span>
                      <h3>{related.title}</h3>
                    </div>
                  </Link>
                );
              })}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
