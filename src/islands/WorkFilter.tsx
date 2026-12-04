import { useState } from 'react';
import type { WorkCase } from '@data/work';
import './work-grid.css';

interface Props {
  cases: WorkCase[];
  categories: string[];
}

export default function WorkFilter({ cases, categories }: Props) {
  const [active, setActive] = useState<string>('Все');

  const filtered = active === 'Все' ? cases : cases.filter((c) => c.category === active);

  return (
    <div className="work-filter">
      <div className="work-filter__chips" role="tablist" aria-label="Фильтр кейсов">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={active === cat}
            className={`chip${active === cat ? ' is-active' : ''}`}
            onClick={() => setActive(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="work-grid">
        {filtered.map((c) => (
          <article className="work-card" key={c.slug}>
            <a
              className="work-card__media"
              href={`/work/${c.slug}/`}
              style={{ background: `linear-gradient(145deg, ${c.cover.from}, ${c.cover.to})` }}
              aria-label={`Кейс ${c.title}`}
            >
              <span className="work-card__sheen" aria-hidden="true" />
              <span className="work-card__vignette" aria-hidden="true" />
              <span className="work-card__year">{c.year}</span>
              <span className="work-card__title">{c.title}</span>
              <span className="work-card__excerpt">{c.excerpt}</span>
            </a>
            <div className="work-card__meta">
              <span className="work-card__client">{c.client}</span>
              <a
                className="work-card__live"
                href={c.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                Смотреть сайт ↗
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}