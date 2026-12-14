import Image from 'next/image';
import { getDictionary } from '../i18n/server';
import { format } from '../i18n/format';

const executives = [
  { name: 'Rizalsyah', role: 'president', image: '/Images/rizal.png?v=2' },
  { name: 'Dr. Ir. Syaifullah Muhammad, ST., M.Eng', role: 'commissioner', image: '/Images/syaifullah.png?v=2' },
];

export default async function ExecutiveCommittee() {
  const { t } = await getDictionary();

  return (
    <section className="executive-section" aria-labelledby="executive-title">
      <div className="section-shell executive-shell">
        <div className="executive-heading">
          <p className="eyebrow" data-reveal="rise" style={{ '--reveal-delay': '0ms' }}>{t.executives.eyebrow}</p>
          <h2 id="executive-title" data-reveal="rise" style={{ '--reveal-delay': '100ms' }}>{t.executives.title}</h2>
          <span className="heading-rule" data-reveal="rise" style={{ '--reveal-delay': '160ms' }} />
        </div>
        <div className="executive-grid">
          {executives.map((executive, index) => (
            <article
              className="executive-card"
              data-reveal="rise"
              key={executive.name}
              style={{ '--reveal-delay': `${220 + index * 150}ms` }}
            >
              <div className="executive-portrait">
                <Image
                  src={executive.image}
                  alt={format(t.executives.photoAlt, { name: executive.name })}
                  width={516}
                  height={652}
                  sizes="(max-width: 760px) 72vw, 32vw"
                  loading="lazy"
                />
              </div>
              <h3>{executive.name}</h3>
              <p>{t.executives.roles[executive.role]}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
