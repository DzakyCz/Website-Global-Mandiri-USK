import { getDictionary } from '../i18n/server';
import { rich } from '../i18n/format';

const milestoneYears = ['2018', '2022', '2024'];

export default async function HistoryTimeline() {
  const { t } = await getDictionary();
  const milestones = t.history.milestones.map((milestone, index) => ({
    ...milestone,
    year: milestoneYears[index],
  }));

  return (
    <section className="history-section" aria-labelledby="history-title">
      <div className="section-shell history-shell">
        <header className="history-heading">
          <p className="eyebrow" data-reveal="rise" style={{ '--reveal-delay': '0ms' }}>{t.history.eyebrow}</p>
          <h2 id="history-title" data-reveal="rise" style={{ '--reveal-delay': '100ms' }}>{t.history.title}</h2>
          <span className="heading-rule" data-reveal="rise" style={{ '--reveal-delay': '160ms' }} />
        </header>
        <ol className="history-timeline">
          {milestones.map((milestone, index) => (
            <li
              className="history-milestone"
              data-reveal="rise"
              key={milestone.year}
              style={{ '--reveal-delay': `${220 + index * 140}ms` }}
            >
              <div className="history-year">
                <strong>{milestone.year}</strong>
                <span>{milestone.phase}</span>
              </div>
              <span className="history-marker" aria-hidden="true" />
              <article className="history-card">
                <header className="history-card-heading">
                  <h3>{milestone.title}</h3>
                  <span className="history-tag">{milestone.tag}</span>
                </header>
                <p className="history-description">{rich(milestone.description)}</p>
                <footer className="history-reference">{milestone.reference}</footer>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
