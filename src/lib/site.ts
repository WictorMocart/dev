// Глобальная конфигурация сайта — единственная точка правды для метаданных и контактов.

export const site = {
  name: 'WEBCRAFT',
  descriptor: 'Цифровое ателье',
  legalName: 'WEBCRAFT Digital Atelier',
  url: 'https://webcraft.by',
  baseDescription:
    'Премиальное цифровое ателье из Гомеля. Проектируем и разрабатываем сайты, интерфейсы и мобильные приложения — цифровые впечатления, которые приносят бизнесу деньги.',
  keywords:
    'разработка сайтов, digital-агентство, ui/ux дизайн, мобильные приложения, e-commerce, гомель',
  locale: 'ru_RU',
  ogImage: '/og-cover.svg',

  // Контакты (реальные)
  phoneDisplay: '+375 25 666 94 09',
  phoneHref: 'tel:+375256669409',
  email: 'wiktormocart1856@gmail.com',
  emailHref: 'mailto:wiktormocart1856@gmail.com',
  telegramDisplay: '@Wiktormocart',
  telegramHref: 'https://t.me/Wiktormocart',
  address: 'Гомель, Беларусь',
  workTime: 'Пн–Пт · 10:00–19:00',

  socials: [
    { label: 'Telegram', href: 'https://t.me/Wiktormocart' },
    { label: 'Behance', href: 'https://www.behance.net/' },
    { label: 'Dribbble', href: 'https://dribbble.com/' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
  ],
} as const;

export const nav = [
  { label: 'Портфолио', href: '/work/' },
  { label: 'Услуги', href: '/services/' },
  { label: 'Процесс', href: '/process/' },
  { label: 'Журнал', href: '/journal/' },
  { label: 'Контакты', href: '/contacts/' },
] as const;

export type NavItem = (typeof nav)[number];