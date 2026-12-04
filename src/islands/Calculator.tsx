import { useMemo, useState } from 'react';
import './calculator.css';

interface TypeOption {
  id: string;
  label: string;
  min: number;
  max: number;
  days: number;
}

// Базовые цены в BYN (низкий порог входа + простор для апселла)
const types: TypeOption[] = [
  { id: 'card', label: 'Сайт-визитка', min: 250, max: 450, days: 7 },
  { id: 'landing', label: 'Лендинг', min: 500, max: 900, days: 10 },
  { id: 'corporate', label: 'Корпоративный сайт', min: 1200, max: 2500, days: 21 },
  { id: 'shop', label: 'Интернет-магазин', min: 1500, max: 3500, days: 35 },
  { id: 'app', label: 'Мобильное приложение (MVP)', min: 3000, max: 6000, days: 45 },
];

const deadlines = [
  { id: 'normal', label: 'Стандарт (2–3 недели)', mult: 1 },
  { id: 'fast', label: 'Срочно (+20%)', mult: 1.2 },
];

interface Addon {
  id: string;
  label: string;
  byn: number;
}

// Дополнительные опции — только для визитки и лендинга
const addons: Addon[] = [
  { id: 'design', label: 'Уникальный дизайн (не шаблон)', byn: 300 },
  { id: 'copy', label: 'Написание текстов (копирайтинг)', byn: 250 },
  { id: 'seo', label: 'SEO-настройка (для поиска)', byn: 400 },
  { id: 'crm', label: 'Интеграция с CRM / Telegram', byn: 200 },
];

const LOW_TIER = ['card', 'landing'];

function fmt(n: number): string {
  return n.toLocaleString('ru-RU');
}

export default function Calculator() {
  const [typeId, setTypeId] = useState('card');
  const [deadlineId, setDeadlineId] = useState('normal');
  const [selected, setSelected] = useState<string[]>([]);

  const isLowTier = LOW_TIER.includes(typeId);

  const result = useMemo(() => {
    const type = types.find((t) => t.id === typeId) ?? types[0];
    const deadline = deadlines.find((d) => d.id === deadlineId) ?? deadlines[0];
    const addonSum = addons
      .filter((a) => selected.includes(a.id))
      .reduce((s, a) => s + a.byn, 0);
    const round10 = (n: number) => Math.round(n / 10) * 10;
    const min = round10((type.min + addonSum) * deadline.mult);
    const max = round10((type.max + addonSum) * deadline.mult);
    return { min, max, days: type.days };
  }, [typeId, deadlineId, selected]);

  const selectType = (id: string) => {
    setTypeId(id);
    if (!LOW_TIER.includes(id)) setSelected([]);
  };

  const toggleAddon = (id: string) =>
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );

  return (
    <div className="calc">
      <div className="calc__controls">
        <div className="calc__group">
          <p className="calc__label">Тип проекта</p>
          <div className="calc__options">
            {types.map((t) => (
              <button
                key={t.id}
                type="button"
                className={`chip${typeId === t.id ? ' is-active' : ''}`}
                onClick={() => selectType(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="calc__group">
          <p className="calc__label">Сроки</p>
          <div className="calc__options">
            {deadlines.map((d) => (
              <button
                key={d.id}
                type="button"
                className={`chip${deadlineId === d.id ? ' is-active' : ''}`}
                onClick={() => setDeadlineId(d.id)}
              >
                {d.label}
              </button>
            ))}
          </div>
        </div>

        {isLowTier && (
          <div className="calc__group">
            <p className="calc__label">Дополнительные опции</p>
            <div className="calc__options calc__options--stack">
              {addons.map((o) => (
                <label className="checkbox" key={o.id}>
                  <input
                    type="checkbox"
                    checked={selected.includes(o.id)}
                    onChange={() => toggleAddon(o.id)}
                  />
                  <span>
                    {o.label}{' '}
                    <span className="calc__addon-price">+{fmt(o.byn)} BYN</span>
                  </span>
                </label>
              ))}
            </div>
          </div>
        )}
      </div>

      <aside className="calc__result" aria-live="polite">
        <p className="calc__result-label">Предварительная оценка</p>
        <p className="calc__price">
          {fmt(result.min)} – {fmt(result.max)} BYN
        </p>
        <p className="calc__days">
          <span className="calc__days-num">{result.days}</span> рабочих дней
        </p>
        <p className="calc__note">
          {isLowTier
            ? 'Это базовая стоимость. Вы можете добавить опции выше, чтобы сайт приносил клиентов, а не просто существовал.'
            : 'Это ориентир. Точную смету зафиксируем после бесплатного брифа.'}
        </p>
        <a className="btn btn--gold calc__cta" href="/contacts/">
          Получить точную оценку
        </a>
      </aside>
    </div>
  );
}