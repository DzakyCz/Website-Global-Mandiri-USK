import Link from 'next/link';
import Image from 'next/image';
import ArrowIcon from './icons/ArrowIcon';
import { getDictionary } from '../i18n/server';

export default async function HomeHighlights() {
  const { t, href } = await getDictionary();

  const highlights = [
    {
      id: 'career',
      eyebrow: t.highlights.career.eyebrow,
      title: t.highlights.career.title,
      description: t.highlights.career.description,
      action: t.highlights.career.action,
      href: href('/karir'),
      image: '/Images/jelajahi karir.jpeg',
    },
  ];

  return (
    <section className="highlights-section" aria-label={t.highlights.sectionAria}>
      {highlights.map((item, index) => (
        <article
          id={item.id}
          className="highlight-row"
          key={item.id}
          data-reveal="rise"
          style={{ '--reveal-delay': `${index * 140}ms` }}
        >
          {item.image ? (
            <div className="highlight-mark highlight-mark-photo" aria-hidden="true">
              <Image
                src={item.image}
                alt=""
                fill
                sizes="(max-width: 760px) 100vw, 40vw"
                quality={85}
              />
            </div>
          ) : (
            <div className={`highlight-mark highlight-mark-${item.id}`} aria-hidden="true">
              <span>{item.id === 'career' ? 'GMU' : item.id === 'governance' ? 'GCG' : 'TJSL'}</span>
            </div>
          )}
          <div className="highlight-copy">
            <p className="eyebrow">{item.eyebrow}</p>
            <h2>{item.title}</h2>
            <p>{item.description}</p>
            <Link className="text-link" href={item.href}>{item.action}<span><ArrowIcon direction="up-right" /></span></Link>
          </div>
        </article>
      ))}
    </section>
  );
}
