import type { Lang, L10n } from '../data/site';

export const tr = (v: L10n | undefined, lang: Lang): string => (v ? v[lang] ?? v.en : '');
export const dir = (lang: Lang) => (lang === 'ar' ? 'rtl' : 'ltr');
export const href = (lang: Lang, path = '') => `/${lang}/${path ? path.replace(/^\/|\/$/g, '') + '/' : ''}`;

export const LANG_LABEL: Record<Lang, string> = { en: 'EN', ar: 'عربي', ru: 'RU' };
export const LANG_NAME: Record<Lang, string> = { en: 'English', ar: 'العربية', ru: 'Русский' };

export const UI = {
  region: { en: 'Middle East', ar: 'الشرق الأوسط', ru: 'Ближний Восток' },
  classicTag: { en: 'logging and woodworking', ar: 'قطع الأخشاب وتصنيعها', ru: 'лесозаготовка и деревообработка' },
  tagline: { en: 'Your timber partner across the Gulf', ar: 'شريككم في الأخشاب في الخليج', ru: 'Ваш партнёр по древесине в странах Залива' },
  nav: {
    products: { en: 'Products', ar: 'المنتجات', ru: 'Продукция' },
    advisor: { en: 'Timber Advisor', ar: 'مستشار الأخشاب', ru: 'Помощник' },
    origin: { en: 'Forest to site', ar: 'من الغابة إلى الموقع', ru: 'От леса до объекта' },
    applications: { en: 'Applications', ar: 'الاستخدامات', ru: 'Применение' },
    delivery: { en: 'Delivery to the Gulf', ar: 'التوصيل إلى الخليج', ru: 'Доставка в Залив' },
    quality: { en: 'Quality', ar: 'الجودة', ru: 'Качество' },
    about: { en: 'About', ar: 'من نحن', ru: 'О компании' },
    contact: { en: 'Contact', ar: 'تواصل معنا', ru: 'Контакты' },
    quote: { en: 'Quote', ar: 'عرض السعر', ru: 'Запрос' },
    menu: { en: 'Menu', ar: 'القائمة', ru: 'Меню' },
    close: { en: 'Close', ar: 'إغلاق', ru: 'Закрыть' },
  },
  cta: {
    catalogue: { en: 'Explore the catalogue', ar: 'تصفّح الكتالوج', ru: 'Смотреть каталог' },
    advisor: { en: 'Ask the Timber Advisor', ar: 'اسأل مستشار الأخشاب', ru: 'Спросить помощника' },
    whatsapp: { en: 'Get a quote on WhatsApp', ar: 'اطلب عرض سعر عبر واتساب', ru: 'Запрос в WhatsApp' },
    whatsappShort: { en: 'WhatsApp', ar: 'واتساب', ru: 'WhatsApp' },
    addQuote: { en: 'Add to quote', ar: 'أضف إلى عرض السعر', ru: 'В запрос' },
    added: { en: 'Added to your quote', ar: 'أُضيف إلى طلب عرض السعر', ru: 'Добавлено в запрос' },
    viewQuote: { en: 'View quote', ar: 'عرض الطلب', ru: 'Открыть запрос' },
    details: { en: 'Details', ar: 'التفاصيل', ru: 'Подробнее' },
    call: { en: 'Call', ar: 'اتصال', ru: 'Позвонить' },
    specSheet: { en: 'Download spec sheet', ar: 'تنزيل ورقة المواصفات', ru: 'Скачать спецификацию' },
    priceList: { en: 'Request the price list', ar: 'اطلب قائمة الأسعار', ru: 'Запросить прайс-лист' },
    profile: { en: 'Company profile (PDF)', ar: 'ملف الشركة (PDF)', ru: 'Профиль компании (PDF)' },
    allProducts: { en: 'All products', ar: 'كل المنتجات', ru: 'Вся продукция' },
    learnMore: { en: 'Learn more', ar: 'اعرف المزيد', ru: 'Узнать больше' },
  },
  spec: {
    thickness: { en: 'Thickness, mm', ar: 'السماكة، مم', ru: 'Толщина, мм' },
    width: { en: 'Width, mm', ar: 'العرض، مم', ru: 'Ширина, мм' },
    length: { en: 'Length, mm', ar: 'الطول، مم', ru: 'Длина, мм' },
    grade: { en: 'Grade', ar: 'الدرجة', ru: 'Сорт' },
    moisture: { en: 'Moisture', ar: 'الرطوبة', ru: 'Влажность' },
    minQty: { en: 'Min. qty (per container)*', ar: 'الحد الأدنى (لكل حاوية)*', ru: 'Мин. объём (на контейнер)*' },
    finish: { en: 'Finish', ar: 'التشطيب', ru: 'Обработка' },
    species: { en: 'Species', ar: 'نوع الخشب', ru: 'Порода' },
    options: { en: 'Options', ar: 'خيارات', ru: 'Варианты' },
    custom: { en: 'Custom sizes on request', ar: 'مقاسات خاصة عند الطلب', ru: 'Нестандартные размеры под заказ' },
    kiln: { en: 'Kiln dried', ar: 'مجفف في الأفران', ru: 'Камерная сушка' },
    onRequest: { en: 'Specifications on request', ar: 'المواصفات عند الطلب', ru: 'Характеристики по запросу' },
    minNote: {
      en: '*As printed in the Forest Grand catalogue, per one shipping container. Unit to be confirmed.',
      ar: '*كما ورد في كتالوج فورست غراند، لكل حاوية شحن. الوحدة قيد التأكيد.',
      ru: '*Как в каталоге Forest Grand, на один контейнер. Единица уточняется.',
    },
  },
  placeholder: { en: 'To confirm', ar: 'قيد التأكيد', ru: 'Уточняется' },
  illustrative: { en: 'Illustration', ar: 'رسم توضيحي', ru: 'Иллюстрация' },
  arabicReview: { en: 'Arabic text for review by a native speaker', ar: 'النص العربي بانتظار مراجعة متحدث أصلي', ru: 'Арабский текст на проверке у носителя' },
  demoBadge: { en: 'Demo', ar: 'نسخة تجريبية', ru: 'Демо' },
  footer: {
    rights: { en: 'Forest Grand. Demo website prepared by Voxire Digital Solutions.', ar: 'فورست غراند. موقع تجريبي من إعداد فوكساير للحلول الرقمية.', ru: 'Forest Grand. Демо-сайт подготовлен Voxire Digital Solutions.' },
    parent: { en: 'Parent company', ar: 'الشركة الأم', ru: 'Головная компания' },
    uae: { en: 'In the UAE', ar: 'في الإمارات', ru: 'В ОАЭ' },
    explore: { en: 'Explore', ar: 'استكشف', ru: 'Разделы' },
    demo: { en: 'Demo tools', ar: 'أدوات العرض', ru: 'Демо-инструменты' },
    inbox: { en: 'Sales inbox preview', ar: 'معاينة صندوق المبيعات', ru: 'Входящие отдела продаж' },
    phase2: { en: 'Phase 2', ar: 'المرحلة الثانية', ru: 'Этап 2' },
  },
  look: {
    uae: { en: 'Middle East look', ar: 'هوية الشرق الأوسط', ru: 'Стиль «Ближний Восток»' },
    classic: { en: 'Classic Forest Grand', ar: 'فورست غراند الكلاسيكي', ru: 'Классический Forest Grand' },
    title: { en: 'Brand look', ar: 'الهوية البصرية', ru: 'Фирменный стиль' },
  },
  wa: {
    hello: { en: 'Hello Forest Grand, I found you on your website.', ar: 'مرحباً فورست غراند، وجدتكم عبر موقعكم.', ru: 'Здравствуйте, Forest Grand! Пишу с вашего сайта.' },
    about: { en: 'I am interested in', ar: 'أنا مهتم بـ', ru: 'Меня интересует' },
  },
  toast: {
    added: { en: 'Added to your quote', ar: 'أُضيف إلى طلبك', ru: 'Добавлено в запрос' },
  },
} as const;

export type UIKey = typeof UI;
