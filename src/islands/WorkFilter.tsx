import { useState } from 'react';
import './work-grid.css';

/** Данные карточки кейса: скриншот уже оптимизирован на этапе сборки */
export interface WorkCardData {
  slug: string;
  url: string;
  domain: string;
  title: string;
  client: string;
  category: string;
  year: number;
  excerpt: string;
  shot: { src: string; srcSet: string; sizes: string; width: number; height: number; alt: string };
}

interface Props {
  cases: WorkCardData[];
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
        {filtered.map((c, i) => (
          <article className="work-card" key={c.slug}>
            <a className="work-card__media" href={`/work/${c.slug}/`} aria-label={`Кейс ${c.title}`}>
              <span className="work-card__bar" aria-hidden="true">
                <span className="work-card__dots"><i /><i /><i /></span>
                <span className="work-card__url">https://{c.domain}</span>
              </span>
              <span className="work-card__shot">
                <img
                  src={c.shot.src}
                  srcSet={c.shot.srcSet}
                  sizes={c.shot.sizes}
                  width={c.shot.width}
                  height={c.shot.height}
                  alt={c.shot.alt}
                  loading={i < 2 ? 'eager' : 'lazy'}
                  decoding="async"
                />
              </span>
            </a>
            <div className="work-card__body">
              <div className="work-card__head">
                <h2 className="work-card__title">
                  <a href={`/work/${c.slug}/`}>{c.title}</a>
                </h2>
                <span className="work-card__year">{c.year}</span>
              </div>
              <p className="work-card__excerpt">{c.excerpt}</p>
            </div>
            <div className="work-card__meta">
              <span className="work-card__client">{c.client}</span>
              <a className="work-card__live" href={c.url} target="_blank" rel="noopener">
                {c.domain} ↗
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}