// Scripted Timber Advisor content (EN / AR / RU). The demo runs on these answers;
// the live version would use an AI model grounded on the same catalogue and rules.
import type { L10n, Lang } from './site';

type Opt = { k: string; l: L10n };
export const ADV = {
  name: { en: 'Forest Grand Timber Advisor', ar: 'مستشار الأخشاب من فورست غراند', ru: 'Помощник Forest Grand по древесине' },
  status: { en: 'Replies instantly · EN · عربي · RU', ar: 'يرد فوراً · عربي · EN · RU', ru: 'Отвечает сразу · RU · EN · عربي' },
  hello: {
    en: 'Hello, I am the Forest Grand Timber Advisor. I will help you choose the right timber for your project in the Gulf and prepare a quote. What are you building?',
    ar: 'مرحباً، أنا مستشار الأخشاب من فورست غراند. سأساعدك في اختيار الخشب المناسب لمشروعك في الخليج وتجهيز عرض السعر. ماذا تبني؟',
    ru: 'Здравствуйте! Я помощник Forest Grand. Помогу подобрать древесину для вашего проекта в странах Залива и подготовить запрос. Что вы строите?',
  },
  projects: [
    { k: 'decking', l: { en: 'Deck or pool surround', ar: 'تراس أو محيط مسبح', ru: 'Терраса или бассейн' } },
    { k: 'facade', l: { en: 'Facade or cladding', ar: 'واجهة أو تكسية', ru: 'Фасад или облицовка' } },
    { k: 'flooring', l: { en: 'Flooring', ar: 'أرضيات داخلية', ru: 'Пол' } },
    { k: 'paneling', l: { en: 'Wall paneling, spa or sauna', ar: 'ألواح جدران أو سبا أو ساونا', ru: 'Вагонка, спа или сауна' } },
    { k: 'joinery', l: { en: 'Joinery and furniture', ar: 'نجارة وأثاث', ru: 'Столярка и мебель' } },
    { k: 'construction', l: { en: 'Construction or formwork', ar: 'بناء أو قوالب صب', ru: 'Стройка или опалубка' } },
    { k: 'factory', l: { en: 'Factory raw material (veneer, logs)', ar: 'مواد خام للمصانع (قشرة، جذوع)', ru: 'Сырьё для производства (шпон, кругляк)' } },
  ] as Opt[],
  askSetting: {
    decking: { en: 'Good choice. Where will the deck be?', ar: 'اختيار جيد. أين سيكون التراس؟', ru: 'Хорошо. Где будет терраса?' },
    facade: { en: 'Where will the cladding face?', ar: 'ما هي ظروف الواجهة؟', ru: 'В каких условиях будет фасад?' },
    flooring: { en: 'What kind of room is it?', ar: 'ما نوع المكان؟', ru: 'Что это за помещение?' },
    paneling: { en: 'What kind of room is it?', ar: 'ما نوع المكان؟', ru: 'Что это за помещение?' },
    joinery: { en: 'What will you make?', ar: 'ماذا ستصنع؟', ru: 'Что будете изготавливать?' },
    construction: { en: 'What is the timber for?', ar: 'لأي غرض الخشب؟', ru: 'Для чего нужна древесина?' },
    factory: { en: 'What does your factory produce?', ar: 'ماذا ينتج مصنعك؟', ru: 'Что выпускает ваше производство?' },
  } as Record<string, L10n>,
  settings: {
    decking: [
      { k: 'sun', l: { en: 'Full sun, outdoors', ar: 'شمس مباشرة في الخارج', ru: 'Открытое солнце' } },
      { k: 'pool', l: { en: 'Around a pool or by the sea', ar: 'حول مسبح أو قرب البحر', ru: 'У бассейна или моря' } },
      { k: 'shade', l: { en: 'Shaded or covered', ar: 'مظلل أو مسقوف', ru: 'В тени или под навесом' } },
    ],
    facade: [
      { k: 'sun', l: { en: 'Exposed to full sun', ar: 'معرضة للشمس المباشرة', ru: 'Под прямым солнцем' } },
      { k: 'shade', l: { en: 'Shaded, courtyard or covered', ar: 'مظللة أو فناء داخلي', ru: 'В тени, во дворе' } },
      { k: 'interior', l: { en: 'Interior feature wall', ar: 'جدار داخلي مميز', ru: 'Акцентная стена внутри' } },
    ],
    flooring: [
      { k: 'ac', l: { en: 'Air-conditioned villa or apartment', ar: 'فيلا أو شقة مكيّفة', ru: 'Вилла или квартира с кондиционером' } },
      { k: 'traffic', l: { en: 'Hotel, office or high traffic', ar: 'فندق أو مكتب أو حركة كثيفة', ru: 'Отель, офис, высокая проходимость' } },
      { k: 'majlis', l: { en: 'Majlis or premium interior', ar: 'مجلس أو تصميم داخلي فاخر', ru: 'Маджлис или премиальный интерьер' } },
    ],
    paneling: [
      { k: 'humid', l: { en: 'Sauna, spa or humid room', ar: 'ساونا أو سبا أو مكان رطب', ru: 'Сауна, спа, влажное помещение' } },
      { k: 'ac', l: { en: 'Dry, air-conditioned room', ar: 'مكان جاف ومكيّف', ru: 'Сухое помещение с кондиционером' } },
    ],
    joinery: [
      { k: 'doors', l: { en: 'Doors, kitchens, wardrobes', ar: 'أبواب ومطابخ وخزائن', ru: 'Двери, кухни, шкафы' } },
      { k: 'furniture', l: { en: 'Furniture and tables', ar: 'أثاث وطاولات', ru: 'Мебель и столы' } },
      { k: 'stairs', l: { en: 'Stairs and handrails', ar: 'سلالم ودرابزين', ru: 'Лестницы и перила' } },
    ],
    construction: [
      { k: 'outdoor', l: { en: 'Outdoor structure, pergola', ar: 'هيكل خارجي أو برجولا', ru: 'Наружная конструкция, пергола' } },
      { k: 'interior', l: { en: 'Interior framing and finishing', ar: 'هياكل وتشطيبات داخلية', ru: 'Каркас и внутренняя отделка' } },
      { k: 'formwork', l: { en: 'Formwork and temporary works', ar: 'قوالب صب وأعمال مؤقتة', ru: 'Опалубка и временные работы' } },
    ],
    factory: [
      { k: 'panels', l: { en: 'Panels, doors, furniture faces', ar: 'ألواح وأبواب وواجهات أثاث', ru: 'Панели, двери, фасады мебели' } },
      { k: 'plywood', l: { en: 'Plywood or peeling', ar: 'خشب رقائقي أو قشر', ru: 'Фанера или лущение' } },
    ],
  } as Record<string, Opt[]>,
  askPriority: { en: 'What matters most to you?', ar: 'ما الأهم بالنسبة لك؟', ru: 'Что для вас важнее всего?' },
  priorities: [
    { k: 'durable', l: { en: 'Durability, low maintenance', ar: 'المتانة وقلة الصيانة', ru: 'Долговечность, минимум ухода' } },
    { k: 'look', l: { en: 'The look and colour', ar: 'المظهر واللون', ru: 'Внешний вид и цвет' } },
    { k: 'value', l: { en: 'Best value', ar: 'أفضل قيمة', ru: 'Оптимальная цена' } },
  ] as Opt[],
  askVolume: { en: 'Roughly how much do you need?', ar: 'ما الكمية التقريبية التي تحتاجها؟', ru: 'Примерно какой объём нужен?' },
  volumes: [
    { k: 'small', l: { en: 'Under 40 m³ (one project)', ar: 'أقل من 40 م³ (مشروع واحد)', ru: 'До 40 м³ (один объект)' } },
    { k: 'one', l: { en: 'About one container', ar: 'حوالي حاوية واحدة', ru: 'Около одного контейнера' } },
    { k: 'many', l: { en: 'Several containers or regular supply', ar: 'عدة حاويات أو توريد منتظم', ru: 'Несколько контейнеров, регулярно' } },
  ] as Opt[],
  volReply: {
    small: { en: 'Noted. Our wholesale orders start from 40 m³. For a single smaller project, the UAE team will advise the best option [UAE stock or showroom supply to confirm].', ar: 'تم. تبدأ طلبات الجملة لدينا من 40 م³. لمشروع واحد أصغر سيقترح فريق الإمارات أفضل خيار [التوريد من مخزون أو صالة عرض في الإمارات قيد التأكيد].', ru: 'Понял. Оптовые поставки от 40 м³. Для небольшого объекта команда в ОАЭ подскажет лучший вариант [склад или шоурум в ОАЭ уточняется].' },
    one: { en: 'A container load is exactly how we ship, so this fits well.', ar: 'الشحن بالحاوية هو أسلوبنا المعتاد، لذا هذا مناسب تماماً.', ru: 'Мы отгружаем именно контейнерами, так что это удобно.' },
    many: { en: 'We can plan regular supply from our own harvest of about 300,000 m³ a year.', ar: 'يمكننا تخطيط توريد منتظم من حصادنا الذي يبلغ نحو 300,000 م³ سنوياً.', ru: 'Можем спланировать регулярные поставки из собственной заготовки около 300 000 м³ в год.' },
  } as Record<string, L10n>,
  recIntro: { en: 'Here is what I recommend, and why:', ar: 'إليك ما أنصح به ولماذا:', ru: 'Вот что я рекомендую и почему:' },
  recOutro: {
    en: 'I can add these to your quote. A salesperson then confirms sizes, availability and delivery to your port.',
    ar: 'يمكنني إضافتها إلى طلب عرض السعر، ثم يؤكد مندوب المبيعات المقاسات والتوفر والتوصيل إلى مينائك.',
    ru: 'Могу добавить их в запрос. Менеджер подтвердит размеры, наличие и доставку до вашего порта.',
  },
  addAll: { en: 'Add all to my quote', ar: 'أضف الكل إلى طلبي', ru: 'Добавить всё в запрос' },
  addedAll: { en: 'Done. They are in your quote, with your project details.', ar: 'تم. أُضيفت إلى طلبك مع تفاصيل مشروعك.', ru: 'Готово. Позиции в запросе вместе с деталями проекта.' },
  handover: { en: 'Talk to a salesperson on WhatsApp', ar: 'تحدث مع مندوب مبيعات عبر واتساب', ru: 'Написать менеджеру в WhatsApp' },
  openQuote: { en: 'Open my quote', ar: 'افتح طلبي', ru: 'Открыть запрос' },
  restart: { en: 'Start again', ar: 'ابدأ من جديد', ru: 'Начать заново' },
  handoverMsg: { en: 'I have prepared a summary for the sales team. WhatsApp opens with it ready to send.', ar: 'جهّزت ملخصاً لفريق المبيعات. سيفتح واتساب والرسالة جاهزة للإرسال.', ru: 'Я подготовил сводку для отдела продаж. Откроется WhatsApp с готовым сообщением.' },
  waHead: { en: 'Hello Forest Grand, the Timber Advisor prepared this for me:', ar: 'مرحباً فورست غراند، جهّز لي مستشار الأخشاب ما يلي:', ru: 'Здравствуйте, Forest Grand! Помощник подготовил для меня:' },
  lblProject: { en: 'Project', ar: 'المشروع', ru: 'Проект' },
  lblPriority: { en: 'Priority', ar: 'الأولوية', ru: 'Приоритет' },
  lblVolume: { en: 'Volume', ar: 'الكمية', ru: 'Объём' },
  lblProducts: { en: 'Suggested products', ar: 'المنتجات المقترحة', ru: 'Предложенные позиции' },
  placeholder: { en: 'Type a question, e.g. "why larch for a pool deck?"', ar: 'اكتب سؤالاً، مثل: «لماذا اللاركس لتراس المسبح؟»', ru: 'Задайте вопрос, например: «почему лиственница у бассейна?»' },
  send: { en: 'Send', ar: 'إرسال', ru: 'Отправить' },
  fallback: { en: 'Good question. To give you the right answer, tell me what you are building:', ar: 'سؤال جيد. لأعطيك الإجابة الصحيحة، أخبرني ماذا تبني:', ru: 'Хороший вопрос. Чтобы ответить точно, расскажите, что вы строите:' },
  demoNote: {
    en: 'Demo: the advisor runs on scripted answers built from the Forest Grand catalogue. The live version answers freely in all three languages and hands over to sales on WhatsApp.',
    ar: 'نسخة تجريبية: يعمل المستشار بإجابات مُعدّة مسبقاً من كتالوج فورست غراند. النسخة الفعلية تجيب بحرية باللغات الثلاث وتحوّل إلى المبيعات عبر واتساب.',
    ru: 'Демо: помощник работает на заготовленных ответах из каталога Forest Grand. В рабочей версии он свободно отвечает на трёх языках и передаёт клиента в WhatsApp.',
  },
  // Free-text answers (keyword matched)
  faq: [
    {
      keys: ['thermo', 'термо', 'حرار'],
      a: { en: 'Thermowood is wood that has been heated in a controlled way. It takes up less moisture and moves less, which helps in humid coastal air around pools. It still greys in strong sun without UV oil. Forest Grand lists thermowood; exact species and sizes are confirmed with your quote.', ar: 'الخشب المعالج حرارياً خشب سُخّن بطريقة مضبوطة، فيمتص رطوبة أقل ويتمدد أقل، وهذا مفيد في الهواء الساحلي الرطب حول المسابح. ومع ذلك يتحول إلى الرمادي تحت الشمس القوية دون زيت واقٍ. يتوفر لدى فورست غراند، وتُؤكَّد الأنواع والمقاسات مع عرض السعر.', ru: 'Термодревесина прошла контролируемый нагрев: меньше впитывает влагу и меньше «играет», что важно у бассейнов во влажном климате. Без УФ-масла на сильном солнце сереет. Термодревесина есть в ассортименте; порода и размеры уточняются в КП.' },
      rec: ['thermowood', 'decking-board-larch'],
    },
    {
      keys: ['larch', 'лиственн', 'لاركس', 'pool', 'бассейн', 'مسبح'],
      a: { en: 'Larch is one of the densest softwoods and is naturally resinous, so it resists rot and moisture. That is why it is used for decks and facades. In Gulf sun it turns silver-grey unless you oil it with UV protection, and around pools use stainless fixings and a ventilated frame.', ar: 'اللاركس من أكثف الأخشاب الليّنة وراتنجي بطبيعته، فيقاوم التعفن والرطوبة، ولهذا يُستخدم للتراسات والواجهات. تحت شمس الخليج يصبح رمادياً فضياً ما لم يُدهن بزيت واقٍ من الأشعة، وحول المسابح استخدموا مثبتات مقاومة للصدأ وهيكلاً مهوّى.', ru: 'Лиственница одна из самых плотных хвойных пород, смолистая, поэтому устойчива к гниению и влаге. Её выбирают для террас и фасадов. Под солнцем Залива без УФ-масла она сереет; у бассейна нужен нержавеющий крепёж и проветриваемая подсистема.' },
      rec: ['decking-board-larch', 'decking-plank'],
    },
    {
      keys: ['oak', 'дуб', 'بلوط', 'majlis', 'مجلس', 'маджлис'],
      a: { en: 'Our oak is Mongolian oak from the Russian Far East, kiln dried to 8–12% and planed. It suits doors, stairs, furniture and premium interiors such as a majlis. We also produce 0.6 mm oak veneer for door and panel factories.', ar: 'البلوط لدينا بلوط منغولي من الشرق الأقصى الروسي، مجفف إلى 8–12% ومسحّج. يناسب الأبواب والسلالم والأثاث والتصاميم الفاخرة مثل المجالس. ونُنتج أيضاً قشرة بلوط 0.6 مم لمصانع الأبواب والألواح.', ru: 'Наш дуб монгольский, с Дальнего Востока, камерной сушки 8–12%, строганый. Подходит для дверей, лестниц, мебели и премиальных интерьеров, например маджлиса. Также выпускаем шпон дуба 0,6 мм.' },
      rec: ['oak-planed-board', 'oak-veneer'],
    },
    {
      keys: ['price', 'cost', 'цен', 'стоим', 'سعر', 'أسعار', 'تكلفة'],
      a: { en: 'Prices depend on species, grade, volume and delivery terms, so we do not publish them online. Add products to your quote and a salesperson sends a commercial offer, usually within 24 hours.', ar: 'تعتمد الأسعار على النوع والدرجة والكمية وشروط التسليم، لذا لا ننشرها على الموقع. أضف المنتجات إلى طلبك وسيرسل مندوب المبيعات عرضاً تجارياً خلال 24 ساعة عادةً.', ru: 'Цена зависит от породы, сорта, объёма и условий поставки, поэтому на сайте её нет. Добавьте позиции в запрос, и менеджер пришлёт КП, обычно в течение 24 часов.' },
      rec: [],
    },
    {
      keys: ['deliver', 'ship', 'port', 'jebel', 'khalifa', 'достав', 'порт', 'شحن', 'توصيل', 'ميناء'],
      a: { en: 'We ship container loads to Jebel Ali, Khalifa Port and other GCC ports on FCA, CFR or CIF terms, with customs handled by our own team. Wholesale orders start from 40 m³. The lead time is confirmed with each offer.', ar: 'نشحن بالحاويات إلى جبل علي وميناء خليفة وموانئ الخليج الأخرى بشروط FCA أو CFR أو CIF، ويتولى فريقنا التخليص الجمركي. تبدأ طلبات الجملة من 40 م³، وتُحدَّد مدة التسليم مع كل عرض.', ru: 'Отгружаем контейнерами в Джебель-Али, порт Халифа и другие порты Залива на условиях FCA, CFR или CIF, таможню ведём сами. Опт от 40 м³. Срок поставки указывается в КП.' },
      rec: [],
    },
    {
      keys: ['certif', 'gost', 'fsc', 'сертиф', 'гост', 'شهاد', 'معيار'],
      a: { en: 'Our softwood lumber is produced to the Russian standard GOST 8486-86, graded I to III (AB/BC in our catalogue), with moisture stated for each product. We only list certificates we hold; ask the sales team for the documents for your shipment.', ar: 'تُنتج أخشابنا الليّنة وفق المعيار الروسي GOST 8486-86 بالدرجات I إلى III (AB/BC في كتالوجنا)، مع تحديد الرطوبة لكل منتج. لا نذكر إلا الشهادات التي نحملها؛ اطلبوا من فريق المبيعات مستندات شحنتكم.', ru: 'Хвойные пиломатериалы выпускаются по ГОСТ 8486-86, сорта I–III (AB/BC в каталоге), влажность указана для каждой позиции. Мы указываем только те сертификаты, что у нас есть; документы на партию запросите у менеджера.' },
      rec: [],
    },
  ],
  // Why each product is recommended (short, advisor voice)
  why: {
    'decking-board-larch': { en: 'Dense and resinous, the most durable choice for sun and pools.', ar: 'كثيف وراتنجي، الخيار الأكثر متانة للشمس والمسابح.', ru: 'Плотная и смолистая, самый стойкий вариант для солнца и бассейнов.' },
    'decking-plank': { en: 'Available in larch or spruce, in three widths: flexible on budget.', ar: 'متوفر من اللاركس أو التنوب وبثلاثة عروض: مرونة في الميزانية.', ru: 'Из лиственницы или ели, три ширины: гибко по бюджету.' },
    'decking-board-spruce': { en: 'Light and economical for shaded areas; needs protective treatment.', ar: 'خفيف واقتصادي للمناطق المظللة؛ يحتاج معالجة حماية.', ru: 'Лёгкая и экономичная для тени; нужна защитная обработка.' },
    thermowood: { en: 'Low moisture uptake and stable around water; specs on request.', ar: 'امتصاص منخفض للرطوبة وثبات قرب الماء؛ المواصفات عند الطلب.', ru: 'Мало впитывает влагу, стабильна у воды; характеристики по запросу.' },
    planken: { en: 'Clean modern lines; choose larch for full sun.', ar: 'خطوط حديثة نظيفة؛ اختر اللاركس للشمس المباشرة.', ru: 'Чистые современные линии; для солнца выбирайте лиственницу.' },
    'rhombus-profile': { en: 'Sheds rainwater and installs fast; spruce or larch.', ar: 'يصرف المياه ويُركّب بسرعة؛ من التنوب أو اللاركس.', ru: 'Отводит воду, быстрый монтаж; ель или лиственница.' },
    'log-siding': { en: 'A warm log-house look, lighter to install.', ar: 'مظهر البيت الخشبي الدافئ وتركيب أخف.', ru: 'Тёплый вид бревна, лёгкий монтаж.' },
    'larch-flooring-board': { en: 'Hard-wearing for high traffic, warm reddish tones.', ar: 'متين للحركة الكثيفة بدرجات حمراء دافئة.', ru: 'Износостойкая для проходных зон, тёплые тона.' },
    'spruce-flooring-board': { en: 'Light and economical; finish it against wear.', ar: 'فاتح واقتصادي؛ يحتاج تشطيباً ضد التآكل.', ru: 'Светлая и экономичная; нужно защитное покрытие.' },
    'parquet-flooring': { en: 'The premium look for villas and hotels; specs on request.', ar: 'المظهر الفاخر للفلل والفنادق؛ المواصفات عند الطلب.', ru: 'Премиальный вид для вилл и отелей; по запросу.' },
    'oak-planed-board': { en: 'Kiln dried 8–12%, prestigious grain for doors and stairs.', ar: 'مجفف 8–12% بعروق فاخرة للأبواب والسلالم.', ru: 'Сушка 8–12%, благородная текстура для дверей и лестниц.' },
    'ash-planed-board': { en: 'Elastic and shock resistant, bold grain for furniture.', ar: 'مرن ومقاوم للصدمات بعروق قوية للأثاث.', ru: 'Упругий и ударостойкий, яркая текстура для мебели.' },
    'elm-edged-board': { en: 'Interlocking grain resists splitting; a distinctive look.', ar: 'عروق متشابكة تقاوم التشقق ومظهر مميز.', ru: 'Свилеватая, не колется; выразительный рисунок.' },
    'maple-edged-board': { en: 'Fine, even grain that stains evenly.', ar: 'عروق ناعمة متجانسة تتقبل الصبغ بالتساوي.', ru: 'Ровная текстура, равномерно тонируется.' },
    'birch-edged-board': { en: 'Smooth, light and economical for interior joinery.', ar: 'أملس وفاتح واقتصادي للنجارة الداخلية.', ru: 'Гладкая, светлая, экономичная для столярки.' },
    'larch-wall-paneling': { en: 'Naturally moisture resistant: right for saunas and spas.', ar: 'مقاوم طبيعياً للرطوبة: مناسب للساونا والسبا.', ru: 'Природно влагостойкая: для саун и спа.' },
    'spruce-wall-paneling': { en: 'Light and fresh for dry, air-conditioned rooms.', ar: 'فاتح ومنعش للأماكن الجافة المكيّفة.', ru: 'Светлая и свежая для сухих помещений.' },
    'bench-wood': { en: 'Also in linden, comfortable to sit on in heat.', ar: 'متوفر أيضاً من الزيزفون، مريح للجلوس في الحرارة.', ru: 'Есть из липы, комфортна в жаре.' },
    'larch-edged-board': { en: 'Rot resistant for outdoor structures, 12–16% moisture.', ar: 'مقاوم للتعفن للهياكل الخارجية، رطوبة 12–16%.', ru: 'Стойкая к гниению для наружных конструкций, 12–16%.' },
    'spruce-edged-board': { en: 'Light yet strong, 12–14% moisture, GOST 8486-86.', ar: 'خفيف وقوي، رطوبة 12–14%، وفق GOST 8486-86.', ru: 'Лёгкая и прочная, 12–14%, ГОСТ 8486-86.' },
    beams: { en: 'Made to your sections for structures and pergolas.', ar: 'تُصنع حسب مقاطعكم للهياكل والبرجولات.', ru: 'Сечение под ваш проект: конструкции, перголы.' },
    'custom-profiled': { en: 'Profiled to your drawing in spruce or larch.', ar: 'تشكيل حسب رسوماتكم من التنوب أو اللاركس.', ru: 'Профиль по чертежу из ели или лиственницы.' },
    'oak-veneer': { en: '0.6 mm rotary-cut oak for faces and doors.', ar: 'قشرة بلوط 0.6 مم للواجهات والأبواب.', ru: 'Лущёный шпон дуба 0,6 мм для облицовки и дверей.' },
    'ash-veneer': { en: 'Bold grain that takes stain well, 0.5–0.6 mm.', ar: 'عروق قوية تتقبل الصبغ، 0.5–0.6 مم.', ru: 'Яркая текстура, хорошо тонируется, 0,5–0,6 мм.' },
    'elm-veneer': { en: 'Swirling grain for decorative faces.', ar: 'عروق ملتفّة للواجهات الزخرفية.', ru: 'Узорчатая текстура для декоративной облицовки.' },
    'birch-raw-log': { en: 'Light, fine texture for plywood and peeling.', ar: 'فاتح ناعم الملمس للخشب الرقائقي والقشر.', ru: 'Светлая мелкая текстура для фанеры и лущения.' },
  } as Record<string, L10n>,
};

// Recommendation rules: project + setting + priority -> product slugs (ordered).
export function recommend(project: string, setting: string, priority: string): string[] {
  const r: Record<string, string[]> = {
    'decking:sun': ['decking-board-larch', 'thermowood', 'decking-plank'],
    'decking:pool': ['decking-board-larch', 'thermowood', 'decking-plank'],
    'decking:shade': ['decking-plank', 'decking-board-larch', 'decking-board-spruce'],
    'facade:sun': ['planken', 'rhombus-profile', 'thermowood'],
    'facade:shade': ['planken', 'rhombus-profile', 'log-siding'],
    'facade:interior': ['planken', 'spruce-wall-paneling', 'log-siding'],
    'flooring:ac': ['larch-flooring-board', 'parquet-flooring', 'spruce-flooring-board'],
    'flooring:traffic': ['larch-flooring-board', 'parquet-flooring', 'oak-planed-board'],
    'flooring:majlis': ['parquet-flooring', 'oak-planed-board', 'larch-flooring-board'],
    'paneling:humid': ['larch-wall-paneling', 'bench-wood', 'thermowood'],
    'paneling:ac': ['spruce-wall-paneling', 'larch-wall-paneling', 'planken'],
    'joinery:doors': ['oak-planed-board', 'ash-planed-board', 'oak-veneer'],
    'joinery:furniture': ['oak-planed-board', 'elm-edged-board', 'ash-planed-board', 'maple-edged-board'],
    'joinery:stairs': ['oak-planed-board', 'ash-planed-board', 'birch-edged-board'],
    'construction:outdoor': ['larch-edged-board', 'beams', 'custom-profiled'],
    'construction:interior': ['spruce-edged-board', 'custom-profiled', 'beams'],
    'construction:formwork': ['spruce-edged-board', 'larch-edged-board', 'beams'],
    'factory:panels': ['oak-veneer', 'ash-veneer', 'elm-veneer'],
    'factory:plywood': ['birch-raw-log', 'oak-veneer', 'ash-veneer'],
  };
  let list = r[`${project}:${setting}`] ?? ['thermowood', 'custom-profiled', 'oak-planed-board'];
  if (priority === 'value') {
    const cheap = ['decking-plank', 'decking-board-spruce', 'spruce-flooring-board', 'spruce-wall-paneling', 'spruce-edged-board', 'birch-edged-board', 'rhombus-profile'];
    list = [...list].sort((a, b) => Number(cheap.includes(b)) - Number(cheap.includes(a)));
  }
  return list.slice(0, 3);
}

// Everything the browser needs to run the advisor (page and floating widget), in one language.
export function advisorClient(lang: Lang, labels: { addQuote: string; details: string; quoteHref: string; productHref: string }) {
  const t = (o: L10n) => o[lang] ?? o.en;
  const opts = (arr: { k: string; l: L10n }[]) => arr.map((o) => ({ k: o.k, l: t(o.l) }));
  const recMap: Record<string, string[]> = {};
  for (const p of ADV.projects) for (const s of ADV.settings[p.k]) for (const pr of ADV.priorities) recMap[`${p.k}:${s.k}:${pr.k}`] = recommend(p.k, s.k, pr.k);
  return {
    hello: t(ADV.hello), projects: opts(ADV.projects),
    askSetting: Object.fromEntries(Object.entries(ADV.askSetting).map(([k, v]) => [k, t(v)])),
    settings: Object.fromEntries(Object.entries(ADV.settings).map(([k, v]) => [k, opts(v)])),
    askPriority: t(ADV.askPriority), priorities: opts(ADV.priorities),
    askVolume: t(ADV.askVolume), volumes: opts(ADV.volumes),
    volReply: Object.fromEntries(Object.entries(ADV.volReply).map(([k, v]) => [k, t(v)])),
    recIntro: t(ADV.recIntro), recOutro: t(ADV.recOutro), addAll: t(ADV.addAll), addedAll: t(ADV.addedAll),
    handover: t(ADV.handover), openQuote: t(ADV.openQuote), restart: t(ADV.restart), handoverMsg: t(ADV.handoverMsg),
    waHead: t(ADV.waHead), lblProject: t(ADV.lblProject), lblPriority: t(ADV.lblPriority), lblVolume: t(ADV.lblVolume), lblProducts: t(ADV.lblProducts),
    fallback: t(ADV.fallback),
    faq: ADV.faq.map((f) => ({ keys: f.keys, a: t(f.a), rec: f.rec })),
    why: Object.fromEntries(Object.entries(ADV.why).map(([k, v]) => [k, t(v)])),
    recMap, ...labels,
  };
}
