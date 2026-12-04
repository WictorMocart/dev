// Кейсы портфолио — история каждого проекта: задача → решение → результат.

export interface WorkCase {
  slug: string;
  url: string;
  title: string;
  client: string;
  category: string;
  year: number;
  services: string[];
  stack: string[];
  excerpt: string;
  task: string;
  solution: string;
  results: { value: string; label: string }[];
  cover: { from: string; to: string; accent: string };
}

export const workCategories = ['Все', 'Веб'] as const;

export const workCases: WorkCase[] = [
  {
    slug: 'icosmetologist',
    url: 'https://icosmetologist.by',
    title: 'ICOSMETOLOGIST',
    client: 'Косметология · Гомель',
    category: 'Веб',
    year: 2025,
    services: ['Веб-разработка', 'UI/UX Дизайн'],
    stack: ['Astro', 'TypeScript', 'SEO', 'Адаптивная вёрстка'],
    excerpt:
      'Сайт косметолога: услуги, прайс и запись on-line в спокойном интерфейсе, который вызывает доверие с первого экрана.',
    task: 'Создать сайт-визитку косметолога, который презентует услуги, цены и опыт специалиста и конвертирует посетителя в запись.',
    solution:
      'Спроектировали «тихий» визуальный язык с фокусом на услуги и доверие: крупная типографика, понятная структура, форма записи и быстрая загрузка.',
    results: [
      { value: 'Адаптив', label: 'все устройства' },
      { value: 'SEO', label: 'разметка и метатеги' },
      { value: 'Запись', label: 'форма on-line' },
    ],
    cover: { from: '#e6ddd0', to: '#c5a059', accent: '#a9843f' },
  },
  {
    slug: 'vdomeremont',
    url: 'https://vdomeremont.by',
    title: 'В ДОМЕ РЕМОНТ',
    client: 'Ремонт и отделка · Беларусь',
    category: 'Веб',
    year: 2025,
    services: ['Веб-разработка', 'UI/UX Дизайн'],
    stack: ['Astro', 'TypeScript', 'SEO', 'Адаптивная вёрстка'],
    excerpt:
      'Сайт компании по ремонту и отделке: каталог услуг, примеры работ и форма заявки — понятный путь от задачи до звонка.',
    task: 'Представить услуги по ремонту и отделке, показать примеры работ и довести посетителя до заявки.',
    solution:
      'Выстроили навигацию от услуг к примерам работ и форме заявки. Чёткая структура, адаптив и скорость делают сайт удобным с любого устройства.',
    results: [
      { value: 'Каталог', label: 'услуг и примеров' },
      { value: 'Заявка', label: 'форма обратной связи' },
      { value: 'Адаптив', label: 'мобильная версия' },
    ],
    cover: { from: '#33322f', to: '#7d7a72', accent: '#c5a059' },
  },
];

export function getWorkCase(slug: string): WorkCase | undefined {
  return workCases.find((c) => c.slug === slug);
}