// Глобальная конфигурация сайта — единственная точка правды для метаданных и контактов.

export const site = {
  name: 'WEBCRAFT',
  descriptor: 'Цифровое ателье',
  legalName: 'WEBCRAFT Digital Atelier',
  // Единственный канонический адрес сайта — всегда https и без www
  url: 'https://webcraft.by',
  homeTitle: 'WEBCRAFT — разработка сайтов и приложений в Гомеле',
  baseDescription:
    'Цифровое ателье WEBCRAFT в Гомеле: разработка сайтов, интернет-магазинов, мобильных приложений и UI/UX дизайн. Честная смета и реальные сроки.',
  keywords:
    'разработка сайтов Гомель, создание сайтов, интернет-магазин, мобильные приложения, ui/ux дизайн, веб-студия',
  locale: 'ru_RU',
  ogImage: '/og-cover.png',
  ogImageAlt: 'WEBCRAFT — цифровое ателье: сайты, интерфейсы, приложения',
  logo: '/icon-512.png',
  themeColor: '#121212',

  // Коды подтверждения прав в вебмастерах (вставьте значение content из мета-тега)
  verification: {
    google: '',
    yandex: '',
  },

  // Контакты (реальные)
  phoneDisplay: '+375 25 666 94 09',
  phoneE164: '+375256669409',
  phoneHref: 'tel:+375256669409',
  email: 'wiktormocart1856@gmail.com',
  emailHref: 'mailto:wiktormocart1856@gmail.com',
  telegramDisplay: '@Wiktormocart',
  telegramHref: 'https://t.me/Wiktormocart',
  city: 'Гомель',
  region: 'Гомельская область',
  country: 'BY',
  address: 'Гомель, Беларусь',
  workTime: 'Пн–Пт · 10:00–19:00',
  openingHours: { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '10:00', closes: '19:00' },

  // Только реальные профили — они же попадают в schema.org sameAs
  socials: [{ label: 'Telegram', href: 'https://t.me/Wiktormocart' }],
} as const;

/** Абсолютный https-адрес для пути внутри сайта */
export function absoluteUrl(path: string): string {
  return new URL(path, site.url).toString();
}

/** Идентификаторы сущностей schema.org для связывания в @graph */
export const schemaIds = {
  organization: `${site.url}/#organization`,
  website: `${site.url}/#website`,
} as const;

export const nav = [
  { label: 'Портфолио', href: '/work/' },
  { label: 'Услуги', href: '/services/' },
  { label: 'Процесс', href: '/process/' },
  { label: 'Журнал', href: '/journal/' },
  { label: 'Контакты', href: '/contacts/' },
] as const;

export type NavItem = (typeof nav)[number];