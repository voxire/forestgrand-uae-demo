// Product catalogue. Specs are copied from Forest Grand's "Catalog of Timber Products"
// (page numbers in `src`). Items marked onRequest come from forest-grand.ru and have no
// published specs, so the demo shows "specifications on request" and invents nothing.
import { SITE_IMG, type L10n } from './site';

export type Cat = 'exterior' | 'interior' | 'boards' | 'veneer' | 'logs' | 'onrequest';
export type Use = 'outdoor' | 'indoor' | 'joinery' | 'construction' | 'industrial';
export type Species = 'spruce' | 'larch' | 'birch' | 'oak' | 'ash' | 'elm' | 'maple' | 'linden' | 'mixed';

export interface Product {
  slug: string;
  cat: Cat;
  species: Species[];
  name: L10n;
  short: L10n;
  bullets: { en: string[]; ar: string[]; ru: string[] };
  thickness?: string;
  width?: string;
  length?: string;
  grade?: string;
  moisture?: string;
  minQty?: string;
  finish?: L10n;
  options?: L10n;
  uses: Use[];
  tMin?: number;
  tMax?: number;
  gost?: boolean;
  onRequest?: boolean;
  featured?: boolean;
  img: string;
  gallery: string[];
  src: string;
}

export const CATS: Record<Cat, L10n> = {
  exterior: { en: 'Decking & facades', ar: 'الأرضيات الخارجية والواجهات', ru: 'Террасная доска и фасады' },
  interior: { en: 'Flooring & wall paneling', ar: 'الأرضيات وألواح الجدران', ru: 'Пол и вагонка' },
  boards: { en: 'Sawn & planed boards', ar: 'ألواح منشورة ومسحّجة', ru: 'Обрезная и строганая доска' },
  veneer: { en: 'Natural veneer', ar: 'القشرة الطبيعية', ru: 'Натуральный шпон' },
  logs: { en: 'Logs', ar: 'الجذوع', ru: 'Круглый лес' },
  onrequest: { en: 'More on request', ar: 'منتجات أخرى عند الطلب', ru: 'Другое по запросу' },
};

export const SPECIES: Record<Species, { name: L10n; latin: string; note: L10n }> = {
  spruce: {
    name: { en: 'Spruce', ar: 'التنوب', ru: 'Ель' },
    latin: 'Picea',
    note: { en: 'Light, fine-grained softwood; easy to stain and finish.', ar: 'خشب ليّن فاتح ناعم الألياف، سهل الصبغ والتشطيب.', ru: 'Светлая мелкослойная хвойная порода, легко тонируется.' },
  },
  larch: {
    name: { en: 'Larch', ar: 'اللاركس', ru: 'Лиственница' },
    latin: 'Larix',
    note: { en: 'Dense, resinous softwood; naturally resistant to rot and insects.', ar: 'خشب ليّن كثيف وراتنجي، مقاوم طبيعياً للتعفن والحشرات.', ru: 'Плотная смолистая порода, устойчива к гниению и насекомым.' },
  },
  birch: {
    name: { en: 'Birch', ar: 'البتولا', ru: 'Берёза' },
    latin: 'Betula',
    note: { en: 'Smooth hardwood with yellow and white tones.', ar: 'خشب صلب ناعم بدرجات صفراء وبيضاء.', ru: 'Гладкая лиственная порода жёлтых и белых тонов.' },
  },
  oak: {
    name: { en: 'Oak', ar: 'البلوط', ru: 'Дуб' },
    latin: 'Quercus mongolica',
    note: { en: 'Mongolian oak from the Far East; strong, long-lasting, prestigious grain.', ar: 'بلوط منغولي من الشرق الأقصى؛ قوي ومعمّر بعروق فاخرة.', ru: 'Монгольский дуб Дальнего Востока: прочный, долговечный, благородная текстура.' },
  },
  ash: {
    name: { en: 'Ash', ar: 'المُرّان', ru: 'Ясень' },
    latin: 'Fraxinus mandshurica',
    note: { en: 'Manchurian ash; elastic and shock-resistant with bold grain.', ar: 'مُرّان منشوري؛ مرن ومقاوم للصدمات بعروق بارزة.', ru: 'Ясень маньчжурский: упругий, ударостойкий, выразительная текстура.' },
  },
  elm: {
    name: { en: 'Elm', ar: 'الدردار', ru: 'Вяз (карагач)' },
    latin: 'Ulmus',
    note: { en: 'Tough interlocking grain that resists splitting.', ar: 'عروق متشابكة متينة تقاوم التشقق.', ru: 'Свилеватая прочная древесина, не раскалывается.' },
  },
  maple: {
    name: { en: 'Maple', ar: 'القيقب', ru: 'Клён' },
    latin: 'Acer',
    note: { en: 'Fine, even grain; popular for furniture and flooring.', ar: 'عروق ناعمة ومتجانسة؛ شائع في الأثاث والأرضيات.', ru: 'Ровная мелкая текстура для мебели и полов.' },
  },
  linden: {
    name: { en: 'Linden', ar: 'الزيزفون', ru: 'Липа' },
    latin: 'Tilia amurensis',
    note: { en: 'Amur linden; soft, warm and comfortable to touch.', ar: 'زيزفون أموري؛ ناعم ودافئ الملمس.', ru: 'Липа амурская: мягкая, тёплая на ощупь.' },
  },
  mixed: {
    name: { en: 'Various', ar: 'أنواع متعددة', ru: 'Разные породы' },
    latin: '',
    note: { en: 'Hardwood and softwood.', ar: 'أخشاب صلبة وليّنة.', ru: 'Лиственные и хвойные породы.' },
  },
};

export const USES: Record<Use, L10n> = {
  outdoor: { en: 'Outdoor', ar: 'خارجي', ru: 'Улица' },
  indoor: { en: 'Interiors', ar: 'داخلي', ru: 'Интерьер' },
  joinery: { en: 'Joinery & furniture', ar: 'النجارة والأثاث', ru: 'Столярка и мебель' },
  construction: { en: 'Construction', ar: 'البناء', ru: 'Строительство' },
  industrial: { en: 'Industrial', ar: 'صناعي', ru: 'Производство' },
};

const surfaced: L10n = { en: 'Surfaced', ar: 'مسطّح ومُنعَّم', ru: 'Строганая' };
const planed: L10n = { en: 'Planed, surfaced', ar: 'مسحّج ومُنعَّم', ru: 'Строганая, шлифованная' };
const profiled: L10n = { en: 'Profiled', ar: 'مُشكَّل', ru: 'Профилированная' };
const rotary: L10n = { en: 'Rotary cut', ar: 'قشر دوّار', ru: 'Лущёный' };
const larchOpt: L10n = { en: 'Larch also available', ar: 'متوفر أيضاً من اللاركس', ru: 'Есть из лиственницы' };

export const PRODUCTS: Product[] = [
  // ---------- Decking & facades ----------
  {
    slug: 'decking-board-larch', cat: 'exterior', species: ['larch'], featured: true,
    name: { en: 'Larch decking board', ar: 'لوح أرضيات خارجية من اللاركس', ru: 'Террасная доска, лиственница' },
    short: { en: 'Dense, naturally decay-resistant boards for terraces and facades.', ar: 'ألواح كثيفة مقاومة طبيعياً للتعفن للتراسات والواجهات.', ru: 'Плотная доска с природной стойкостью к гниению для террас и фасадов.' },
    bullets: {
      en: ['Naturally resistant to moisture and decay, made for outdoor use.', 'Dense structure gives a long service life, even under heavy loads.', 'Warm reddish tones for terraces and facades.'],
      ar: ['مقاوم طبيعياً للرطوبة والتعفن ومصمم للاستخدام الخارجي.', 'بنيته الكثيفة تمنحه عمراً طويلاً حتى تحت الأحمال الثقيلة.', 'درجات حمراء دافئة تناسب التراسات والواجهات.'],
      ru: ['Природная стойкость к влаге и гниению, для наружного применения.', 'Плотная структура: долгий срок службы даже под нагрузкой.', 'Тёплые красноватые оттенки для террас и фасадов.'],
    },
    thickness: '28', width: '140', length: '2000–4000', grade: 'AB/BC', finish: profiled,
    uses: ['outdoor'], tMin: 28, tMax: 28,
    img: '/img/cat/decking-larch.webp', gallery: ['/img/deck/thumb-decking.webp'], src: 'Catalog p.22',
  },
  {
    slug: 'decking-plank', cat: 'exterior', species: ['spruce', 'larch'],
    name: { en: 'Decking plank', ar: 'ألواح ممرات وتراسات', ru: 'Палубная доска' },
    short: { en: 'Spruce for value, larch for strength: terraces, pathways and outdoor areas.', ar: 'التنوب للقيمة واللاركس للمتانة: تراسات وممرات ومساحات خارجية.', ru: 'Ель: доступно, лиственница: прочно. Террасы, дорожки, зоны отдыха.' },
    bullets: {
      en: ['Spruce planks are light and affordable; larch adds strength and natural moisture resistance.', 'For terraces, pathways and outdoor leisure areas.', 'A warm natural wood texture outdoors.'],
      ar: ['ألواح التنوب خفيفة واقتصادية؛ واللاركس يضيف المتانة ومقاومة طبيعية للرطوبة.', 'للتراسات والممرات ومناطق الترفيه الخارجية.', 'ملمس خشبي طبيعي ودافئ في المساحات الخارجية.'],
      ru: ['Ель лёгкая и доступная, лиственница прочная и влагостойкая.', 'Для террас, дорожек и зон отдыха.', 'Тёплая натуральная фактура дерева.'],
    },
    thickness: '28', width: '90 / 120 / 140', length: '2000–4000', grade: 'AB/BC', finish: profiled,
    uses: ['outdoor'], tMin: 28, tMax: 28,
    img: '/img/deck/thumb-deckplank.webp', gallery: [], src: 'Catalog p.20',
  },
  {
    slug: 'decking-board-spruce', cat: 'exterior', species: ['spruce'],
    name: { en: 'Spruce decking board', ar: 'لوح أرضيات خارجية من التنوب', ru: 'Террасная доска, ель' },
    short: { en: 'Light, easy-to-install decking for shaded terraces; needs protective treatment.', ar: 'أرضيات خارجية خفيفة وسهلة التركيب للتراسات المظللة؛ تحتاج معالجة حماية.', ru: 'Лёгкая террасная доска для затенённых зон; нужна защитная обработка.' },
    bullets: {
      en: ['Lightweight and easy to install.', 'A clean, airy look in outdoor spaces.', 'Needs protective treatment against moisture for long outdoor life.'],
      ar: ['خفيف الوزن وسهل التركيب.', 'مظهر نظيف ومريح في المساحات الخارجية.', 'يحتاج إلى معالجة حماية من الرطوبة لعمر خارجي طويل.'],
      ru: ['Лёгкая и простая в монтаже.', 'Чистый светлый вид на открытом воздухе.', 'Для долгой службы нужна защита от влаги.'],
    },
    thickness: '28', width: '140', length: '2000–4000', grade: 'AB/BC', finish: profiled,
    uses: ['outdoor'], tMin: 28, tMax: 28,
    img: '/img/cat/decking-spruce.webp', gallery: [], src: 'Catalog p.21',
  },
  {
    slug: 'planken', cat: 'exterior', species: ['spruce', 'larch'], featured: true,
    name: { en: 'Planken facade boards', ar: 'ألواح واجهات «بلانكن»', ru: 'Планкен' },
    short: { en: 'Clean-lined cladding for modern, minimalist facades.', ar: 'تكسية بخطوط نظيفة للواجهات الحديثة والبسيطة.', ru: 'Фасадная доска для современных минималистичных фасадов.' },
    bullets: {
      en: ['Light and easy to handle, so installation is simple.', 'A natural light colour that suits modern design.', 'Spruce needs protective treatment outdoors; larch is also available.'],
      ar: ['خفيف وسهل المناولة، والتركيب بسيط.', 'لون فاتح طبيعي يناسب التصاميم الحديثة.', 'التنوب يحتاج معالجة حماية في الخارج؛ ومتوفر أيضاً من اللاركس.'],
      ru: ['Лёгкий, удобный в монтаже.', 'Натуральный светлый цвет для современного дизайна.', 'Ели нужна защита на улице; есть из лиственницы.'],
    },
    thickness: '20', width: '90–140', length: '2000–4000', grade: 'AB/BC', finish: profiled, options: larchOpt,
    uses: ['outdoor'], tMin: 20, tMax: 20,
    img: '/img/cat/planken.webp', gallery: ['/img/deck/thumb-planken.webp'], src: 'Catalog p.23',
  },
  {
    slug: 'rhombus-profile', cat: 'exterior', species: ['spruce', 'larch'],
    name: { en: 'Rhombus facade profile', ar: 'بروفايل واجهات معيّني', ru: 'Профиль «ромб»' },
    short: { en: 'Geometric facade profile that sheds rainwater and installs quickly.', ar: 'بروفايل هندسي للواجهات يصرف المياه ويُركّب بسرعة.', ru: 'Геометричный фасадный профиль, отводит воду, быстрый монтаж.' },
    bullets: {
      en: ['Widely used on modern facades.', 'Spruce is light and economical; larch adds durability and weather resistance.', 'The rhombus shape installs easily and keeps rainwater out.'],
      ar: ['شائع الاستخدام في الواجهات الحديثة.', 'التنوب خفيف واقتصادي؛ واللاركس أكثر متانة ومقاومة للطقس.', 'الشكل المعيّني سهل التركيب ويمنع تسرّب المياه.'],
      ru: ['Популярен на современных фасадах.', 'Ель экономична, лиственница долговечна и устойчива к погоде.', 'Форма «ромб» упрощает монтаж и отводит воду.'],
    },
    thickness: '20', width: '90–140', length: '2000–4000', grade: 'AB/BC', finish: profiled,
    uses: ['outdoor'], tMin: 20, tMax: 20,
    img: '/img/cat/rhombus.webp', gallery: [], src: 'Catalog p.19',
  },
  {
    slug: 'log-siding', cat: 'exterior', species: ['spruce', 'larch'],
    name: { en: 'Log siding', ar: 'تكسية بشكل جذوع', ru: 'Блок-хаус' },
    short: { en: 'The look of a traditional log house, lighter and easier to install.', ar: 'مظهر البيت الخشبي التقليدي بوزن أخف وتركيب أسهل.', ru: 'Вид бревенчатого дома, но легче и проще в монтаже.' },
    bullets: {
      en: ['Imitates a traditional log house while being lighter.', 'Light colour takes stain or paint easily.', 'Needs protective treatment for long outdoor use; larch also available.'],
      ar: ['يحاكي البيت الخشبي التقليدي بوزن أخف.', 'لونه الفاتح يتقبّل الصبغ أو الطلاء بسهولة.', 'يحتاج معالجة حماية للاستخدام الخارجي الطويل؛ متوفر من اللاركس.'],
      ru: ['Имитирует бревно, но легче.', 'Светлый цвет легко тонировать или красить.', 'Для улицы нужна защитная обработка; есть из лиственницы.'],
    },
    thickness: '20', width: '146 (138)', length: '2000–4000', grade: 'AB/BC', minQty: '40', finish: profiled, options: larchOpt,
    uses: ['outdoor', 'indoor'], tMin: 20, tMax: 20,
    img: '/img/deck/thumb-logsiding.webp', gallery: ['/img/cat/logsiding-texture.webp'], src: 'Catalog p.17',
  },
  // ---------- Flooring & paneling ----------
  {
    slug: 'larch-flooring-board', cat: 'interior', species: ['larch'], featured: true,
    name: { en: 'Larch flooring board', ar: 'لوح أرضيات من اللاركس', ru: 'Половая доска, лиственница' },
    short: { en: 'Hard-wearing solid floor with warm reddish tones.', ar: 'أرضية صلبة متينة بدرجات حمراء دافئة.', ru: 'Износостойкий массивный пол тёплых красноватых тонов.' },
    bullets: {
      en: ['Highly durable and wear-resistant, ideal for high-traffic areas.', 'Natural resin protects the wood from moisture and decay.', 'Warm reddish tones create a cosy, elegant interior.'],
      ar: ['متين جداً ومقاوم للتآكل، مثالي للمناطق كثيفة الحركة.', 'الراتنج الطبيعي يحمي الخشب من الرطوبة والتعفن.', 'درجات حمراء دافئة تمنح الداخل أناقة ودفئاً.'],
      ru: ['Очень прочная, подходит для мест с высокой проходимостью.', 'Природная смола защищает от влаги и гниения.', 'Тёплые оттенки создают уют.'],
    },
    thickness: '28', width: '90 / 120 / 140', length: '2000–4000', grade: 'AB/BC', minQty: '40', finish: profiled,
    uses: ['indoor'], tMin: 28, tMax: 28,
    img: '/img/cat/larch-flooring.webp', gallery: ['/img/deck/thumb-flooring.webp'], src: 'Catalog p.16',
  },
  {
    slug: 'spruce-flooring-board', cat: 'interior', species: ['spruce'],
    name: { en: 'Spruce flooring board', ar: 'لوح أرضيات من التنوب', ru: 'Половая доска, ель' },
    short: { en: 'Light, easy-to-install floor that brightens a room.', ar: 'أرضية فاتحة وسهلة التركيب تضيء المكان.', ru: 'Светлый пол, простой в укладке, визуально расширяет комнату.' },
    bullets: {
      en: ['Lightweight and easy to install for interiors.', 'Light natural colour brightens and enlarges a room.', 'Needs a protective finish against wear and moisture.'],
      ar: ['خفيف وسهل التركيب للمساحات الداخلية.', 'لونه الطبيعي الفاتح يضيء الغرفة ويوسّعها بصرياً.', 'يحتاج طبقة تشطيب واقية من التآكل والرطوبة.'],
      ru: ['Лёгкая, простая в укладке.', 'Светлый цвет расширяет пространство.', 'Нужно защитное покрытие от износа и влаги.'],
    },
    thickness: '28 / 35 / 45', width: '90 / 140', length: '200–4000', grade: 'AB/BC', minQty: '40', finish: profiled,
    uses: ['indoor'], tMin: 28, tMax: 45,
    img: '/img/cat/spruce-flooring.webp', gallery: [], src: 'Catalog p.15 (length printed as 200–4000)',
  },
  {
    slug: 'larch-wall-paneling', cat: 'interior', species: ['larch'],
    name: { en: 'Larch wall paneling', ar: 'ألواح جدران من اللاركس', ru: 'Вагонка, лиственница' },
    short: { en: 'Moisture-resistant paneling for interiors, spas and saunas.', ar: 'ألواح جدران مقاومة للرطوبة للداخل والسبا والساونا.', ru: 'Влагостойкая вагонка для интерьеров, спа и саун.' },
    bullets: {
      en: ['Naturally resistant to moisture: interiors and humid rooms such as saunas.', 'Dense structure for a long service life.', 'Golden to reddish tones; larch gets harder over time.'],
      ar: ['مقاوم طبيعياً للرطوبة: للداخل والغرف الرطبة مثل الساونا.', 'بنية كثيفة لعمر خدمة طويل.', 'درجات ذهبية إلى حمراء؛ ويزداد اللاركس صلابة مع الوقت.'],
      ru: ['Природная влагостойкость: интерьеры и влажные помещения, сауны.', 'Плотная структура, долгий срок службы.', 'Золотистые и красноватые тона; со временем становится твёрже.'],
    },
    grade: 'AB/BC', finish: profiled, onRequest: true,
    uses: ['indoor'],
    img: '/img/cat/larch-paneling.webp', gallery: ['/img/deck/thumb-paneling.webp'], src: 'Catalog p.14 (no size table)',
  },
  {
    slug: 'spruce-wall-paneling', cat: 'interior', species: ['spruce'],
    name: { en: 'Spruce wall paneling', ar: 'ألواح جدران من التنوب', ru: 'Вагонка, ель' },
    short: { en: 'Light tongue-and-groove paneling that makes rooms feel bigger.', ar: 'ألواح جدران فاتحة بنظام اللسان والمجرى تجعل الغرف أوسع.', ru: 'Светлая вагонка шип-паз, визуально увеличивает помещение.' },
    bullets: {
      en: ['Light and easy to install for interior design.', 'Natural light colour makes spaces feel bigger and fresher.', 'Needs protective treatment in humid or outdoor conditions.'],
      ar: ['خفيف وسهل التركيب في التصميم الداخلي.', 'اللون الطبيعي الفاتح يجعل المساحات أوسع وأكثر انتعاشاً.', 'يحتاج معالجة حماية في الأجواء الرطبة أو الخارجية.'],
      ru: ['Лёгкая, удобна в монтаже.', 'Светлый цвет делает пространство больше и свежее.', 'Во влажных и наружных условиях нужна защита.'],
    },
    thickness: '15', width: '96 (88)', length: '2000–4000', grade: 'AB/BC', minQty: '40', finish: profiled,
    uses: ['indoor'], tMin: 15, tMax: 15,
    img: '/img/cat/spruce-paneling.webp', gallery: [], src: 'Catalog p.13',
  },
  {
    slug: 'bench-wood', cat: 'interior', species: ['spruce', 'larch', 'linden'],
    name: { en: 'Bench wood', ar: 'خشب المقاعد', ru: 'Полок для бани' },
    short: { en: 'Boards for benches, saunas and frame-house interiors.', ar: 'ألواح للمقاعد والساونا والتشطيبات الداخلية.', ru: 'Доска для полков, саун и каркасного домостроения.' },
    bullets: {
      en: ['Spruce for carpentry, interior works and frame houses.', 'Light tone and fine grain give a clean, natural look.', 'Also supplied in larch (90/120/140) and linden (90/120).'],
      ar: ['التنوب لأعمال النجارة والتشطيبات الداخلية والبيوت الهيكلية.', 'لون فاتح وعروق ناعمة لمظهر طبيعي نظيف.', 'متوفر أيضاً من اللاركس (90/120/140) والزيزفون (90/120).'],
      ru: ['Ель для столярных и внутренних работ, каркасных домов.', 'Светлый тон и мелкая текстура.', 'Также из лиственницы (90/120/140) и липы (90/120).'],
    },
    thickness: '28', width: '90 / 120 / 140', length: '2000–4000', grade: 'AB/BC', finish: surfaced,
    uses: ['indoor', 'joinery'], tMin: 28, tMax: 28,
    img: '/img/cat/bench-wood.webp', gallery: ['/img/deck/thumb-bench.webp'], src: 'Catalog p.18',
  },
  // ---------- Boards ----------
  {
    slug: 'oak-planed-board', cat: 'boards', species: ['oak'], featured: true, gost: false,
    name: { en: 'Oak planed board', ar: 'لوح بلوط مسحّج', ru: 'Доска дубовая строганая' },
    short: { en: 'Kiln-dried Far East oak for joinery, doors and fine interiors.', ar: 'بلوط مجفف في الأفران من الشرق الأقصى للنجارة والأبواب والتشطيبات الفاخرة.', ru: 'Дуб камерной сушки для столярки, дверей и интерьеров.' },
    bullets: {
      en: ['One of the most durable hardwoods, valued for strength and longevity.', 'Dried to 8–12%: stable and ready for precise joinery.', 'Surfaced to show oak’s natural, prestigious grain.'],
      ar: ['من أكثر الأخشاب الصلبة متانة، يُقدَّر لقوته وطول عمره.', 'مجفف إلى 8–12%: ثابت وجاهز للنجارة الدقيقة.', 'سطح مُنعَّم يُظهر عروق البلوط الطبيعية الفاخرة.'],
      ru: ['Одна из самых прочных пород, ценится за долговечность.', 'Влажность 8–12%: стабильна для точной столярки.', 'Строганая поверхность раскрывает благородную текстуру.'],
    },
    thickness: '20–50', width: '100 / 150 / 200', length: '2000–4000', grade: 'AB/BC', moisture: '8–12%', minQty: '44', finish: planed,
    uses: ['joinery', 'indoor'], tMin: 20, tMax: 50,
    img: '/img/deck/oak-1.webp', gallery: ['/img/deck/oak-2.webp', '/img/cat/oak-texture.webp'], src: 'Catalog p.10; photos: company presentation',
  },
  {
    slug: 'ash-planed-board', cat: 'boards', species: ['ash'], featured: true,
    name: { en: 'Ash planed board', ar: 'لوح مُرّان مسحّج', ru: 'Доска ясеневая строганая' },
    short: { en: 'Elastic, shock-resistant hardwood with bold grain for furniture.', ar: 'خشب صلب مرن ومقاوم للصدمات بعروق بارزة للأثاث.', ru: 'Упругая ударостойкая порода с выразительной текстурой для мебели.' },
    bullets: {
      en: ['Prized for elasticity and shock resistance: furniture and sports equipment.', 'Dried to 8–12%: stable and ready for carpentry.', 'Surfaced to bring out ash’s bold grain.'],
      ar: ['يُقدَّر لمرونته ومقاومته للصدمات: للأثاث والمعدات الرياضية.', 'مجفف إلى 8–12%: ثابت وجاهز للنجارة.', 'سطح مُنعَّم يُبرز عروق المُرّان القوية.'],
      ru: ['Ценится за упругость: мебель и спортинвентарь.', 'Влажность 8–12%: готова к столярной обработке.', 'Строганая поверхность подчёркивает текстуру.'],
    },
    thickness: '20–50', width: '50–150', length: '2000+', grade: 'AB/BC', moisture: '8–12%', minQty: '36', finish: planed,
    uses: ['joinery', 'indoor'], tMin: 20, tMax: 50,
    img: '/img/deck/ash-1.webp', gallery: ['/img/deck/ash-3.webp', '/img/deck/ash-2.webp', '/img/cat/ash-board.webp'], src: 'Catalog p.11; photos: company presentation',
  },
  {
    slug: 'elm-edged-board', cat: 'boards', species: ['elm'],
    name: { en: 'Elm edged board', ar: 'لوح دردار مشذّب', ru: 'Доска обрезная, вяз' },
    short: { en: 'Interlocking grain that resists splitting; for carpentry and furniture.', ar: 'عروق متشابكة تقاوم التشقق؛ للنجارة والأثاث.', ru: 'Свилеватая древесина, не колется; для столярки и мебели.' },
    bullets: {
      en: ['Tough and flexible thanks to interlocking grain, so it resists splitting.', 'Dried to 8–12%: stable for carpentry and furniture.', 'Historically used for ship parts, furniture and decorative work.'],
      ar: ['متين ومرن بفضل العروق المتشابكة، فيقاوم التشقق.', 'مجفف إلى 8–12%: ثابت للنجارة والأثاث.', 'استُخدم تاريخياً في أجزاء السفن والأثاث والزخرفة.'],
      ru: ['Прочная и гибкая свилеватая древесина не раскалывается.', 'Влажность 8–12%: для столярки и мебели.', 'Традиционно для судовых деталей, мебели и декора.'],
    },
    thickness: '20–50', width: '50–150', length: '2000+', grade: 'AB/BC', moisture: '8–12%', minQty: '36', finish: surfaced,
    uses: ['joinery', 'indoor'], tMin: 20, tMax: 50,
    img: '/img/deck/elm-2.webp', gallery: ['/img/deck/elm-1.webp'], src: 'Catalog p.12; photos: company presentation',
  },
  {
    slug: 'maple-edged-board', cat: 'boards', species: ['maple'],
    name: { en: 'Maple edged board', ar: 'لوح قيقب مشذّب', ru: 'Доска обрезная, клён' },
    short: { en: 'Strong hardwood with fine, even grain for furniture and floors.', ar: 'خشب صلب قوي بعروق ناعمة متجانسة للأثاث والأرضيات.', ru: 'Прочная порода с ровной текстурой для мебели и полов.' },
    bullets: {
      en: ['Known for excellent strength and durability.', 'Fine, even grain: furniture and flooring.', 'Dried to 10–12%, light colour that stains easily.'],
      ar: ['معروف بقوته ومتانته الممتازة.', 'عروق ناعمة متجانسة: للأثاث والأرضيات.', 'مجفف إلى 10–12%، لونه فاتح ويتقبل الصبغ بسهولة.'],
      ru: ['Отличная прочность и долговечность.', 'Ровная текстура: мебель и полы.', 'Влажность 10–12%, светлый цвет легко тонируется.'],
    },
    thickness: '20–50', width: '50–200', length: '900–4000', grade: 'AB/BC', moisture: '10–12%', minQty: '36', finish: surfaced,
    uses: ['joinery', 'indoor'], tMin: 20, tMax: 50,
    img: '/img/deck/thumb-edged.webp', gallery: [], src: 'Catalog p.9 (catalog image: edged boards)',
  },
  {
    slug: 'birch-edged-board', cat: 'boards', species: ['birch'],
    name: { en: 'Birch edged board', ar: 'لوح بتولا مشذّب', ru: 'Доска обрезная, берёза' },
    short: { en: 'Yellow and white mix, dried to 8–10% for interiors and joinery.', ar: 'مزيج أصفر وأبيض مجفف إلى 8–10% للداخل والنجارة.', ru: 'Микс жёлтой и белой, сушка 8–10% для интерьеров и столярки.' },
    bullets: {
      en: ['Yellow and white tones create a natural contrast.', 'Dried to 8–10%: stable and ready for precise joinery.', 'Smooth surface and fine texture for interior finishing.'],
      ar: ['درجات صفراء وبيضاء تخلق تبايناً طبيعياً.', 'مجفف إلى 8–10%: ثابت وجاهز للنجارة الدقيقة.', 'سطح أملس وملمس ناعم للتشطيبات الداخلية.'],
      ru: ['Жёлтые и белые тона дают природный контраст.', 'Влажность 8–10%: для точной столярки.', 'Гладкая поверхность для внутренней отделки.'],
    },
    thickness: '20', width: '110–150', length: '600+', grade: 'AB/BC', moisture: '8–10%', finish: surfaced,
    uses: ['joinery', 'indoor'], tMin: 20, tMax: 20,
    img: '/img/cat/birch-board.webp', gallery: [], src: 'Catalog p.7',
  },
  {
    slug: 'larch-edged-board', cat: 'boards', species: ['larch'],
    name: { en: 'Larch edged board', ar: 'لوح لاركس مشذّب', ru: 'Доска обрезная, лиственница' },
    short: { en: 'Durable, rot-resistant softwood for outdoor construction.', ar: 'خشب ليّن متين مقاوم للتعفن للإنشاءات الخارجية.', ru: 'Прочная, стойкая к гниению доска для наружного строительства.' },
    bullets: {
      en: ['One of the most durable softwoods, naturally resistant to rot and insects.', 'Dried to 12–16%: stable for outdoor construction.', 'Surfaced to show a smooth, elegant grain.'],
      ar: ['من أكثر الأخشاب الليّنة متانة، مقاوم طبيعياً للتعفن والحشرات.', 'مجفف إلى 12–16%: ثابت للإنشاءات الخارجية.', 'سطح مُنعَّم يُظهر عروقاً ناعمة أنيقة.'],
      ru: ['Одна из самых прочных хвойных пород, стойкая к гниению и насекомым.', 'Влажность 12–16%: для наружного строительства.', 'Строганая поверхность, красивая текстура.'],
    },
    thickness: '20–50', width: '100 / 150 / 200', length: '2000–4000', grade: 'AB/BC', moisture: '12–16%', minQty: '44', finish: surfaced, gost: true,
    uses: ['construction', 'outdoor'], tMin: 20, tMax: 50,
    img: '/img/cat/larch-board.webp', gallery: [], src: 'Catalog p.8',
  },
  {
    slug: 'spruce-edged-board', cat: 'boards', species: ['spruce'], featured: true,
    name: { en: 'Spruce edged board', ar: 'لوح تنوب مشذّب', ru: 'Доска обрезная, ель' },
    short: { en: 'Light yet strong boards for construction and interior finishing.', ar: 'ألواح خفيفة وقوية للبناء والتشطيبات الداخلية.', ru: 'Лёгкая и прочная доска для стройки и отделки.' },
    bullets: {
      en: ['Lightweight yet strong: construction and interior finishing.', 'Dried to 12–14%: stable and less prone to warping.', 'Light, fine grain that stains and finishes easily.'],
      ar: ['خفيف وقوي: للبناء والتشطيبات الداخلية.', 'مجفف إلى 12–14%: ثابت وأقل عرضة للالتواء.', 'عروق ناعمة فاتحة سهلة الصبغ والتشطيب.'],
      ru: ['Лёгкая и прочная: стройка и отделка.', 'Влажность 12–14%: стабильна, меньше коробится.', 'Светлая мелкая текстура, легко тонируется.'],
    },
    thickness: '20–50', width: '100 / 150 / 200', length: '2000–4000', grade: 'AB/BC', moisture: '12–14%', minQty: '44', finish: surfaced, gost: true,
    uses: ['construction', 'indoor'], tMin: 20, tMax: 50,
    img: '/img/deck/spruce-1.webp', gallery: ['/img/deck/spruce-moisture.webp', '/img/deck/spruce-3.webp', '/img/cat/spruce-board.webp'], src: 'Catalog p.6; photos: company presentation',
  },
  {
    slug: 'custom-profiled', cat: 'boards', species: ['spruce', 'larch'],
    name: { en: 'Custom profiled timber', ar: 'أخشاب مُشكَّلة حسب الطلب', ru: 'Погонаж по чертежам заказчика' },
    short: { en: 'Profiles made to your drawing for construction, cladding or decor.', ar: 'بروفايلات تُصنع حسب رسوماتكم للبناء أو التكسية أو الديكور.', ru: 'Профили по вашему чертежу для стройки, облицовки и декора.' },
    bullets: {
      en: ['Made in spruce or larch to the customer’s specification.', 'Spruce is light and economical; larch is durable and moisture resistant.', 'Custom profiling for construction, cladding or decorative use.'],
      ar: ['يُصنع من التنوب أو اللاركس حسب مواصفات العميل.', 'التنوب خفيف واقتصادي؛ واللاركس متين ومقاوم للرطوبة.', 'تشكيل خاص للبناء أو التكسية أو الديكور.'],
      ru: ['Из ели или лиственницы по спецификации заказчика.', 'Ель экономична, лиственница долговечна и влагостойка.', 'Для строительства, облицовки и декора.'],
    },
    thickness: '20–45', width: '90 / 120 / 140', length: '600+', grade: 'AB/BC', minQty: '40', finish: profiled,
    uses: ['construction', 'indoor', 'outdoor'], tMin: 20, tMax: 45,
    img: '/img/deck/profiled-2.webp', gallery: ['/img/deck/profiled-1.webp'], src: 'Catalog p.24; photos: company presentation',
  },
  // ---------- Veneer ----------
  {
    slug: 'oak-veneer', cat: 'veneer', species: ['oak'], featured: true,
    name: { en: 'Oak natural veneer', ar: 'قشرة بلوط طبيعية', ru: 'Шпон дуба' },
    short: { en: 'Rotary-cut oak veneer, 0.6 mm, for doors, panels and furniture.', ar: 'قشرة بلوط بالقشر الدوّار بسماكة 0.6 مم للأبواب والألواح والأثاث.', ru: 'Лущёный шпон дуба 0,6 мм для дверей, панелей и мебели.' },
    bullets: {
      en: ['Rotary cut from our own Far East oak.', 'For door, panel and furniture factories.', 'Grade AB/BC.'],
      ar: ['قشر دوّار من بلوط غاباتنا في الشرق الأقصى.', 'لمصانع الأبواب والألواح والأثاث.', 'الدرجة AB/BC.'],
      ru: ['Лущение из собственного дальневосточного дуба.', 'Для производств дверей, панелей и мебели.', 'Сорт AB/BC.'],
    },
    thickness: '0.6', grade: 'AB/BC', finish: rotary,
    uses: ['industrial', 'joinery'], tMin: 0.6, tMax: 0.6,
    img: '/img/deck/oak-veneer-real.webp', gallery: ['/img/cat/oak-veneer.webp'], src: 'Catalog p.26; photo: company presentation',
  },
  {
    slug: 'ash-veneer', cat: 'veneer', species: ['ash'],
    name: { en: 'Ash natural veneer', ar: 'قشرة مُرّان طبيعية', ru: 'Шпон ясеня' },
    short: { en: 'Bold, contrasting grain that takes stain well. 0.5–0.6 mm.', ar: 'عروق قوية متباينة تتقبل الصبغ جيداً. 0.5–0.6 مم.', ru: 'Выразительная текстура, хорошо тонируется. 0,5–0,6 мм.' },
    bullets: {
      en: ['Rotary-cut ash shows bold, contrasting grain.', 'Tough and elastic: furniture and interior design.', 'Light colour accepts a wide range of stains.'],
      ar: ['المُرّان بالقشر الدوّار يُظهر عروقاً قوية متباينة.', 'متين ومرن: للأثاث والتصميم الداخلي.', 'لونه الفاتح يتقبل تشكيلة واسعة من الصبغات.'],
      ru: ['Лущёный ясень: контрастная текстура.', 'Прочный и упругий: мебель и интерьер.', 'Светлый цвет хорошо принимает морилку.'],
    },
    thickness: '0.5–0.6', grade: 'AB/BC', finish: rotary,
    uses: ['industrial', 'joinery'], tMin: 0.5, tMax: 0.6,
    img: '/img/deck/ash-veneer-real.webp', gallery: ['/img/cat/ash-veneer.webp'], src: 'Catalog p.27; photo: company presentation',
  },
  {
    slug: 'elm-veneer', cat: 'veneer', species: ['elm'],
    name: { en: 'Elm natural veneer', ar: 'قشرة دردار طبيعية', ru: 'Шпон вяза' },
    short: { en: 'Swirling grain and warm brown tones. 0.5–0.6 mm.', ar: 'عروق ملتفّة ودرجات بنية دافئة. 0.5–0.6 مم.', ru: 'Узорчатая текстура и тёплые коричневые тона. 0,5–0,6 мм.' },
    bullets: {
      en: ['Rotary cut to reveal elm’s swirling grain.', 'Tough and decorative: furniture and interior paneling.', 'Warm brown tones add texture to surfaces.'],
      ar: ['قشر دوّار يكشف عروق الدردار الملتفّة.', 'متين وزخرفي: للأثاث وألواح الجدران الداخلية.', 'درجات بنية دافئة تضيف ملمساً للأسطح.'],
      ru: ['Лущение раскрывает узор вяза.', 'Прочный и декоративный: мебель и панели.', 'Тёплые коричневые тона.'],
    },
    thickness: '0.5–0.6', grade: 'AB/BC', finish: rotary,
    uses: ['industrial', 'joinery'], tMin: 0.5, tMax: 0.6,
    img: '/img/deck/thumb-veneer.webp', gallery: ['/img/cat/elm-leaves.webp'], src: 'Catalog p.28 (catalog image: veneer)',
  },
  // ---------- Logs ----------
  {
    slug: 'birch-raw-log', cat: 'logs', species: ['birch'],
    name: { en: 'Birch raw logs', ar: 'جذوع البتولا الخام', ru: 'Берёзовый пиловочник' },
    short: { en: 'Light, fine-textured logs for veneer and plywood production.', ar: 'جذوع فاتحة ناعمة الملمس لإنتاج القشرة والخشب الرقائقي.', ru: 'Светлое мелкослойное сырьё для шпона и фанеры.' },
    bullets: {
      en: ['Light colour and fine texture: ideal for veneer and plywood.', 'Flexible yet strong, widely used in furniture and interiors.', 'Grade AB/BC.'],
      ar: ['لون فاتح وملمس ناعم: مثالي للقشرة والخشب الرقائقي.', 'مرن وقوي، شائع في الأثاث والتصميم الداخلي.', 'الدرجة AB/BC.'],
      ru: ['Светлый цвет и мелкая текстура: шпон и фанера.', 'Гибкая и прочная древесина для мебели.', 'Сорт AB/BC.'],
    },
    grade: 'AB/BC',
    uses: ['industrial'],
    img: '/img/deck/birch-logs-1.webp', gallery: ['/img/deck/birch-logs-2.webp', '/img/cat/birch-logs.webp'], src: 'Catalog p.25; photos: company presentation',
  },
  // ---------- On request (listed on forest-grand.ru, no published specs) ----------
  {
    slug: 'thermowood', cat: 'onrequest', species: ['mixed'], onRequest: true, featured: true,
    name: { en: 'Thermowood', ar: 'الخشب المعالج حرارياً', ru: 'Термодревесина' },
    short: { en: 'Thermally modified timber for decks, cladding and pool surrounds. Specifications on request.', ar: 'خشب معدَّل حرارياً للأرضيات الخارجية والتكسيات ومحيط المسابح. المواصفات عند الطلب.', ru: 'Термомодифицированная древесина для террас, фасадов и бассейнов. Характеристики по запросу.' },
    bullets: {
      en: ['Listed in the Forest Grand range.', 'Species, sizes and treatment class are confirmed with your quote.', 'Ask the Timber Advisor whether it suits your project.'],
      ar: ['ضمن تشكيلة فورست غراند.', 'النوع والمقاسات ودرجة المعالجة تُؤكَّد مع عرض السعر.', 'اسأل مستشار الأخشاب إن كان مناسباً لمشروعك.'],
      ru: ['Входит в ассортимент Forest Grand.', 'Порода, размеры и класс обработки уточняются в КП.', 'Спросите помощника, подходит ли она вашему проекту.'],
    },
    uses: ['outdoor', 'indoor'],
    img: SITE_IMG.thermowood, gallery: [], src: 'forest-grand.ru product list',
  },
  {
    slug: 'parquet-flooring', cat: 'onrequest', species: ['mixed'], onRequest: true,
    name: { en: 'Parquet / engineered flooring', ar: 'باركيه وأرضيات هندسية', ru: 'Паркетная доска' },
    short: { en: 'Parquet boards for villas, apartments and hotels. Specifications on request.', ar: 'ألواح باركيه للفلل والشقق والفنادق. المواصفات عند الطلب.', ru: 'Паркетная доска для вилл, квартир и отелей. Характеристики по запросу.' },
    bullets: {
      en: ['Listed in the Forest Grand range.', 'Species, construction and finishes are confirmed with your quote.', 'Pairs with our oak and ash veneer production.'],
      ar: ['ضمن تشكيلة فورست غراند.', 'النوع والتركيب والتشطيبات تُؤكَّد مع عرض السعر.', 'يتكامل مع إنتاجنا لقشرة البلوط والمُرّان.'],
      ru: ['Входит в ассортимент Forest Grand.', 'Порода, конструкция и покрытие уточняются в КП.', 'Сочетается с нашим шпоном дуба и ясеня.'],
    },
    uses: ['indoor'],
    img: SITE_IMG.parquet, gallery: [], src: 'forest-grand.ru product list',
  },
  {
    slug: 'beams', cat: 'onrequest', species: ['mixed'], onRequest: true,
    name: { en: 'Beams', ar: 'العوارض الخشبية', ru: 'Брус' },
    short: { en: 'Squared timber for structures, roofs and pergolas. Sizes on request.', ar: 'أخشاب مربعة للهياكل والأسقف والبرجولات. المقاسات عند الطلب.', ru: 'Брус для конструкций, кровли и пергол. Размеры по запросу.' },
    bullets: {
      en: ['Listed in the Forest Grand range.', 'Made to your sections, moisture and grade.', 'Natural moisture or kiln dried.'],
      ar: ['ضمن تشكيلة فورست غراند.', 'يُصنع حسب المقاطع والرطوبة والدرجة المطلوبة.', 'برطوبة طبيعية أو مجفف في الأفران.'],
      ru: ['Входит в ассортимент Forest Grand.', 'Сечение, влажность и сорт под заказ.', 'Естественной влажности или камерной сушки.'],
    },
    uses: ['construction', 'outdoor'],
    img: SITE_IMG.beam, gallery: [], src: 'forest-grand.ru product list',
  },
  {
    slug: 'unedged-board', cat: 'onrequest', species: ['mixed'], onRequest: true,
    name: { en: 'Unedged (live-edge) boards', ar: 'ألواح غير مشذّبة (بحافة طبيعية)', ru: 'Необрезная доска' },
    short: { en: 'Boards with natural edges for furniture makers and re-sawing.', ar: 'ألواح بحواف طبيعية لصانعي الأثاث وإعادة النشر.', ru: 'Доска с естественной кромкой для мебельщиков и распиловки.' },
    bullets: {
      en: ['Listed in the Forest Grand range.', 'Hardwood and softwood.', 'Sizes and grades on request.'],
      ar: ['ضمن تشكيلة فورست غراند.', 'أخشاب صلبة وليّنة.', 'المقاسات والدرجات عند الطلب.'],
      ru: ['Входит в ассортимент Forest Grand.', 'Лиственные и хвойные породы.', 'Размеры и сорт по запросу.'],
    },
    uses: ['joinery', 'industrial'],
    img: SITE_IMG.unedged, gallery: [], src: 'forest-grand.ru product list',
  },
  {
    slug: 'mouldings', cat: 'onrequest', species: ['mixed'], onRequest: true,
    name: { en: 'Mouldings', ar: 'الحليات الخشبية', ru: 'Погонаж' },
    short: { en: 'Skirting, architraves and trims for fit-out. Profiles on request.', ar: 'وزرات وإطارات وحليات للتشطيبات. البروفايلات عند الطلب.', ru: 'Плинтус, наличники и раскладки. Профили по запросу.' },
    bullets: {
      en: ['Listed in the Forest Grand range.', 'Made on our own moulding machines.', 'Profiles to your drawing.'],
      ar: ['ضمن تشكيلة فورست غراند.', 'تُصنع على آلات التشكيل الخاصة بنا.', 'بروفايلات حسب رسوماتكم.'],
      ru: ['Входит в ассортимент Forest Grand.', 'Собственные строгальные станки.', 'Профили по вашим чертежам.'],
    },
    uses: ['indoor', 'joinery'],
    img: SITE_IMG.mouldings, gallery: [], src: 'forest-grand.ru product list',
  },
  {
    slug: 'wood-chips', cat: 'onrequest', species: ['mixed'], onRequest: true,
    name: { en: 'Wood chips', ar: 'رقائق الخشب', ru: 'Щепа' },
    short: { en: 'By-product of our near-zero-waste processing. On request.', ar: 'منتج ثانوي من معالجتنا شبه الخالية من الهدر. عند الطلب.', ru: 'Побочный продукт почти безотходной переработки. По запросу.' },
    bullets: {
      en: ['Listed in the Forest Grand range.', 'Biomass and landscaping uses.', 'Volumes on request.'],
      ar: ['ضمن تشكيلة فورست غراند.', 'للكتلة الحيوية وتنسيق الحدائق.', 'الكميات عند الطلب.'],
      ru: ['Входит в ассортимент Forest Grand.', 'Биотопливо и ландшафт.', 'Объёмы по запросу.'],
    },
    uses: ['industrial'],
    img: SITE_IMG.chips, gallery: [], src: 'forest-grand.ru product list',
  },
];

export const bySlug = (s: string) => PRODUCTS.find((p) => p.slug === s)!;

// Honest Gulf-climate notes, picked by product. Shown on product pages and by the advisor.
export function gulfNote(p: Product): L10n {
  if (p.slug === 'thermowood')
    return {
      en: 'Thermal modification lowers moisture uptake and improves dimensional stability, which helps in humid coastal air. In strong Gulf sun it still greys without a UV-protective oil, so plan maintenance. Exact specs come with your quote.',
      ar: 'المعالجة الحرارية تقلل امتصاص الرطوبة وتحسّن ثبات الأبعاد، وهذا مفيد في الهواء الساحلي الرطب. ومع شمس الخليج القوية يتحول لونه إلى الرمادي ما لم يُعالج بزيت واقٍ من الأشعة، لذا خطّطوا للصيانة. المواصفات الدقيقة تُرسل مع عرض السعر.',
      ru: 'Термообработка снижает влагопоглощение и повышает стабильность размеров, что важно во влажном прибрежном климате. Под сильным солнцем Залива без УФ-масла древесина сереет, нужен уход. Точные характеристики будут в КП.',
    };
  if (p.cat === 'exterior' && p.species.includes('larch') && !p.species.includes('spruce'))
    return {
      en: 'Larch’s natural resin and density are why it is chosen for decks and facades. Under Gulf sun it weathers to silver-grey unless oiled with UV protection; use a ventilated substructure and stainless fixings around pools.',
      ar: 'الراتنج الطبيعي والكثافة هما سبب اختيار اللاركس للأرضيات الخارجية والواجهات. تحت شمس الخليج يتحول إلى لون رمادي فضي ما لم يُدهن بزيت واقٍ من الأشعة؛ استخدموا هيكلاً سفلياً مهوّى ومثبتات من الفولاذ المقاوم للصدأ حول المسابح.',
      ru: 'Лиственницу выбирают для террас и фасадов за смолистость и плотность. Под солнцем Залива без УФ-масла она сереет; нужна проветриваемая подсистема и нержавеющий крепёж у бассейнов.',
    };
  if (p.cat === 'exterior')
    return {
      en: 'Our catalogue is clear: spruce needs protective treatment outdoors. In the Gulf, use it for shaded areas, pergolas and painted or treated cladding, or choose the larch version for full sun.',
      ar: 'كتالوجنا واضح: التنوب يحتاج معالجة حماية في الخارج. في الخليج استخدموه للمناطق المظللة والبرجولات والتكسيات المطلية أو المعالجة، أو اختاروا نسخة اللاركس للشمس المباشرة.',
      ru: 'Как указано в каталоге, ели на улице нужна защитная обработка. В Заливе: тень, перголы, окрашенный фасад; для открытого солнца выбирайте лиственницу.',
    };
  if (p.cat === 'veneer' || p.cat === 'logs')
    return {
      en: 'Industrial raw material for UAE and GCC panel, door and furniture factories. Shipped in containers; packing and documents are confirmed with each quote.',
      ar: 'مادة خام صناعية لمصانع الألواح والأبواب والأثاث في الإمارات والخليج. تُشحن في حاويات، ويُؤكَّد التغليف والمستندات مع كل عرض سعر.',
      ru: 'Сырьё для производств панелей, дверей и мебели в ОАЭ и странах Залива. Отгрузка в контейнерах; упаковка и документы уточняются в КП.',
    };
  return {
    en: 'Kiln-dried timber suits air-conditioned Gulf interiors. Let boards acclimatise on site before installation, and seal end grain on long runs.',
    ar: 'الخشب المجفف في الأفران يناسب المساحات الداخلية المكيّفة في الخليج. اتركوا الألواح تتأقلم في الموقع قبل التركيب، وأغلقوا أطراف الألياف في الأطوال الكبيرة.',
    ru: 'Древесина камерной сушки подходит для кондиционируемых интерьеров. Перед монтажом дайте доске акклиматизироваться и защитите торцы.',
  };
}
