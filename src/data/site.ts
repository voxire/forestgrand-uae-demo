// Company facts, contacts and image sources for the demo.
// Every number here comes from forest-grand.ru (read 1 Dec 2026) or the two
// catalogs Forest Grand supplied. Anything unknown is a visible [placeholder].

export const LANGS = ['ar', 'en', 'ru'] as const; // Arabic first
export type Lang = (typeof LANGS)[number];
export type L10n = { en: string; ar: string; ru: string };

// Demo mode keeps every page out of search engines (meta robots + robots.txt).
// On Vercel set PUBLIC_DEMO=false for the real launch.
export const DEMO = import.meta.env.PUBLIC_DEMO !== 'false';

// Placeholders are rendered with a dashed underline so nobody mistakes them for facts.
export const UAE = {
  whatsappDisplay: '+971 [WhatsApp number]',
  whatsappNumber: '', // empty: wa.me opens WhatsApp and lets you pick the chat
  phone: '+971 [phone]',
  email: '[sales email]',
  emailHref: 'sales@example.com',
  address: {
    en: '[UAE office or showroom address]',
    ar: '[عنوان المكتب أو صالة العرض في الإمارات]',
    ru: '[адрес офиса или шоурума в ОАЭ]',
  },
  legalName: {
    en: '[UAE legal entity name]',
    ar: '[الاسم القانوني للشركة في الإمارات]',
    ru: '[юридическое название компании в ОАЭ]',
  },
  licence: { en: '[trade licence no.]', ar: '[رقم الرخصة التجارية]', ru: '[№ торговой лицензии]' },
  hours: {
    en: '[Working hours, Gulf time]',
    ar: '[ساعات العمل بتوقيت الخليج]',
    ru: '[часы работы по времени Залива]',
  },
};

export const HQ = {
  legal: { en: 'LLC "ForestGrand"', ar: 'شركة «فورست غراند» ذ.م.م', ru: 'ООО «Форестгранд»' },
  address: {
    en: '130 Krasnogvardeyskaya St., Spassk-Dalny, Primorsky Krai, 692238, Russia',
    ar: '130 شارع كراسنوغفارديسكايا، سباسك-دالني، إقليم بريمورسكي، 692238، روسيا',
    ru: '692238, Приморский край, г. Спасск-Дальний, ул. Красногвардейская, 130',
  },
  inn: '2510015431',
  ogrn: '1182536027662',
  phone: '+7 914 973 02 22',
  email: 'zakaz@forestdv.ru',
  web: 'forest-grand.ru',
};

// Trading-house contacts printed in both catalogs. Shown on the Russian contact page only.
export const TRADING_HOUSE = {
  email: 'tdneoforest@mail.ru',
  phones: ['+7 963 694 23 72', '+7 926 105 64 11'],
};

export const FACTS = {
  founded: 2018,
  forestHa: '500,000+',
  plots: 9,
  leaseYears: 49,
  harvestM3: '300,000',
  outputM3: '120,000+',
  siteHa: 19,
  staff: '400+',
  kilns: 40,
  kilnCapacity: '80–125',
  veneerLines: 4,
  sawShift: '150',
  precision: '±0.5',
  sidings: 3,
  wagons: 30,
  trucks: '50+',
  countries: 8,
  trees2024: '150,000+',
  minWholesale: 40,
};

// Images on forest-grand.ru, loaded from his own image server for the demo
// (decision 1 Dec 2026). Replace with local copies before launch.
const T = (path: string, w = 960) => `https://thb.tildacdn.com/${path.replace(/\/([^/]+)$/, `/-/resize/${w}x/$1`)}`;
export const SITE_IMG = {
  yard: T('tild3063-3031-4865-a531-383362636232/photo.jpg', 1200),
  plant: T('tild6563-3731-4162-a661-356235643764/_1.jpg', 1400),
  krafter: T('tild6630-3465-4739-b438-626262306538/photo.jpg'),
  artiglio: T('tild3831-6131-4365-b337-396638313935/artiglio.jpg'),
  sorting: T('tild3630-3239-4435-b931-333930633266/photo.jpg'),
  veneerLine: T('tild3664-3234-4337-a332-646463633231/_1.jpg'),
  kilns: T('tild3238-6335-4464-a633-643431616361/photo.jpg'),
  team: T('tild6565-3063-4135-b462-653035323035/mydbdACkFs1qvjJWSgSp.jpg', 1200),
  elena: T('tild3566-3964-4336-a133-303832323466/IMG_6940.JPG', 600),
  arman: T('tild3236-3135-4833-a666-623638616236/IMG_6941.JPG', 600),
  thermowood: T('tild6331-6338-4661-a238-663035346565/photo.jpg'),
  parquet: T('tild3337-3064-4334-b162-363165383666/photo.jpg'),
  beam: T('tild6431-3935-4564-b234-303030313635/photo.jpg'),
  unedged: T('tild3133-3862-4363-b764-663562643962/photo.jpg'),
  chips: T('tild3639-6235-4838-b263-313431653830/photo.jpg'),
  mouldings: T('tild3432-6663-4062-a634-336533663730/_.jpg'),
  badgePrimorye: T('tild6438-6561-4339-a663-303630333965/eb9ca27e-9eb7-4bc2-b.jpg', 240),
  badgeSpv: T('tild3737-3561-4662-b636-343232303632/sdelano-v-tor-i-spv-.jpg', 240),
  badgeProductivity: T('tild3130-3664-4136-b636-396535336563/project-rf.png', 240),
  video: 'https://kinescope.io/embed/soyU5XkaRwoeZPcpMjRCU7',
};

// Free-licence illustrative photos (Unsplash licence), loaded from Unsplash's image CDN.
// Always shown with an "Illustrative image" credit. Replace with real projects later.
const U = (id: string, w = 1800) => `https://images.unsplash.com/photo-${id}?w=${w}&q=78&auto=format&fit=crop`;
export const STOCK = {
  heroPool: U('1544984243-ec57ea16fe25', 2400),      // villa pool, wooden deck, sunset (no people)
  poolCabana: U('1790276319818-e2d881757d6b'),       // wooden deck with cabanas
  poolVilla: U('1793891546432-447229168584'),        // villa pool, wooden deck
  facade: U('1762758731376-2610b61a6104'),           // wood-clad building
  dining: U('1758448511421-debb41f3e621'),           // interior with wooden wall
  lobby: U('1758448500688-3ababa93fd67'),            // lobby, wood and marble
  atrium: U('1777465150940-561d5068cbdf'),           // hotel atrium with wood slats
  lattice: U('1760120351734-8ee702f60aee'),          // carved wooden lattice
  sauna: U('1713270176378-45fbf4a27099'),            // wooden sauna
  joinery: U('1659930087003-2d64e33181f7'),          // joiner marking a board
  floor: U('1787539386490-85a97302af03'),            // light wooden floor in sunlight
  planks: U('1515713519566-6f9bf3b4a07a'),           // horizontal planks texture
};
export const ILLUSTRATIVE: L10n = { en: 'Illustrative image · Unsplash', ar: 'صورة توضيحية · Unsplash', ru: 'Иллюстрация · Unsplash' };

export const EXPORT_COUNTRIES: L10n[] = [
  { en: 'Belarus', ar: 'بيلاروسيا', ru: 'Беларусь' },
  { en: 'Armenia', ar: 'أرمينيا', ru: 'Армения' },
  { en: 'Georgia', ar: 'جورجيا', ru: 'Грузия' },
  { en: 'China', ar: 'الصين', ru: 'Китай' },
  { en: 'Iran', ar: 'إيران', ru: 'Иран' },
  { en: 'Kazakhstan', ar: 'كازاخستان', ru: 'Казахстан' },
  { en: 'South Korea', ar: 'كوريا الجنوبية', ru: 'Южная Корея' },
  { en: 'Japan', ar: 'اليابان', ru: 'Япония' },
];

export const GCC_CITIES: { country: L10n; cities: L10n[] }[] = [
  {
    country: { en: 'United Arab Emirates', ar: 'الإمارات العربية المتحدة', ru: 'ОАЭ' },
    cities: [
      { en: 'Dubai', ar: 'دبي', ru: 'Дубай' },
      { en: 'Abu Dhabi', ar: 'أبوظبي', ru: 'Абу-Даби' },
      { en: 'Sharjah', ar: 'الشارقة', ru: 'Шарджа' },
      { en: 'Ajman', ar: 'عجمان', ru: 'Аджман' },
      { en: 'Ras Al Khaimah', ar: 'رأس الخيمة', ru: 'Рас-эль-Хайма' },
      { en: 'Fujairah', ar: 'الفجيرة', ru: 'Фуджейра' },
      { en: 'Umm Al Quwain', ar: 'أم القيوين', ru: 'Умм-эль-Кайвайн' },
      { en: 'Al Ain', ar: 'العين', ru: 'Эль-Айн' },
    ],
  },
  {
    country: { en: 'Saudi Arabia', ar: 'المملكة العربية السعودية', ru: 'Саудовская Аравия' },
    cities: [
      { en: 'Riyadh', ar: 'الرياض', ru: 'Эр-Рияд' },
      { en: 'Jeddah', ar: 'جدة', ru: 'Джидда' },
      { en: 'Dammam', ar: 'الدمام', ru: 'Даммам' },
    ],
  },
  { country: { en: 'Qatar', ar: 'قطر', ru: 'Катар' }, cities: [{ en: 'Doha', ar: 'الدوحة', ru: 'Доха' }] },
  {
    country: { en: 'Oman', ar: 'سلطنة عُمان', ru: 'Оман' },
    cities: [
      { en: 'Muscat', ar: 'مسقط', ru: 'Маскат' },
      { en: 'Sohar', ar: 'صحار', ru: 'Сохар' },
    ],
  },
  { country: { en: 'Kuwait', ar: 'الكويت', ru: 'Кувейт' }, cities: [{ en: 'Kuwait City', ar: 'مدينة الكويت', ru: 'Эль-Кувейт' }] },
  { country: { en: 'Bahrain', ar: 'البحرين', ru: 'Бахрейн' }, cities: [{ en: 'Manama', ar: 'المنامة', ru: 'Манама' }] },
];

export const PORTS: { name: L10n; country: L10n }[] = [
  { name: { en: 'Jebel Ali', ar: 'ميناء جبل علي', ru: 'Джебель-Али' }, country: { en: 'Dubai, UAE', ar: 'دبي، الإمارات', ru: 'Дубай, ОАЭ' } },
  { name: { en: 'Khalifa Port', ar: 'ميناء خليفة', ru: 'Порт Халифа' }, country: { en: 'Abu Dhabi, UAE', ar: 'أبوظبي، الإمارات', ru: 'Абу-Даби, ОАЭ' } },
  { name: { en: 'King Abdulaziz Port', ar: 'ميناء الملك عبدالعزيز', ru: 'Порт короля Абдул-Азиза' }, country: { en: 'Dammam, KSA', ar: 'الدمام، السعودية', ru: 'Даммам, КСА' } },
  { name: { en: 'Jeddah Islamic Port', ar: 'ميناء جدة الإسلامي', ru: 'Исламский порт Джидды' }, country: { en: 'Jeddah, KSA', ar: 'جدة، السعودية', ru: 'Джидда, КСА' } },
  { name: { en: 'Hamad Port', ar: 'ميناء حمد', ru: 'Порт Хамад' }, country: { en: 'Qatar', ar: 'قطر', ru: 'Катар' } },
  { name: { en: 'Sohar Port', ar: 'ميناء صحار', ru: 'Порт Сохар' }, country: { en: 'Oman', ar: 'عُمان', ru: 'Оман' } },
  { name: { en: 'Shuwaikh Port', ar: 'ميناء الشويخ', ru: 'Порт Шувайх' }, country: { en: 'Kuwait', ar: 'الكويت', ru: 'Кувейт' } },
  { name: { en: 'Khalifa Bin Salman Port', ar: 'ميناء خليفة بن سلمان', ru: 'Порт Халифа бин Салман' }, country: { en: 'Bahrain', ar: 'البحرين', ru: 'Бахрейн' } },
];
