const LANGS = ["uk", "ru", "en", "ja"];
const TELEGRAM_ORDER = "https://t.me/Evgeniy_tensorUkraine";

const t = {
  uk: {
    nav: {
      about: "Про кільця",
      catalog: "Каталог",
      how: "Як підібрати",
      blog: "Блог",
      delivery: "Доставка",
      video: "Відео",
      reviews: "Відгуки",
      order: "Замовити",
    },
    hero: {
      eyebrow: "Авторські тензорні вироби ручної роботи",
      title: "Тензорні кільця — для сну, енергії та захисту від ЕМВ",
      lead: "Більшість клієнтів відчувають ефект з перших хвилин: голівний біль минає, сон стає глибшим, напруга спадає. Авторський підбір під вашу ситуацію — кожне кільце активується та налаштовується перед відправкою.",
      primary: "Дивитися каталог",
      secondary: "Консультація в Telegram",
      trust1: "Ручне виготовлення",
      trust2: "Активація та налаштування частот",
      trust3: "Супровід після покупки",
      card1: "основні сакральні міри",
      card2Title: "Відео + відгуки",
      card2: "досвід користувачів",
    },
    about: {
      eyebrow: "Що це таке",
      title: "Тензорне кільце — резонатор, що працює з полем людини",
      text1:
        "Тензорні кільця створюються за принципами сакральної геометрії та точних сакральних мір. За описом майстрів, виріб формує позитивне торсійне поле, допомагає гармонізувати фізичний, емоційний і ментальний стан, структурувати воду та простір.",
      text2:
        "Кожне кільце має власний характер дії: він залежить від міри, металу, кількості жил, напрямку плетіння та фінальної енергетичної настройки.",
      f1Title: "Сакральні міри",
      f1: "Royal Cubit 144 МГц, Lost Cubit 177 МГц, Empowerment 188 МГц, Galactic Cubit та інші.",
      f2Title: "Сценарії використання",
      f2: "Носіння на голові чи шиї, сон, медитації, локальне прикладання, структурування води.",
      f3Title: "Індивідуальний підбір",
      f3: "Вибір залежить від задачі, стану нервової системи, тиску, чутливості та особистого відгуку.",
      details: "Деталі",
    },
    measures: {
      eyebrow: "Базові міри",
      title: "Три основні частоти для комплексної роботи",
    },
    catalog: {
      eyebrow: "Інтернет-магазин",
      title: "Каталог виробів Tensor Ukraine",
      note: "Ціна вказана у форматі «базовий / розширений комплект»: базовий — 3 кільця основних мір, розширений — 4 кільця (плюс збільшене 144 МГц на шию). Для актуальної наявності та персонального підбору напишіть у Telegram.",
      all: "Усе",
      rings: "Кільця",
      harmonizers: "Гармонізатори",
      jewelry: "Кулони і браслети",
      order: "Замовити",
      details: "Деталі",
    },
    how: {
      eyebrow: "Як підібрати",
      title: "Почніть із задачі та реакції організму",
      text: "Усі вироби мають унікальні властивості, а кожна людина — власний фізичний і психоемоційний стан. Тому комплект краще підбирати під конкретний запит: сон, тонус, головний біль, захист від ЕМІ, медитації, локальна робота з тілом або гармонізація простору.",
    },
    quiz: {
      title: "Швидкий орієнтир",
      label: "Що вам зараз важливіше?",
      cta: "Уточнити підбір",
    },
    blog: {
      eyebrow: "Інформаційний портал",
      title: "Блог і матеріали для вивчення",
      read: "Читати",
    },
    video: {
      eyebrow: "Відео",
      title: "Огляди, демонстрації та відгуки",
      v1: "Як працюють тензорні кільця: механізм і торсійне поле",
      v2: "Огляд комплектів: 8-к, 9-к та нейзильбер — у чому різниця",
      v3: "Живі відчуття від тензорних кілець — демонстрація на собі",
      v4: "Тензорні кільця для сну, медитацій та захисту від ЕМВ",
    },
    reviews: {
      eyebrow: "Що кажуть клієнти",
      title: "Відгуки користувачів",
      text: "Реальні відгуки клієнтів Tensor Ukraine. Нижче — відеовідгуки від майстрів, астрологів та звичайних людей, які вже використовують тензорні вироби.",
      cta: "Дивитися всі відгуки в Telegram",
      video: "Відеовідгук",
      textHeading: "Текстові відгуки від клієнтів",
      listenAudio: "Послухати в Telegram",
    },
    order: {
      eyebrow: "Замовлення",
      title: "Як оформити покупку",
      delivery:
        "Доставка: Україна — Нова Пошта; Європа та інші країни — за попереднім уточненням через Укрпошту або приватних перевізників. Оплата — 100% передоплата на рахунок ФОП. Виготовлення зазвичай 2–7 днів для кілець і до 14 днів для складних виробів.",
    },
    form: {
      title: "Безкоштовна консультація з підбору",
      name: "Ім’я",
      contact: "Telegram або телефон",
      goal: "Ваш запит",
      submit: "Надіслати в Telegram",
      security:
        "Форма не зберігає дані на сайті: вона формує повідомлення для Telegram. Додано локальний idempotency key і throttling від повторних відправок.",
      wait: "Зачекайте кілька секунд перед повторною відправкою.",
      sent: "Відкриваю Telegram з підготовленим повідомленням…",
    },
    faq: { title: "Часті питання", eyebrow: "FAQ" },
    footer: {
      text: "Авторські тензорні вироби, консультації, відео та матеріали для усвідомленого вибору.",
      contacts: "Контакти",
      disclaimerTitle: "Важливо",
      disclaimer:
        "Матеріали сайту мають інформаційний характер і не є медичною діагностикою або заміною консультації лікаря. Опис ефектів базується на матеріалах виробника та відгуках користувачів.",
      privacy: "Політика конфіденційності",
      offer: "Публічна оферта",
    },
    sticky: "Написати в Telegram",
    master: {
      eyebrow: "Про майстра",
      title: "Євгеній — майстер з власним досвідом",
      text1:
        "Євгеній познайомився з тензорними кільцями як скептик: перепробував десятки біоенергетичних пристроїв, від жодного не отримав відчутного ефекту. Але коли він одягнув перше кільце 188 МГц — голова просвітліла, важкість і пригнічений стан пройшли за лічені хвилини. «І я увірував», — написав він.",
      text2:
        "Спочатку зробив кільця для себе і сім'ї. Потім зрозумів, що якісних виробників в Україні майже немає — і почав виготовляти сам, з особливою увагою до енергетичного стану в момент виготовлення. Кожен виріб проходить активацію, очищення та налаштування на еталонні частоти перед відправкою.",
      f1Title: "Активація та налаштування",
      f1: "Кожне кільце перед відправкою проходить спеціальну активацію та налаштування на еталонну роботу частот. Саме тому вироби відчуваються з перших хвилин.",
      f2Title: "Перевірка якості",
      f2: "Всі вироби перевіряються біолокаційними методами та майстрами, які давно працюють з тензорними технологіями.",
      f3Title: "Підтримка після покупки",
      f3: "Євгеній особисто допомагає з підбором, відповідає на запитання та супроводжує клієнтів у процесі адаптації до виробів.",
      cta: "Написати Євгенію",
    },
  },
  ru: {},
  en: {},
  ja: {},
};

Object.assign(t.ru, JSON.parse(JSON.stringify(t.uk)), {
  nav: {
    about: "О кольцах",
    catalog: "Каталог",
    how: "Как подобрать",
    blog: "Блог",
    delivery: "Доставка",
    video: "Видео",
    reviews: "Отзывы",
    order: "Заказать",
  },
  hero: {
    eyebrow: "Авторские тензорные изделия ручной работы",
    title: "Тензорные кольца — для сна, энергии и защиты от ЭМИ",
    lead: "Большинство клиентов ощущают эффект с первых минут: головная боль уходит, сон становится глубже, напряжение спадает. Авторский подбор под вашу ситуацию — каждое кольцо активируется и настраивается перед отправкой.",
    primary: "Смотреть каталог",
    secondary: "Консультация в Telegram",
    trust1: "Ручное изготовление",
    trust2: "Активация и настройка частот",
    trust3: "Сопровождение после покупки",
    card1: "основные сакральные меры",
    card2Title: "Видео + отзывы",
    card2: "опыт пользователей",
  },
  about: {
    eyebrow: "Что это такое",
    title: "Тензорное кольцо — резонатор, работающий с полем человека",
    text1:
      "Тензорные кольца создаются по принципам сакральной геометрии и точных сакральных мер. По описанию мастеров, изделие формирует положительное торсионное поле, помогает гармонизировать физическое, эмоциональное и ментальное состояние, структурировать воду и пространство.",
    text2:
      "У каждого кольца свой характер действия: он зависит от меры, металла, количества жил, направления плетения и финальной энергетической настройки.",
    f1Title: "Сакральные меры",
    f1: "Royal Cubit 144 МГц, Lost Cubit 177 МГц, Empowerment 188 МГц, Galactic Cubit и другие.",
    f2Title: "Сценарии использования",
    f2: "Ношение на голове или шее, сон, медитации, локальное прикладывание, структурирование воды.",
    f3Title: "Индивидуальный подбор",
    f3: "Выбор зависит от задачи, состояния нервной системы, давления, чувствительности и личного отклика.",
    details: "Детали",
  },
  measures: {
    eyebrow: "Базовые меры",
    title: "Три основные частоты для комплексной работы",
  },
  catalog: {
    eyebrow: "Интернет-магазин",
    title: "Каталог изделий Tensor Ukraine",
    note: "Цена указана в формате «базовый / расширенный комплект»: базовый — 3 кольца основных мер, расширенный — 4 кольца (плюс увеличенное 144 МГц на шею). Для актуального наличия и персонального подбора напишите в Telegram.",
    all: "Всё",
    rings: "Кольца",
    harmonizers: "Гармонизаторы",
    jewelry: "Кулоны и браслеты",
    order: "Заказать",
    details: "Детали",
  },
  how: {
    eyebrow: "Как подобрать",
    title: "Начните с задачи и реакции организма",
    text: "Все изделия имеют уникальные свойства, а каждый человек — своё физическое и психоэмоциональное состояние. Поэтому комплект лучше подбирать под конкретный запрос: сон, тонус, головная боль, защита от ЭМИ, медитации, локальная работа с телом или гармонизация пространства.",
  },
  quiz: {
    title: "Быстрый ориентир",
    label: "Что для вас сейчас важнее?",
    cta: "Уточнить подбор",
  },
  blog: {
    eyebrow: "Информационный портал",
    title: "Блог и материалы для изучения",
    read: "Читать",
  },
  video: {
    eyebrow: "Видео",
    title: "Обзоры, демонстрации и отзывы",
    v1: "Как работают тензорные кольца: механизм и торсионное поле",
    v2: "Обзор комплектов: 8-к, 9-к и нейзильбер — в чём разница",
    v3: "Живые ощущения от тензорных колец — демонстрация на себе",
    v4: "Тензорные кольца для сна, медитаций и защиты от ЭМИ",
  },
  reviews: {
    eyebrow: "Что говорят клиенты",
    title: "Отзывы пользователей",
    text: "Реальные отзывы клиентов Tensor Ukraine. Ниже — видеоотзывы от мастеров, астрологов и обычных людей, которые уже используют тензорные изделия.",
    cta: "Смотреть все отзывы в Telegram",
    video: "Видеоотзыв",
    textHeading: "Текстовые отзывы клиентов",
    listenAudio: "Послушать в Telegram",
  },
  order: {
    eyebrow: "Заказ",
    title: "Как оформить покупку",
    delivery:
      "Доставка: Украина — Новая Почта; Европа и другие страны — после уточнения через Укрпочту или частных перевозчиков. Оплата — 100% предоплата на счёт ФОП. Изготовление обычно 2–7 дней для колец и до 14 дней для сложных изделий.",
  },
  form: {
    title: "Бесплатная консультация по подбору",
    name: "Имя",
    contact: "Telegram или телефон",
    goal: "Ваш запрос",
    submit: "Отправить в Telegram",
    security:
      "Форма не хранит данные на сайте: она формирует сообщение для Telegram. Добавлены локальный idempotency key и throttling от повторных отправок.",
    wait: "Подождите несколько секунд перед повторной отправкой.",
    sent: "Открываю Telegram с подготовленным сообщением…",
  },
  faq: { title: "Частые вопросы", eyebrow: "FAQ" },
  footer: {
    text: "Авторские тензорные изделия, консультации, видео и материалы для осознанного выбора.",
    contacts: "Контакты",
    disclaimerTitle: "Важно",
    disclaimer:
      "Материалы сайта носят информационный характер и не являются медицинской диагностикой или заменой консультации врача. Описание эффектов основано на материалах производителя и отзывах пользователей.",
    privacy: "Политика конфиденциальности",
    offer: "Публичная оферта",
  },
  sticky: "Написать в Telegram",
  master: {
    eyebrow: "О мастере",
    title: "Евгений — мастер с личным опытом",
    text1:
      "Евгений познакомился с тензорными кольцами как скептик: перепробовал десятки биоэнергетических устройств, ни от одного не получил ощутимого эффекта. Но когда надел первое кольцо 188 МГц — голова прояснилась, тяжесть и подавленность ушли за минуты. «И я уверовал», — написал он.",
    text2:
      "Сначала делал кольца для себя и семьи. Потом понял, что качественных производителей в Украине почти нет — и начал делать сам, с особым вниманием к энергетическому состоянию в момент изготовления. Каждое изделие проходит активацию, очищение и настройку на эталонные частоты перед отправкой.",
    f1Title: "Активация и настройка",
    f1: "Каждое кольцо перед отправкой проходит специальную активацию и настройку на эталонную работу частот. Именно поэтому изделия ощущаются с первых минут.",
    f2Title: "Проверка качества",
    f2: "Все изделия проверяются биолокационными методами и мастерами, давно работающими с тензорными технологиями.",
    f3Title: "Поддержка после покупки",
    f3: "Евгений лично помогает с подбором, отвечает на вопросы и сопровождает клиентов в процессе адаптации к изделиям.",
    cta: "Написать Евгению",
  },
});
Object.assign(t.en, JSON.parse(JSON.stringify(t.uk)), {
  nav: {
    about: "About",
    catalog: "Shop",
    how: "How to choose",
    blog: "Blog",
    delivery: "Delivery",
    video: "Video",
    reviews: "Reviews",
    order: "Order",
  },
  hero: {
    eyebrow: "Handcrafted tensor products",
    title: "Tensor rings — for sleep, energy and EMF protection",
    lead: "Most clients feel the effect within minutes: headache fades, sleep deepens, tension releases. Personal selection for your situation — every ring is activated and calibrated before shipping.",
    primary: "View catalog",
    secondary: "Telegram consultation",
    trust1: "Handmade",
    trust2: "Frequency activation and calibration",
    trust3: "Post-purchase support",
    card1: "core sacred measures",
    card2Title: "Videos + reviews",
    card2: "user experience",
  },
  about: {
    eyebrow: "What it is",
    title: "A tensor ring is a resonator that interacts with the human field",
    text1:
      "Tensor rings are made according to sacred geometry and exact sacred measures. According to the maker’s materials, a ring creates a positive torsion field, supports physical, emotional and mental harmony, and may be used for water and space structuring.",
    text2:
      "Every ring has its own character depending on the measure, metal, number of strands, weaving direction and final energetic tuning.",
    f1Title: "Sacred measures",
    f1: "Royal Cubit 144 MHz, Lost Cubit 177 MHz, Empowerment 188 MHz, Galactic Cubit and more.",
    f2Title: "Use cases",
    f2: "Wearing on the head or neck, sleep, meditation, local application and water structuring.",
    f3Title: "Personal selection",
    f3: "The choice depends on your goal, nervous system state, blood pressure, sensitivity and personal response.",
    details: "Details",
  },
  measures: {
    eyebrow: "Core measures",
    title: "Three key frequencies for complex work",
  },
  catalog: {
    eyebrow: "Online shop",
    title: "Tensor Ukraine product catalog",
    note: "Price shown as «base / extended set»: base is 3 rings of the core measures, extended adds a larger 144 MHz ring for the neck. For availability and personal guidance contact us on Telegram.",
    all: "All",
    rings: "Rings",
    harmonizers: "Harmonizers",
    jewelry: "Pendants & bracelets",
    order: "Order",
    details: "Details",
  },
  how: {
    eyebrow: "How to choose",
    title: "Start with your goal and body response",
    text: "Each product has unique properties, and each person has an individual physical and psycho-emotional state. Choose a set for a specific goal: sleep, tone, headache support, EMF protection, meditation, local body work or space harmonization.",
  },
  quiz: {
    title: "Quick guide",
    label: "What matters most right now?",
    cta: "Clarify selection",
  },
  blog: {
    eyebrow: "Knowledge hub",
    title: "Blog and learning materials",
    read: "Read",
  },
  video: {
    eyebrow: "Video",
    title: "Reviews, demonstrations and testimonials",
    v1: "How tensor rings work: mechanism and torsion field",
    v2: "Set overview: 8-strand, 9-strand and nickel silver — the difference",
    v3: "Live sensations from tensor rings — personal demonstration",
    v4: "Tensor rings for sleep, meditation and EMF protection",
  },
  reviews: {
    eyebrow: "What clients say",
    title: "User reviews",
    text: "Real reviews from Tensor Ukraine clients. Below are video testimonials from practitioners, astrologers and everyday users of tensor products.",
    cta: "See all reviews on Telegram",
    video: "Video testimonial",
    textHeading: "Text reviews from clients",
    listenAudio: "Listen on Telegram",
  },
  order: {
    eyebrow: "Order",
    title: "How to buy",
    delivery:
      "Delivery: Ukraine via Nova Poshta; Europe and other countries after checking options via Ukrposhta or private carriers. Payment is 100% prepayment to the entrepreneur’s bank account. Production is usually 2–7 days for rings and up to 14 days for complex items.",
  },
  form: {
    title: "Free selection consultation",
    name: "Name",
    contact: "Telegram or phone",
    goal: "Your request",
    submit: "Send to Telegram",
    security:
      "The form does not store data on the website: it creates a Telegram message. Local idempotency key and repeat-submit throttling are included.",
    wait: "Please wait a few seconds before sending again.",
    sent: "Opening Telegram with a prepared message…",
  },
  faq: { title: "Frequently asked questions", eyebrow: "FAQ" },
  footer: {
    text: "Handcrafted tensor products, consultations, videos and educational materials for a conscious choice.",
    contacts: "Contacts",
    disclaimerTitle: "Important",
    disclaimer:
      "The materials on this website are informational and are not medical diagnosis or a substitute for a doctor’s consultation. Effects are described according to maker materials and user feedback.",
    privacy: "Privacy Policy",
    offer: "Public Offer",
  },
  sticky: "Message on Telegram",
  master: {
    eyebrow: "About the maker",
    title: "Evgeniy — a maker with personal experience",
    text1:
      "Evgeniy first encountered tensor rings as a sceptic: he had tried dozens of bioenergy devices and felt nothing. Then he put on a 188 MHz ring — the heaviness and brain fog cleared within minutes. 'And I became a believer,' he wrote.",
    text2:
      "He started making rings for himself and family. He then realised that quality makers in Ukraine were almost non-existent, and began producing them himself — with special attention to his own energetic state during production. Every product goes through activation, cleansing and frequency calibration before shipping.",
    f1Title: "Activation and calibration",
    f1: "Every ring undergoes special activation and frequency calibration before shipping. This is why the products are felt from the very first minutes.",
    f2Title: "Quality testing",
    f2: "All products are verified with dowsing methods and by experienced tensor ring makers.",
    f3Title: "After-purchase support",
    f3: "Evgeniy personally helps with selection, answers questions and supports clients through the adaptation process.",
    cta: "Message Evgeniy",
  },
});
Object.assign(t.ja, JSON.parse(JSON.stringify(t.en)), {
  nav: {
    about: "製品について",
    catalog: "カタログ",
    how: "選び方",
    blog: "ブログ",
    delivery: "配送",
    video: "動画",
    reviews: "レビュー",
    order: "注文",
  },
  hero: {
    eyebrow: "手作りのテンソル製品",
    title: "テンソルリング — 睡眠・エネルギー・EMF対策に",
    lead: "ほとんどのお客様が数分以内に効果を感じます：頭痛が消え、睡眠が深まり、緊張がほぐれます。あなたの状況に合わせた個別選定 — 発送前に全製品を調整・活性化します。",
    primary: "カタログを見る",
    secondary: "Telegramで相談",
    trust1: "手作業で製作",
    trust2: "周波数の活性化と調整",
    trust3: "購入後サポート",
    card1: "基本の神聖尺度",
    card2Title: "動画 + レビュー",
    card2: "ユーザー体験",
  },
  about: {
    eyebrow: "テンソルリングとは",
    title: "テンソルリングは人のフィールドと共鳴するレゾネーター",
    text1:
      "テンソルリングは神聖幾何学と正確な神聖尺度に基づいて作られます。製作者の説明では、ポジティブなトーションフィールドを形成し、身体・感情・精神の調和、水や空間の構造化をサポートします。",
    text2:
      "作用の性質は、尺度、金属、撚り数、編み方向、最終的なエネルギー調整によって変わります。",
    f1Title: "神聖尺度",
    f1: "Royal Cubit 144 MHz、Lost Cubit 177 MHz、Empowerment 188 MHz、Galactic Cubit など。",
    f2Title: "使い方",
    f2: "頭や首に着ける、睡眠、瞑想、局所使用、水の構造化。",
    f3Title: "個別選定",
    f3: "目的、神経系の状態、血圧、感受性、個人的な反応に合わせて選びます。",
    details: "詳細",
  },
  measures: {
    eyebrow: "基本尺度",
    title: "総合的な働きのための3つの主要周波数",
  },
  catalog: {
    eyebrow: "オンラインショップ",
    title: "Tensor Ukraine 製品カタログ",
    note: "価格は「ベース / 拡張セット」形式：ベースは基本尺度3リング、拡張は首用の大きめ144MHzリングを追加した4リング。在庫と個別相談はTelegramへ。",
    all: "すべて",
    rings: "リング",
    harmonizers: "ハーモナイザー",
    jewelry: "ペンダント・ブレスレット",
    order: "注文",
    details: "詳細",
  },
  how: {
    eyebrow: "選び方",
    title: "目的と身体の反応から始めましょう",
    text: "各製品には独自の特徴があり、人の身体・心理状態もそれぞれです。睡眠、活力、頭痛、EMF対策、瞑想、局所ケア、空間調和など、具体的な目的に合わせて選ぶことをおすすめします。",
  },
  quiz: {
    title: "簡単ガイド",
    label: "今もっとも大切なことは？",
    cta: "選び方を相談",
  },
  blog: { eyebrow: "情報ポータル", title: "ブログと学習資料", read: "読む" },
  video: {
    eyebrow: "動画",
    title: "レビュー、デモ、体験談",
    v1: "テンソルリングの仕組み：メカニズムとトーションフィールド",
    v2: "セット概要：8本撚り・9本撚り・洋白の違い",
    v3: "テンソルリングの生きた感覚 — 自分での実演",
    v4: "睡眠・睁想・EMF対策のためのテンソルリング",
  },
  reviews: {
    eyebrow: "お客様の声",
    title: "レビュー",
    text: "Tensor Ukraineのお客様からの実際のレビュー。以下は施術者、占星術師、一般ユーザーからの動画レビューです。",
    cta: "Telegramで全レビューを見る",
    video: "動画レビュー",
    textHeading: "お客様からのテキストレビュー",
    listenAudio: "Telegramで聴く",
  },
  order: {
    eyebrow: "注文",
    title: "購入方法",
    delivery:
      "配送：ウクライナ国内はNova Poshta、欧州およびその他の国はUkrposhtaまたは民間配送業者の可否を確認します。支払いは100%前払い。製作期間はリング通常2〜7日、複雑な製品は最大14日です。",
  },
  form: {
    title: "無料の選定相談",
    name: "お名前",
    contact: "Telegramまたは電話",
    goal: "ご希望内容",
    submit: "Telegramへ送信",
    security:
      "フォームはサイトにデータを保存せず、Telegramメッセージを作成します。ローカルのidempotency keyと連続送信制限を追加しています。",
    wait: "再送信する前に数秒お待ちください。",
    sent: "作成済みメッセージでTelegramを開きます…",
  },
  faq: { title: "よくある質問", eyebrow: "FAQ" },
  footer: {
    text: "手作りテンソル製品、相談、動画、意識的な選択のための情報資料。",
    contacts: "連絡先",
    disclaimerTitle: "重要",
    disclaimer:
      "本サイトの内容は情報提供であり、医療診断や医師の相談の代替ではありません。効果の説明は製作者資料とユーザーの声に基づきます。",
    privacy: "プライバシーポリシー",
    offer: "公開オファー",
  },
  sticky: "Telegramで連絡",
  master: {
    eyebrow: "製作者について",
    title: "エフゲニー — 自身の体験を持つ製作者",
    text1:
      "エフゲニーは懐疑的な気持ちでテンソルリングと出会いました。多くのバイオエネルギー機器を試したが何も感じなかった。しかし188MHzのリングをつけた瞬間、頭がクリアになり、重さと憂鬱さが数分で消えました。「そして信じるようになった」と彼は書いています。",
    text2:
      "最初は自分と家族のためにリングを作り始めました。その後、ウクライナに質の高い製作者がほとんどいないことに気づき、自分で製作を開始しました。製作中のエネルギー状態に特別な注意を払い、全製品は発送前に活性化・浄化・周波数調整を受けます。",
    f1Title: "活性化と調整",
    f1: "全てのリングは発送前に特別な活性化と周波数調整を受けます。だからこそ、製品は最初の数分から感じられます。",
    f2Title: "品質検査",
    f2: "全製品はダウジングと経験豊富なテンソルリング製作者によって検証されます。",
    f3Title: "購入後サポート",
    f3: "エフゲニーは選定のサポート、質問への回答、適応プロセスのサポートを個人的に行います。",
    cta: "エフゲニーに連絡",
  },
});

const data = {
  measures: {
    uk: [
      [
        "144 МГц",
        "Royal Cubit",
        "Базова міра для фізичного тіла, відновлення, структурування води та м’якої адаптації до сильніших мір.",
      ],
      [
        "177 МГц",
        "Lost Cubit",
        "Емоційний баланс, сон, зниження напруги, підтримка роботи з наміром та внутрішнім станом.",
      ],
      [
        "188 МГц",
        "Empowerment",
        "Робота з внутрішніми процесами, ясністю, голосом, шишкоподібною залозою та цілісною картиною світу.",
      ],
    ],
    ru: [
      [
        "144 МГц",
        "Royal Cubit",
        "Базовая мера для физического тела, восстановления, структурирования воды и мягкой адаптации к более сильным мерам.",
      ],
      [
        "177 МГц",
        "Lost Cubit",
        "Эмоциональный баланс, сон, снижение напряжения, поддержка работы с намерением и внутренним состоянием.",
      ],
      [
        "188 МГц",
        "Empowerment",
        "Работа с внутренними процессами, ясностью, голосом, шишковидной железой и целостной картиной мира.",
      ],
    ],
    en: [
      [
        "144 MHz",
        "Royal Cubit",
        "A base measure for the physical body, recovery, water structuring and gentle adaptation to stronger measures.",
      ],
      [
        "177 MHz",
        "Lost Cubit",
        "Emotional balance, sleep, reduced tension and support for intention-based inner work.",
      ],
      [
        "188 MHz",
        "Empowerment",
        "Inner processes, clarity, voice, pineal gland focus and a more integral worldview.",
      ],
    ],
    ja: [
      [
        "144 MHz",
        "Royal Cubit",
        "身体、回復、水の構造化、より強い尺度への穏やかな適応を支える基本尺度。",
      ],
      [
        "177 MHz",
        "Lost Cubit",
        "感情のバランス、睡眠、緊張の軽減、意図を使った内面ワークをサポート。",
      ],
      [
        "188 MHz",
        "Empowerment",
        "内的プロセス、明晰さ、声、松果体、世界観の統合に関わる尺度。",
      ],
    ],
  },
  products: [
    {
      cat: "rings",
      price: "3 600 / 4 600 грн",
      name: {
        uk: "Мідний комплект 8-к",
        ru: "Медный комплект 8-к",
        en: "Copper 8-strand set",
        ja: "銅 8本撚りセット",
      },
      desc: {
        uk: "М’яка седативна дія: сон, розслаблення, психоемоційний баланс, підтримка при підвищеній напрузі та захист від ЕМІ.",
        ru: "Мягкое седативное действие: сон, расслабление, психоэмоциональный баланс, поддержка при повышенном напряжении и защита от ЭМИ.",
        en: "Gentle calming action for sleep, relaxation, emotional balance, tension support and EMF protection.",
        ja: "睡眠、リラックス、感情バランス、緊張時のサポート、EMF対策に向く穏やかなタイプ。",
      },
    },
    {
      cat: "rings",
      price: "3 600 / 4 600 грн",
      name: {
        uk: "Мідний комплект 9-к",
        ru: "Медный комплект 9-к",
        en: "Copper 9-strand set",
        ja: "銅 9本撚りセット",
      },
      desc: {
        uk: "Більш стимулюючий комплект для тонусу, концентрації, ясності думок і підтримки при зниженому тиску.",
        ru: "Более стимулирующий комплект для тонуса, концентрации, ясности мыслей и поддержки при пониженном давлении.",
        en: "A more stimulating set for tone, focus, mental clarity and low-pressure tendencies.",
        ja: "活力、集中、思考の明晰さ、低めの血圧傾向のサポートに向く刺激的なセット。",
      },
    },
    {
      cat: "rings",
      price: "5 600 / 6 600 грн",
      name: {
        uk: "Комплект 8-к нейзильбер",
        ru: "Комплект 8-к нейзильбер",
        en: "Nickel silver 8-strand set",
        ja: "洋白 8本撚りセット",
      },
      desc: {
        uk: "Преміальний комплект: інтенсивніша робота з ментальним і емоційним рівнями, дзеркальний блиск, срібна пайка.",
        ru: "Премиальный комплект: более интенсивная работа с ментальным и эмоциональным уровнями, зеркальный блеск, серебряная пайка.",
        en: "Premium set with stronger mental and emotional work, mirror shine and silver soldering.",
        ja: "メンタル・感情レベルにより深く働くプレミアムセット。鏡面の輝きと銀ろう付け。",
      },
    },
    {
      cat: "rings",
      price: "5 000 / 6 400 грн",
      name: {
        uk: "9-к 3М: мідь + латунь + нейзильбер",
        ru: "9-к 3М: медь + латунь + нейзильбер",
        en: "9-strand 3M mixed-metal set",
        ja: "9本撚り3M 混合金属セット",
      },
      desc: {
        uk: "Глибша версія 9-к: енергія, ясність, баланс чоловічого й жіночого, фокус для розумової роботи.",
        ru: "Более глубокая версия 9-к: энергия, ясность, баланс мужского и женского, фокус для умственной работы.",
        en: "A deeper 9-strand version for energy, clarity, masculine/feminine balance and mental focus.",
        ja: "エネルギー、明晰さ、男性性・女性性のバランス、思考の集中を支える深い9本撚り。",
      },
    },
    {
      cat: "rings",
      price: "1 800 / 2 800 грн",
      name: {
        uk: "Галактика і Галактичний комплект",
        ru: "Галактика и Галактический комплект",
        en: "Galactic ring and Galactic set",
        ja: "ギャラクティックリング・セット",
      },
      desc: {
        uk: "Одна з найсильніших мір для інтуїції, медитацій, емоційного балансу та роботи з верхніми центрами. Рекомендовано з 144 МГц.",
        ru: "Одна из самых сильных мер для интуиции, медитаций, эмоционального баланса и работы с верхними центрами. Рекомендуется с 144 МГц.",
        en: "One of the strongest measures for intuition, meditation, emotional balance and upper centers. Recommended with 144 MHz.",
        ja: "直感、瞑想、感情バランス、上位センターの働きに向く強力な尺度。144MHzとの併用推奨。",
      },
    },
    {
      cat: "rings",
      price: "6 600 грн",
      name: {
        uk: "18-жильний комплект Великої Піраміди",
        ru: "18-жильный комплект Великой Пирамиды",
        en: "18-strand Great Pyramid set",
        ja: "18本撚り 大ピラミッドセット",
      },
      desc: {
        uk: "Black Cubit + набір «Цілитель» Sacred/Royal: стабілізація, сон, локальна робота з тілом, м’язами, суглобами та зонами напруги.",
        ru: "Black Cubit + набор «Целитель» Sacred/Royal: стабилизация, сон, локальная работа с телом, мышцами, суставами и зонами напряжения.",
        en: "Black Cubit + Sacred/Royal healer pair for stabilization, sleep and local body work with muscles, joints and tension zones.",
        ja: "Black CubitとSacred/Royalヒーラーセット。安定、睡眠、筋肉・関節・緊張部位の局所使用に。",
      },
    },
    {
      cat: "rings",
      price: "3 600 грн",
      name: {
        uk: "333 МГц 18-жильне 3М",
        ru: "333 МГц 18-жильное 3М",
        en: "333 MHz 18-strand 3M ring",
        ja: "333MHz 18本撚り3Mリング",
      },
      desc: {
        uk: "Заземлення, серцевий центр, інтуїтивне сприйняття, вода, намір, тілесність і внутрішня цілісність.",
        ru: "Заземление, сердечный центр, интуитивное восприятие, вода, намерение, телесность и внутренняя целостность.",
        en: "Grounding, heart center, intuitive perception, water, intention, embodiment and inner wholeness.",
        ja: "グラウンディング、ハートセンター、直感、水、意図、身体感覚、内的統合。",
      },
    },
    {
      cat: "harmonizers",
      price: "9 000 / 12 000 грн",
      name: {
        uk: "Просторовий гармонізатор",
        ru: "Пространственный гармонизатор",
        en: "Space tensor harmonizer",
        ja: "空間テンソルハーモナイザー",
      },
      desc: {
        uk: "14 кілець у сакральній геометрії для гармонізації приміщення, сну, емоційного фону, медитацій і роботи з простором.",
        ru: "14 колец в сакральной геометрии для гармонизации помещения, сна, эмоционального фона, медитаций и работы с пространством.",
        en: "14 rings in sacred geometry for space harmonization, sleep, emotional atmosphere, meditation and room energy work.",
        ja: "14個のリングによる神聖幾何学構造。空間、睡眠、感情環境、瞑想をサポート。",
      },
    },
    {
      cat: "harmonizers",
      price: "9 900 грн",
      name: {
        uk: "Галактичний гармонізатор людини",
        ru: "Галактический гармонизатор человека",
        en: "Galactic human harmonizer",
        ja: "ギャラクティック・ヒューマンハーモナイザー",
      },
      desc: {
        uk: "Спрямований насамперед на людину: тіло, свідомість, енергоструктури, медитації та глибоку внутрішню роботу.",
        ru: "Направлен прежде всего на человека: тело, сознание, энергоструктуры, медитации и глубокую внутреннюю работу.",
        en: "Focused primarily on the person: body, consciousness, energetic structures, meditation and deep inner work.",
        ja: "人そのもの、身体、意識、エネルギー構造、瞑想、深い内面ワークに焦点。",
      },
    },
    {
      cat: "jewelry",
      price: "7 000 грн",
      name: {
        uk: "Енергетичний кулон 764 МГц",
        ru: "Энергетический кулон 764 МГц",
        en: "764 MHz energy pendant",
        ja: "764MHz エネルギーペンダント",
      },
      desc: {
        uk: "15 кілець у формі Семені Життя: захист, ущільнення аури, серцевий центр, намір і повсякденна носка.",
        ru: "15 колец в форме Семени Жизни: защита, уплотнение ауры, сердечный центр, намерение и повседневная носка.",
        en: "15 Seed-of-Life rings for protection, aura density, heart center, intention work and daily wear.",
        ja: "生命の種の形をした15リング。保護、オーラ、ハート、意図、日常使用に。",
      },
    },
    {
      cat: "jewelry",
      price: "2 000 грн",
      name: {
        uk: "Набір браслетів з нейзильберу",
        ru: "Набор браслетов из нейзильбера",
        en: "Nickel silver bracelet set",
        ja: "洋白ブレスレットセット",
      },
      desc: {
        uk: "8- і 18-жильні браслети для рук: локальна дія, захист у взаємодії, енергія рук, вода.",
        ru: "8- и 18-жильные браслеты для рук: локальное действие, защита во взаимодействии, энергия рук, вода.",
        en: "8- and 18-strand bracelets for local hand support, interaction protection, hand energy and water use.",
        ja: "8本・18本撚りブレスレット。手の局所サポート、対人時の保護、水への使用。",
      },
    },
    {
      cat: "jewelry",
      price: "1 600 / 1 800 грн",
      name: {
        uk: "Пілюля Острогорa",
        ru: "Пилюля Острогора",
        en: "Ostrogor protective amulet",
        ja: "オストロゴル保護アミュレット",
      },
      desc: {
        uk: "Захисний амулет для нейтралізації негативного енергетичного впливу, окремо або разом з кільцями.",
        ru: "Защитный амулет для нейтрализации негативного энергетического воздействия, отдельно или вместе с кольцами.",
        en: "A protective amulet intended to neutralize negative energetic influence, separately or with rings.",
        ja: "ネガティブなエネルギー影響の中和を目的とした保護アミュレット。",
      },
    },
  ],
  howList: {
    uk: [
      "8-к обирають, коли потрібні розслаблення, сон, м’яка підтримка нервової системи.",
      "9-к краще підходять для тонусу, концентрації та активного дня.",
      "Комплекти 144 / 177 / 188 МГц дають найширший спектр при спільному використанні.",
      "Галактику бажано поєднувати з 144 МГц, щоб тілу було легше адаптуватися.",
      "На старті використовуйте дозовано й уважно відстежуйте самопочуття.",
    ],
    ru: [
      "8-ки выбирают, когда нужны расслабление, сон, мягкая поддержка нервной системы.",
      "9-ки лучше подходят для тонуса, концентрации и активного дня.",
      "Комплекты 144 / 177 / 188 МГц дают самый широкий спектр при совместном использовании.",
      "Галактику желательно сочетать с 144 МГц, чтобы телу было легче адаптироваться.",
      "На старте используйте дозировано и внимательно отслеживайте самочувствие.",
    ],
    en: [
      "Choose 8-strand sets for relaxation, sleep and gentle nervous system support.",
      "Choose 9-strand sets for tone, focus and an active day.",
      "144 / 177 / 188 MHz sets provide the widest spectrum when used together.",
      "Galactic is best paired with 144 MHz for easier body adaptation.",
      "Start gradually and observe your body response.",
    ],
    ja: [
      "リラックス、睡眠、神経系の穏やかなサポートには8本撚り。",
      "活力、集中、活動的な日には9本撚り。",
      "144 / 177 / 188 MHzのセットは併用で広い範囲をカバー。",
      "ギャラクティックは身体の適応のため144MHzとの併用がおすすめ。",
      "最初は短時間から始め、身体の反応を観察してください。",
    ],
  },
  goals: {
    uk: [
      [
        "sleep",
        "Сон і розслаблення",
        "Мідні 8-к або 177 МГц гармонізатор біля ліжка. Починати дозовано.",
      ],
      [
        "focus",
        "Фокус і тонус",
        "Мідні 9-к або 9-к 3М; якщо є підвищений тиск — краще узгодити індивідуально.",
      ],
      [
        "emf",
        "Захист від ЕМІ",
        "Комплект основних мір 144 / 177 / 188 МГц; максимальний ефект — голова + шия.",
      ],
      [
        "meditation",
        "Медитації та інтуїція",
        "Галактика з 144 МГц або 333 МГц 3М для серцевого центру та наміру.",
      ],
      [
        "body",
        "Локальна робота з тілом",
        "18-жильний набір «Цілитель» Sacred + Royal або 144 МГц для прикладання.",
      ],
    ],
    ru: [
      [
        "sleep",
        "Сон и расслабление",
        "Медные 8-ки или гармонизатор 177 МГц возле кровати. Начинать дозировано.",
      ],
      [
        "focus",
        "Фокус и тонус",
        "Медные 9-ки или 9-ки 3М; при повышенном давлении лучше согласовать индивидуально.",
      ],
      [
        "emf",
        "Защита от ЭМИ",
        "Комплект основных мер 144 / 177 / 188 МГц; максимальный эффект — голова + шея.",
      ],
      [
        "meditation",
        "Медитации и интуиция",
        "Галактика с 144 МГц или 333 МГц 3М для сердечного центра и намерения.",
      ],
      [
        "body",
        "Локальная работа с телом",
        "18-жильный набор «Целитель» Sacred + Royal или 144 МГц для прикладывания.",
      ],
    ],
    en: [
      [
        "sleep",
        "Sleep and relaxation",
        "Copper 8-strand set or 177 MHz harmonizer near the bed. Start gradually.",
      ],
      [
        "focus",
        "Focus and tone",
        "Copper 9-strand or 9-strand 3M; if blood pressure is high, clarify individually.",
      ],
      [
        "emf",
        "EMF protection",
        "Core 144 / 177 / 188 MHz set; strongest use case is head + neck.",
      ],
      [
        "meditation",
        "Meditation and intuition",
        "Galactic with 144 MHz or 333 MHz 3M for heart center and intention work.",
      ],
      [
        "body",
        "Local body work",
        "18-strand Sacred + Royal “Healer” pair or 144 MHz for local application.",
      ],
    ],
    ja: [
      [
        "sleep",
        "睡眠とリラックス",
        "銅8本撚り、またはベッド近くの177MHzハーモナイザー。短時間から開始。",
      ],
      [
        "focus",
        "集中と活力",
        "銅9本撚りまたは9本撚り3M。血圧が高い場合は個別相談推奨。",
      ],
      [
        "emf",
        "EMF対策",
        "144 / 177 / 188 MHzの基本セット。頭＋首での使用がより強い。",
      ],
      [
        "meditation",
        "瞑想と直感",
        "ギャラクティック＋144MHz、または333MHz 3M。",
      ],
      [
        "body",
        "局所ケア",
        "18本撚り「ヒーラー」Sacred + Royal、または144MHz。",
      ],
    ],
  },
  blog: {
    uk: [
      [
        "Що таке тензорне кільце",
        "Сакральні міри, торсійне поле, історія технології та умови коректної роботи.",
        "articles/what-is-tensor-ring.html",
        15,
      ],
      [
        "Як підібрати й використовувати",
        "8-к, 9-к, нейзильбер, Галактика, Black Cubit, 333 МГц і сценарії застосування.",
        "articles/how-to-choose-and-use.html",
        12,
      ],
      [
        "Асортимент, вартість і властивості",
        "Повний каталог виробів Tensor Ukraine, комплекти, гармонізатори, кулони й браслети.",
        "articles/catalog-prices-properties.html",
        8,
      ],
      [
        "Замовлення, оплата, доставка",
        "Умови замовлення, виготовлення, доставки, перевірки, чистки та активації виробів.",
        "articles/order-payment-delivery.html",
        5,
      ],
      [
        "18-жильний комплект Великої Піраміди",
        "Black Cubit, набір «Цілитель», Sacred + Royal, сценарії використання та ціни.",
        "articles/great-pyramid-18-strand-set.html",
        8,
      ],
      [
        "Просторовий тензорний гармонізатор",
        "Гармонізатори 144 і 177 МГц для простору, сну, медитацій та емоційного фону.",
        "articles/space-tensor-harmonizer.html",
        6,
      ],
      [
        "Кулон і Галактичний гармонізатор",
        "Кулон 764 МГц, Галактичний гармонізатор людини, мідь і нейзильбер.",
        "articles/pendant-and-galactic-harmonizer.html",
        6,
      ],
      [
        "ЕМІ, 5G і магнітні бурі",
        "Електромагнітне навантаження та описаний механізм демодуляції сигналу кільцями.",
        "articles/emf-5g-magnetic-storms-protection.html",
        7,
      ],
    ],
    ru: [
      [
        "Что такое тензорное кольцо",
        "Сакральные меры, торсионное поле, история технологии и условия корректной работы.",
        "articles/what-is-tensor-ring.html",
        15,
      ],
      [
        "Как подобрать и использовать",
        "8-ки, 9-ки, нейзильбер, Галактика, Black Cubit, 333 МГц и сценарии применения.",
        "articles/how-to-choose-and-use.html",
        12,
      ],
      [
        "Ассортимент, стоимость и свойства",
        "Полный каталог изделий Tensor Ukraine, комплекты, гармонизаторы, кулоны и браслеты.",
        "articles/catalog-prices-properties.html",
        8,
      ],
      [
        "Заказ, оплата, доставка",
        "Условия заказа, изготовления, доставки, проверки, чистки и активации изделий.",
        "articles/order-payment-delivery.html",
        5,
      ],
      [
        "18-жильный комплект Великой Пирамиды",
        "Black Cubit, набор «Целитель», Sacred + Royal, сценарии использования и цены.",
        "articles/great-pyramid-18-strand-set.html",
        8,
      ],
      [
        "Пространственный тензорный гармонизатор",
        "Гармонизаторы 144 и 177 МГц для пространства, сна, медитаций и эмоционального фона.",
        "articles/space-tensor-harmonizer.html",
        6,
      ],
      [
        "Кулон и Галактический гармонизатор",
        "Кулон 764 МГц, Галактический гармонизатор человека, медь и нейзильбер.",
        "articles/pendant-and-galactic-harmonizer.html",
        6,
      ],
      [
        "ЭМИ, 5G и магнитные бури",
        "Электромагнитная нагрузка и описанный механизм демодуляции сигнала кольцами.",
        "articles/emf-5g-magnetic-storms-protection.html",
        7,
      ],
    ],
    en: [
      [
        "What is a tensor ring",
        "Sacred measures, torsion field, technology history and conditions for correct work.",
        "articles/what-is-tensor-ring.html",
        15,
      ],
      [
        "How to choose and use",
        "8-strand, 9-strand, nickel silver, Galactic, Black Cubit, 333 MHz and use scenarios.",
        "articles/how-to-choose-and-use.html",
        12,
      ],
      [
        "Catalog, prices and properties",
        "Full Tensor Ukraine product catalog: sets, harmonizers, pendants and bracelets.",
        "articles/catalog-prices-properties.html",
        8,
      ],
      [
        "Order, payment and delivery",
        "Order, production, delivery, checking, cleansing and activation terms.",
        "articles/order-payment-delivery.html",
        5,
      ],
      [
        "18-strand Great Pyramid set",
        "Black Cubit, Healer set, Sacred + Royal, use scenarios and prices.",
        "articles/great-pyramid-18-strand-set.html",
        8,
      ],
      [
        "Space tensor harmonizer",
        "144 and 177 MHz harmonizers for space, sleep, meditation and emotional atmosphere.",
        "articles/space-tensor-harmonizer.html",
        6,
      ],
      [
        "Pendant and Galactic harmonizer",
        "764 MHz pendant, Galactic human harmonizer, copper and nickel silver versions.",
        "articles/pendant-and-galactic-harmonizer.html",
        6,
      ],
      [
        "EMF, 5G and magnetic storms",
        "Electromagnetic load and the described ring-based signal demodulation mechanism.",
        "articles/emf-5g-magnetic-storms-protection.html",
        7,
      ],
    ],
    ja: [
      [
        "テンソルリングとは",
        "神聖尺度、トーションフィールド、技術の歴史、正しく働く条件。",
        "articles/what-is-tensor-ring.html",
        15,
      ],
      [
        "選び方と使い方",
        "8本撚り、9本撚り、洋白、ギャラクティック、Black Cubit、333MHz。",
        "articles/how-to-choose-and-use.html",
        12,
      ],
      [
        "カタログ、価格、特徴",
        "Tensor Ukraineの製品、セット、ハーモナイザー、ペンダント、ブレスレット。",
        "articles/catalog-prices-properties.html",
        8,
      ],
      [
        "注文、支払い、配送",
        "注文、製作、配送、確認、浄化、調整の条件。",
        "articles/order-payment-delivery.html",
        5,
      ],
      [
        "18本撚り 大ピラミッドセット",
        "Black Cubit、ヒーラーセット、Sacred + Royal、使い方と価格。",
        "articles/great-pyramid-18-strand-set.html",
        8,
      ],
      [
        "空間テンソルハーモナイザー",
        "144MHzと177MHzの空間、睡眠、睁想、感情環境向けハーモナイザー。",
        "articles/space-tensor-harmonizer.html",
        6,
      ],
      [
        "ペンダントとギャラクティックハーモナイザー",
        "764MHzペンダント、人向けギャラクティックハーモナイザー、銅と洋白。",
        "articles/pendant-and-galactic-harmonizer.html",
        6,
      ],
      [
        "EMF、5G、磁気嵐",
        "電磁負荷とリングによる信号デモジュレーションの説明。",
        "articles/emf-5g-magnetic-storms-protection.html",
        7,
      ],
    ],
  },
  steps: {
    uk: [
      "Ознайомтеся з каталогом і матеріалами блогу.",
      "Опишіть свій запит у Telegram: стан, задачі, чутливість, досвід.",
      "Майстер допомагає з підбором, розміром і сценарієм використання.",
      "Після оплати виріб виготовляється, перевіряється, очищується й активується перед відправкою.",
    ],
    ru: [
      "Ознакомьтесь с каталогом и материалами блога.",
      "Опишите свой запрос в Telegram: состояние, задачи, чувствительность, опыт.",
      "Мастер помогает с подбором, размером и сценарием использования.",
      "После оплаты изделие изготавливается, проверяется, очищается и активируется перед отправкой.",
    ],
    en: [
      "Review the catalog and blog materials.",
      "Describe your request in Telegram: state, goals, sensitivity and experience.",
      "The maker helps with product selection, size and use scenario.",
      "After payment, the product is made, checked, cleansed and activated before shipping.",
    ],
    ja: [
      "カタログとブログ資料を確認します。",
      "Telegramで状態、目的、感受性、経験を伝えます。",
      "製作者が選定、サイズ、使い方をサポートします。",
      "支払い後、製作・確認・浄化・調整を行い発送します。",
    ],
  },
  faq: {
    uk: [
      [
        "Чи можна ділитися кільцями?",
        "Краще мати особисті кільця. Усередині сім’ї спільне використання можливе, але навіть там бажано мати власний комплект.",
      ],
      [
        "Чи можуть быть сильні відчуття?",
        "На старті можливі інтенсивні реакції. Рекомендовано дозувати використання й поступово збільшувати час.",
      ],
      [
        "Чи замінює це медицину?",
        "Ні. Сайт має інформаційний характер. При захворюваннях звертайтеся до лікаря.",
      ],
      [
        "Як швидко настає ефект?",
        "Більшість клієнтів відчувають ефект з перших хвилин носіння. У деяких — накопичувальний ефект: він підсилюється протягом кількох днів і тижнів. Все залежить від стану організму, чутливості та індивідуальних особливостей поля.",
      ],
      [
        "Що якщо я нічого не відчуваю?",
        "Це нормально — чутливість у всіх різна. Продовжуйте використовувати дозовано: кільця працюють навіть коли ефект не відчувається напряму. Багато клієнтів починають помічати зміни через кілька днів: глибший сон, менше роздратованості, більше енергії вранці.",
      ],
      [
        "У чому різниця між 8-к та 9-к?",
        "8-жильні (8-к) — м'яка, заспокійлива дія. Ідеальні для сну, розслаблення, зниження тривоги і підвищеного тиску. 9-жильні (9-к) — більш стимулюючі: підвищують тонус, концентрацію і ясність думок. Не рекомендовані при гіпертонії та високій збудливості. Якщо сумніваєтесь — починайте з 8-к.",
      ],
      [
        "Чи можна дітям?",
        "Так, кільця безпечні для дітей. їх кладуть під подушку дитині або розміщують у узголів'я ліжка. Рекомендується починати з невеликих доз і стежити за самопочуттям, особливо у чутливих дітей.",
      ],
      [
        "Чим ваші кільця відрізняються від інших виробників?",
        "Головна відмінність — енергетична складова. Кожен виріб проходить спеціальну активацію, очищення від сторонніх впливів та налаштування на еталонні частоти. Кільця виготовляються у стані внутрішнього балансу та чистоти наміру. Саме тому вони відчуваються з перших хвилин.",
      ],
      [
        "Як доглядати за кільцями?",
        "Мідні кільця з часом темніють — це нормальний процес окиснення. Для очищення достатньо промити теплою водою з м'яким милом. Нейзильберні вироби темніють значно повільніше і довго зберігають дзеркальний блиск. Зберігати краще окремо від інших металевих предметів.",
      ],
      [
        "Чи є гарантія та повернення?",
        "Вироби виготовляються індивідуально під кожне замовлення та проходять перевірку перед відправкою. Якщо ви отримали виріб з браком — напишіть у Telegram, розберемося. Умови повернення краще уточнити заздалегідь при замовленні.",
      ],
    ],
    ru: [
      [
        "Можно ли делиться кольцами?",
        "Лучше иметь личные кольца. Внутри семьи совместное использование возможно, но даже там желательно иметь свой комплект.",
      ],
      [
        "Могут ли быть сильные ощущения?",
        "На старте возможны интенсивные реакции. Рекомендуется дозировать использование и постепенно увеличивать время.",
      ],
      [
        "Заменяет ли это медицину?",
        "Нет. Сайт носит информационный характер. При заболеваниях обращайтесь к врачу.",
      ],
      [
        "Как быстро наступает эффект?",
        "Большинство клиентов ощущают эффект с первых минут ношения. У некоторых — накопительный эффект: он усиливается в течение нескольких дней и недель. Всё зависит от состояния организма, чувствительности и индивидуальных особенностей поля.",
      ],
      [
        "Что если я ничего не чувствую?",
        "Это нормально — чувствительность у всех разная. Продолжайте использовать дозированно: кольца работают даже когда эффект не ощущается напрямую. Многие начинают замечать изменения спустя несколько дней: более глубокий сон, меньше раздражительности, больше энергии утром.",
      ],
      [
        "В чём разница между 8-к и 9-к?",
        "8-жильные (8-к) — мягкое, успокаивающее действие. Идеальны для сна, расслабления, снижения тревоги и повышенного давления. 9-жильные (9-к) — более стимулирующие: повышают тонус, концентрацию и ясность мыслей. Не рекомендуются при гипертонии и высокой возбудимости. Если сомневаетесь — начинайте с 8-к.",
      ],
      [
        "Можно ли детям?",
        "Да, кольца безопасны для детей. Их кладут под подушку ребёнку или размещают у изголовья кровати. Рекомендуется начинать с небольших доз и следить за самочувствием, особенно у чувствительных детей.",
      ],
      [
        "Чем ваши кольца отличаются от других производителей?",
        "Главное отличие — энергетическая составляющая. Каждое изделие проходит специальную активацию, очищение от посторонних влияний и настройку на эталонные частоты. Кольца изготавливаются в состоянии внутреннего баланса и чистоты намерения. Именно поэтому они ощущаются с первых минут — тогда как кольца других производителей могут не ощущаться совсем.",
      ],
      [
        "Как ухаживать за кольцами?",
        "Медные кольца со временем темнеют — это нормальный процесс окисления. Для чистки достаточно промыть тёплой водой с мягким мылом. Нейзильберные изделия темнеют значительно медленнее и долго сохраняют зеркальный блеск. Хранить лучше отдельно от других металлических предметов.",
      ],
      [
        "Есть ли гарантия и возврат?",
        "Изделия изготавливаются индивидуально под каждый заказ и проходят проверку перед отправкой. Если вы получили изделие с браком — напишите в Telegram, разберёмся. По вопросам возврата и условиям лучше уточнить заранее при заказе.",
      ],
    ],
    en: [
      [
        "Can rings be shared?",
        "Personal rings are preferable. Sharing within a family can be acceptable, but individual sets are still recommended.",
      ],
      [
        "Can sensations be intense?",
        "Initial reactions may be intense. Use gradually and increase time step by step.",
      ],
      [
        "Does this replace medicine?",
        "No. The site is informational. Consult a doctor for medical conditions.",
      ],
      [
        "How quickly does the effect appear?",
        "Most clients feel the effect within the first minutes of use. For some it is cumulative: it builds over days and weeks. It depends on the state of your body, sensitivity and individual field characteristics.",
      ],
      [
        "What if I feel nothing?",
        "That is normal — sensitivity varies. Keep using them gradually: the rings work even when no direct effect is felt. Many people notice changes after a few days: deeper sleep, less irritability, more energy in the morning.",
      ],
      [
        "What is the difference between 8-strand and 9-strand?",
        "8-strand (8-к) — gentle, calming action. Ideal for sleep, relaxation, reducing anxiety and high blood pressure. 9-strand (9-к) — more stimulating: boosts energy, concentration and mental clarity. Not recommended with hypertension or high nervous excitability. When in doubt, start with 8-strand.",
      ],
      [
        "Can children use them?",
        "Yes, the rings are safe for children. They are placed under a child's pillow or near the head of the bed. Start with shorter durations and observe the child's response, especially for sensitive children.",
      ],
      [
        "What makes your rings different from other makers?",
        "The key difference is the energetic component. Every product goes through special activation, cleansing from outside influences and frequency calibration. Rings are made in a state of inner balance and clean intention. That is why they are felt from the first minutes, while rings from other makers may not be felt at all.",
      ],
      [
        "How do I care for the rings?",
        "Copper rings darken over time — that is normal oxidation. To clean, rinse with warm water and mild soap. Nickel silver rings darken much more slowly and keep their mirror finish for a long time. Store separately from other metal objects.",
      ],
      [
        "Is there a guarantee or return policy?",
        "Products are made individually per order and checked before shipping. If you receive a defective item, message us on Telegram and we will sort it out. For return conditions, please clarify at the time of ordering.",
      ],
    ],
    ja: [
      [
        "リングを共有できますか？",
        "個人用リングが望ましいです。家族内での共有は可能ですが、個別セットを推奨します。",
      ],
      [
        "強い感覚が出ることは？",
        "最初は反応が強い場合があります。短時間から徐々に増やしてください。",
      ],
      [
        "医療の代替ですか？",
        "いいえ。情報提供のみです。病気の場合は医師に相談してください。",
      ],
      [
        "効果はどのくらいで現れますか？",
        "ほとんどのお客様は使用開始から数分以内に効果を感じます。蓄積効果として数日・数週間かけて強まる方もいます。体の状態、感受性、個人のフィールドによって異なります。",
      ],
      [
        "何も感じない場合は？",
        "感受性は人それぞれなので正常です。少量から継続して使用してください。直接感じなくても効果はあります。数日後に変化に気づく方が多いです：より深い睡眠、イライラの減少、朝のエネルギー増加。",
      ],
      [
        "8本撚りと 9本撚りの違いは？",
        "8本撚りは穏やかで鎮静作用があり、睡眠・リラックス・不安軽減・高血圧に最適です。9本撚りはより刺激的で、活力・集中力・思考の明晰さを高めます。高血圧や過敏な方には推奨しません。迷ったら 8本撚りから始めてください。",
      ],
      [
        "子供でも使えますか？",
        "はい、リングは子供にも安全です。子供の枕の下や枕元に置きます。敏感な子供には特に短時間から始め、様子を観察することをお勧めします。",
      ],
      [
        "他の製作者のリングとの違いは？",
        "最大の違いはエネルギー的な要素です。全製品が特別な活性化、外部影響の浄化、周波数調整を経ます。リングは内的バランスと純粋な意図の状態で製作されます。だからこそ最初の数分から感じられ、他の製作者のリングが全く感じられないことと対照的です。",
      ],
      [
        "リングのお手入れ方法は？",
        "銅のリングは時間とともに黒ずみます — これは正常な酸化です。ぬるま湯と中性洗剤で洗い流してください。洋白製品は黒ずみが遅く、鏡面の輝きが長続きます。他の金属製品とは別に保管してください。",
      ],
      [
        "保証と返品ポリシーはありますか？",
        "製品は注文ごとに個別に製作され、発送前に検査を受けます。不良品を受け取った場合は Telegramへご連絡ください。返品条件については注文時に事前にご確認ください。",
      ],
    ],
  },
  textReviews: [
    {
      name: "Катерина",
      handle: "@Katerina_beautycolorist",
      audio: "https://t.me/tensorUkraineOtziv/322",
      ru: "Неделю назад сняла гипс с ноги после перелома. Нога болела весь день. Решила одеть кольцо 144. Я в шоке — боль прошла и я даже могу пальцами пошевелить. Как это возможно, не понимаю, но это чудо какое-то 👍",
      uk: "Тиждень тому зняла гіпс з ноги після перелому. Нога боліла весь день. Вирішила одягнути кільце 144. Я в шоці — біль пройшов і я навіть можу пальцями поворухнути. Як це можливо, не розумію, але це якесь диво 👍",
      en: "I removed the cast from my foot after a fracture a week ago. The leg ached all day. I decided to put on the 144 ring. I'm in shock \u2014 the pain is gone and I can even wiggle my toes. How is this possible, I don't understand, but it's a miracle \ud83d\udc4d",
      ja: "\u9aa8\u6298\u5f8c1\u9031\u9593\u524d\u306b\u30ae\u30d7\u30b9\u3092\u5916\u3057\u305f\u8db3\u304c\u4e00\u65e5\u4e2d\u75db\u3093\u3067\u3044\u307e\u3057\u305f\u3002144\u306e\u30ea\u30f3\u30b0\u3092\u3064\u3051\u305f\u3089\u75db\u307f\u304c\u6d88\u3048\u3001\u6307\u3082\u52d5\u304b\u305b\u308b\u3088\u3046\u306b\u3002\u3069\u3046\u3057\u3066\u53ef\u80fd\u306a\u306e\u304b\u5206\u304b\u308a\u307e\u305b\u3093\u304c\u3001\u5947\u8de1\u3067\u3059\ud83d\udc4d",
    },
    {
      name: "Марина М.",
      handle: "",
      audio: "https://t.me/tensorUkraineOtziv/324",
      ru: "У меня 8-ки. Первый вечер — захотелось спать, заснула легко, снились сны, которые помнила утром (раньше такого не было). Прикладывала 144 к суставам — боль от пяточной шпоры и зубная боль прошли. На работу ношу с собой — защищаюсь от отрицательных энергий.",
      uk: "У мене 8-ки. Перший вечір — захотілося спати, заснула легко, снилися сни, які пам’ятала вранці (раніше такого не було). Прикладала 144 до суглобів — біль від п’яткової шпори та зубний біль пройшли. На роботу ношу з собою.",
      en: "I have the 8-strand set. First evening \u2014 felt sleepy, fell asleep easily, had dreams I remembered in the morning (never happened before). Applied the 144 ring to joints \u2014 heel spur pain and toothache went away. I carry it to work for energy protection.",
      ja: "8\u672c\u649a\u308a\u30bb\u30c3\u30c8\u3092\u6301\u3063\u3066\u3044\u307e\u3059\u3002\u521d\u591c\u306f\u3059\u3050\u7720\u308c\u3001\u671d\u307e\u3067\u899a\u3048\u3066\u3044\u308b\u5922\u3092\u898b\u307e\u3057\u305f\uff08\u4ee5\u524d\u306f\u306a\u304b\u3063\u305f\uff09\u3002144\u3092\u95a2\u7bc0\u306b\u5f53\u3066\u308b\u3068\u8e35\u306e\u8bbe\u8abf\u3068\u6b6f\u75db\u304c\u6d88\u3048\u307e\u3057\u305f\u3002\u8077\u5834\u306b\u3082\u6301\u3063\u3066\u884c\u304d\u307e\u3059\u3002",
    },
    {
      name: "Виви",
      handle: "",
      audio: "https://t.me/tensorUkraineOtziv/326",
      ru: "Последние 30 лет головную боль без таблеток снять не получалось. Три раза надевала кольца при сильной боли — проходила за 10–15 минут. Одна из них была сегодня в 5 утра — просто положила 144 и 177 на лицо, и через 10 минут боль утихла. В шоке от результата.",
      uk: "Останні 30 років головний біль без таблеток зняти не вдавалося. Тричі одягала кільця при сильному болю — проходив за 10–15 хвилин. Один раз сьогодні о 5 ранку — поклала 144 і 177 на обличчя, і за 10 хвилин біль стих. В шоці від результату.",
      en: "For the last 30 years I couldn't deal with headaches without pills. Three times I put on the rings during strong pain \u2014 gone in 10\u201315 minutes. One time today at 5am \u2014 just put 144 and 177 on my face, and in 10 minutes the pain eased. Shocked by the result.",
      ja: "30\u5e74\u9593\u3001\u85ac\u306a\u3057\u306b\u982d\u75db\u3092\u89e3\u6d88\u3067\u304d\u307e\u305b\u3093\u3067\u3057\u305f\u3002\u5f37\u3044\u75db\u307f\u306e\u6642\u306b3\u56de\u30ea\u30f3\u30b0\u3092\u3064\u3051\u305f\u3089 10\uff5e15\u5206\u3067\u6d88\u3048\u307e\u3057\u305f\u3002\u4eca\u65e5\u3082\u671d5\u6642\u306b 144\u3068 177\u3092\u9854\u306b\u7f6e\u3044\u305f\u3089 10\u5206\u3067\u75db\u307f\u304c\u5f15\u304d\u307e\u3057\u305f\u3002\u7d50\u679c\u306b\u99a8\u3044\u3066\u3044\u307e\u3059\u3002",
    },
    {
      name: "Ирина Н.",
      handle: "",
      audio: "https://t.me/tensorUkraineOtziv/328",
      ru: "Межрёберная невралгия схватила — не вздохнуть, не повернуться. Обычно лечится 5 дней медикаментами. Приложила кольцо на 20 минут — боль начала стихать. Через 2 часа прошла полностью. Евгений, ещё раз моя благодарность за вашу работу \ud83d\ude4f",
      uk: "Схопила міжреберна невралгія — не вдихнути, не повернутися. Зазвичай лікується 5 днів медикаментами. Поклала кільце на 20 хвилин — біль почав стихати. Через 2 години пройшов повністю \ud83d\ude4f",
      en: "Intercostal neuralgia hit \u2014 couldn't breathe or turn. Usually takes 5 days of medication. Applied the ring for 20 minutes \u2014 pain started fading. Completely gone after 2 hours. Evgeniy, thank you so much for your work \ud83d\ude4f",
      ja: "\u808b\u9593\u795e\u7d4c\u75db\u3067\u606f\u3082\u3067\u304d\u305a\u8eab\u52d5\u304d\u3082\u53d6\u308c\u307e\u305b\u3093\u3067\u3057\u305f\u3002\u901a\u5e38\u306f5\u65e5\u9593\u306e\u6295\u85ac\u6cbb\u7642\u304c\u5fc5\u8981\u3067\u3059\u3002\u30ea\u30f3\u30b0\u3092 20\u5206\u5f53\u3066\u305f\u3089\u75db\u307f\u304c\u548c\u3089\u304e\u30012\u6642\u9593\u5f8c\u306b\u5b8c\u5168\u306b\u6d88\u3048\u307e\u3057\u305f \ud83d\ude4f",
    },
    {
      name: "Светлана",
      handle: "",
      audio: "https://t.me/tensorUkraineOtziv/330",
      ru: "Сон абсолютно спокойный — засыпаю и не слышу даже ночных сирен. Это просто чудо. Подъём лёгкий, нет усталости прошлого дня! Выхожу в город с кольцами — раньше без них возвращалась с ног валилась, сейчас чувствую себя отлично. Они работают на 1000%!",
      uk: "Сон абсолютно спокійний — засинаю і не чую навіть нічних сирен. Це просто диво. Підйом легкий, немає втоми минулого дня! Виходжу в місто з кільцями — раніше без них поверталася ледве на ногах, тепер почуваюся чудово. Вони працюють на 1000%!",
      en: "Sleep is absolutely peaceful \u2014 I fall asleep and don't even hear air raid sirens at night. It's a miracle. Wake up fresh, no leftover tiredness! I go out to the city with the rings \u2014 before I'd come home dead on my feet, now I feel great. They work 1000%!",
      ja: "\u7761\u7720\u304c\u5b8c\u5168\u306b\u7a4f\u3084\u304b\u306b\u306a\u308a\u307e\u3057\u305f\u3002\u591c\u306e\u8b66\u5831\u97f3\u3055\u3048\u3082\u805e\u3053\u3048\u305a\u306b\u7720\u308c\u307e\u3059\u3002\u3053\u308c\u306f\u5947\u8de1\u3067\u3059\u3002\u671d\u306f\u723d\u5feb\u3067\u75b2\u308c\u304c\u6b8b\u308a\u307e\u305b\u3093\u3002\u8857\u306b\u51fa\u304b\u3051\u3066\u3082\u30ea\u30f3\u30b0\u306e\u304a\u304b\u3052\u3067\u5143\u6c17\u3067\u3059\u30021000\uff05\u52b9\u679c\u304c\u3042\u308a\u307e\u3059\uff01",
    },
    {
      name: "Татьяна",
      handle: "Болгария",
      ru: "Евгению большое спасибо за беспокойство — пришлось просить людей помочь с доставкой в Болгарию, но кольца благополучно доехали! Ощущения очень приятные и положительные эмоции переполняют. Чувствую энергию по всему телу — очень приятную. СпасиБо от всей души!",
      uk: "Євгенію велике дякую за турботу — довелося просити людей допомогти з доставкою до Болгарії, але кільця благополучно доїхали! Відчуття дуже приємні та позитивні емоції переповнюють. Відчуваю енергію по всьому тілу — дуже приємну. Дякую від усієї душі!",
      en: "Big thanks to Evgeniy \u2014 had to ask people to help deliver to Bulgaria, but the rings arrived safely! Sensations are very pleasant and positive emotions are overwhelming. I feel energy throughout my body \u2014 very pleasant. Thank you from the bottom of my heart!",
      ja: "\u30a8\u30d5\u30b2\u30cb\u30fc\u3078\u5927\u304d\u306a\u611f\u8b1d\u3092 \u2014 \u30d6\u30eb\u30ac\u30ea\u30a2\u3078\u306e\u914d\u9001\u3092\u4eba\u306b\u983c\u3080\u5fc5\u8981\u304c\u3042\u308a\u307e\u3057\u305f\u304c\u3001\u30ea\u30f3\u30b0\u306f\u7121\u4e8b\u5c4a\u304d\u307e\u3057\u305f\uff01\u611f\u899a\u304c\u3068\u3066\u3082\u5fc3\u5730\u3088\u304f\u3001\u30dd\u30b8\u30c6\u30a3\u30d6\u306a\u611f\u60c5\u304c\u3042\u3075\u308c\u3066\u3044\u307e\u3059\u3002\u4f53\u4e2d\u306b\u3068\u3066\u3082\u5fc3\u5730\u3088\u3044\u30a8\u30cd\u30eb\u30ae\u30fc\u3092\u611f\u3058\u307e\u3059\u3002\u5fc3\u3088\u308a\u611f\u8b1d\u3057\u307e\u3059\uff01",
    },
  ],
};

const productImages = [
  [
    "assets/articles/catalog-prices-properties-02.jpg",
    "assets/articles/medny_komplekt_8k_2.jpg",
    "assets/articles/how-tensor-rings-help-01.jpg",
    "assets/articles/how-tensor-rings-help-02.jpg",
  ],
  [
    "assets/articles/catalog-prices-properties-03.jpg",
    "assets/articles/how-to-choose-and-use-04.jpg",
    "assets/articles/how-tensor-rings-help-03.jpg",
    "assets/articles/how-tensor-rings-help-04.jpg",
  ],
  [
    "assets/articles/catalog-prices-properties-04.jpg",
    "assets/articles/how-to-choose-and-use-05.jpg",
    "assets/articles/how-tensor-rings-help-05.jpg",
  ],
  [
    "assets/articles/catalog-prices-properties-05.jpg",
    "assets/articles/how-to-choose-and-use-06.jpg",
    "assets/articles/how-tensor-rings-help-06.jpg",
  ],
  [
    "assets/articles/catalog-prices-properties-06.jpg",
    "assets/articles/catalog-prices-properties-07.jpg",
    "assets/articles/catalog-prices-properties-08.jpg",
    "assets/articles/how-tensor-rings-help-07.jpg",
    "assets/articles/how-tensor-rings-help-08.jpg",
  ],
  [
    "assets/articles/great-pyramid-18-strand-set-01.jpg",
    "assets/articles/great-pyramid-18-strand-set-02.jpg",
    "assets/articles/catalog-prices-properties-09.jpg",
  ],
  [
    "assets/articles/catalog-prices-properties-10.jpg",
    "assets/articles/great-pyramid-18-strand-set-06.jpg",
  ],
  [
    "assets/articles/space-tensor-harmonizer-01.jpg",
    "assets/articles/space-tensor-harmonizer-03.jpg",
    "assets/articles/catalog-prices-properties-12.jpg",
  ],
  [
    "assets/articles/pendant-and-galactic-harmonizer-03.jpg",
    "assets/articles/pendant-and-galactic-harmonizer-02.jpg",
    "assets/articles/catalog-prices-properties-13.jpg",
  ],
  [
    "assets/articles/pendant-and-galactic-harmonizer-01.jpg",
    "assets/articles/pendant-and-galactic-harmonizer-05.jpg",
    "assets/articles/catalog-prices-properties-11.jpg",
  ],
  ["assets/articles/catalog-prices-properties-14.jpg"],
  ["assets/articles/catalog-prices-properties-15.jpg"],
];

const reviewsData = [
  {
    src: "Testimonials/oleg_skrypka.mp4",
    title: {
      uk: "Олег Скрипка (@o.skrypka) про наші тензорні кільця 💫",
      ru: "Олег Скрипка (@o.skrypka) про наши тензорные кольца 💫",
      en: "Oleg Skrypka (@o.skrypka) about our tensor rings 💫",
      ja: "オレグ・スクリプカ（@o.skrypka）テンソルリングについて 💫",
    },
  },
  {
    src: "Testimonials/three_reviews.mp4",
    title: {
      uk: "Три відео-відгуки про наші тензорні кільця 💫",
      ru: "Три видео-отзыва о наших тензорных кольцах 💫",
      en: "Three video reviews of our tensor rings 💫",
      ja: "テンソルリングに関する3つの動画レビュー 💫",
    },
  },
  {
    src: "Testimonials/vedic_astrologer.mp4",
    title: {
      uk: "Відео відгук-огляд від постійної клієнтки, ведичного астролога",
      ru: "Видео отзыв-обзор от постоянной клиентки, ведического астролога",
      en: "Video review from our regular customer, a Vedic astrologer",
      ja: "常連のベーダ占星術師のお客様による動画レビュー",
    },
  },
  {
    src: "Testimonials/craniosacral_therapist.mp4",
    title: {
      uk: "Відео-відгук про тензорні кільця @tensor.ukraine від майстра краніосакральної терапії",
      ru: "Видео-отзыв о тензорных кольцах @tensor.ukraine от мастера краниосакральной терапии",
      en: "Video review of tensor rings @tensor.ukraine from a craniosacral therapy practitioner",
      ja: "クラниоセイクラル・セラピーのマスターによる動画レビュー @tensor.ukraine",
    },
  },
  {
    src: "Testimonials/video_review.mp4",
    title: {
      uk: "Відео-відгук про тензорні кільця @tensor.ukraine 🎥",
      ru: "Видео-отзыв о тензорных кольцах @tensor.ukraine 🎥",
      en: "Video review of tensor rings @tensor.ukraine 🎥",
      ja: "テンソルリングの動画レビュー @tensor.ukraine 🎥",
    },
  },
];

let activeReviewIndex = 0;

const productDetails = [
  {
    source: "https://telegra.ph/Asortiment-stoimost-opisanie-01-01",
    text: `Комплект сочетает в себе свойства трех основных сакральных мер 144, 177 и 188 МГц

Имеет 8-ми жильное плетение авторской разработки

Основные свойства:

Помогает снять стресс и напряжение, расслабляет и гармонизирует физическое и психоэмоциональное состояние

Стабилизирует давление, особенно со склонностью к повышенному внутричерепному давлению, улучшает кровообращение

Помогает снять головную боль. Идеально подходит для сна, вечернего времени суток или ситуаций, когда нужно расслабиться среди дня

Эффективно нейтрализует электромагнитное излучение и последствия воздействия ЭМИ, а также воздействие геомагнитных бурь

Подходит большинству женщин и многим мужчинам всех возрастов

Самый выраженный эффект от использования одновременно трех колец 144, 177 и 188 МГц: они усиливают друг друга и работают комплексно на разных уровнях

Можно использовать детям, а также беременным, но дозировано и с наблюдением за состоянием

Использование детям:

До 3-5 лет ребенок находится в энергополе мамы и родителей, поэтому важно, чтобы родители использовали кольца. Для защиты ребенку можно использовать кольцо 144 МГц или повесить гармонизатор в комнате.

С 5 лет можно использовать все кольца по ощущениям ребенка. Чаще лучше подходят 8-к, потому что 9-к могут стимулировать.

Стоимость медных комплектов:

Комплект из 3-х колец - 3.600 грн.

Расширенный комплект из 4-х колец + браслет - 4.600 грн. с увеличенным кольцом 144 МГц на шею.

Кольцо 144 МГц+ увеличенного размера подходит тем, кто хочет носить все три сакральные меры вместе на шее под одеждой, особенно если кольцо 177 МГц на шею не надевается.`,
  },
  {
    source: "https://telegra.ph/Asortiment-stoimost-opisanie-01-01",
    text: `Комплект сочетает в себе свойства трех основных сакральных мер 144, 177 и 188 МГц.

Основные свойства:

Оказывает выраженное стимулирующее действие, повышает общий тонус организма, улучшает концентрацию внимания, умственную активность, способствует ясности ума и внутренней собранности.

Помогает нормализовать пониженное давление, особенно внутричерепное, снять вызванную им головную боль и улучшить кровообращение.

Эффективно нейтрализует электромагнитное излучение, последствия воздействия ЭМИ и влияние геомагнитных бурь.

Наиболее выраженные эффекты проявляются при одновременном использовании трех колец: 144, 177 и 188 МГц. Они усиливают друг друга и работают комплексно.

Если иметь два комплекта основных сакральных мер разного плетения, 8-к и 9-к можно чередовать между собой, чтобы снизить эффект привыкания.

Стоимость аналогична медному комплекту 8-к:

Комплект из 3-х колец - 3.600 грн.

Расширенный комплект из 4-х колец + браслет - 4.600 грн.`,
  },
  {
    source: "https://telegra.ph/Asortiment-stoimost-opisanie-01-01",
    text: `Комплект из нейзильбера с 8-жильным плетением основных сакральных мер 144, 177 и 188 МГц.

Работает интенсивнее медных комплектов, обладает более широкими свойствами, дает более яркую коррекцию на ментальном уровне и сильнее ощущается по эффектам.

Отлично гармонизирует и балансирует физическое и психоэмоциональное состояние.

Многие отмечают заметное повышение настроения и эйфорию от более высоких энергий, а также более корректную и стабильную работу частот и торсионного поля у нейзильбера.

По свойствам комплект похож на медные 8-к, но при этом имеет мягкую стимуляцию, похожую на 9-к.

Стоимость комплекта 8-к нейзильбер:

Комплект из 3-х колец 144 + 177 + 188 МГц - 5.600 грн.

Расширенный комплект из 4-х колец - 6.600 грн.

Браслет - 600 грн. при заказе вместе с комплектом, отдельно - 1000 грн.`,
  },
  {
    source: "https://telegra.ph/Asortiment-stoimost-opisanie-01-01",
    text: `Комплект основных сакральных мер 9-к "3М": медь + латунь + нейзильбер.

Обладает всеми основными свойствами медных 9-к, но работает глубже и интенсивнее.

Благодаря алхимии сочетания энергий трех металлов имеет дополнительные свойства:

Восстанавливает внутреннее спокойствие, наполняет уверенностью, ясностью и рассудительностью.

Наполняет энергией, восстанавливая внутренний баланс мужской и женской энергии.

Гармонизирует работу щитовидной железы и тимуса.

Воздействует на область глаз, повышает остроту и четкость восприятия.

Балансирует разум, очищает голову и мысли, помогает сконцентрироваться, придает внутреннюю собранность.

Идеально подходит для умственной деятельности и аналитики, помогает фокусировать внимание на задачах.

Выравнивает и центрирует поле человека, концентрирует сознание.

Стоимость:

Комплект из 3-х колец - 5000 грн.

Расширенный комплект из 4-х колец + браслет - 6400 грн.`,
  },
  {
    source: "https://telegra.ph/Asortiment-stoimost-opisanie-01-01",
    text: `Галактика - тензорное кольцо по Галактической сакральной мере Galactic Cubit, одной из базовых и одновременно самых сильных сакральных мер.

Работает комплексно: с физическим телом, сознанием, мыслями, эмоциональным и ментальным уровнем.

Основные свойства:

Активирует и запускает верхние энергоцентры.

Усиливает и развивает интуицию, помогает лучше слышать себя.

Подходит для медитаций и энергопрактик.

Помогает избавиться от иллюзий и убрать из жизни лишнее.

Гармонизирует и балансирует психоэмоциональное состояние, помогает снимать внутреннюю тяжесть и напряжение.

Дает концентрацию и четкость мыслей, проводит тонкую работу с искажениями на уровне ДНК.

Галактический комплект: Галактика + Royal Cubit 144 МГц. Кольцо 144 МГц помогает адаптировать мощную энергию Галактики к физическому телу, делает процессы мягче и устойчивее, усиливает и углубляет работу Галактики.

Стоимость:

Медная Галактика отдельно - 1800 грн.

Вместе с другими изделиями - 1600 грн.

Галактический комплект - 2800 грн.`,
  },
  {
    source: "https://telegra.ph/Asortiment-stoimost-opisanie-01-01",
    text: `18-жильный комплект обладает важными свойствами и уникальным действием, которые отличают его от других комплектов линейки.

В основе - сакральные меры Великой Пирамиды и усиленное 18-жильное плетение, формирующее более объемное и мощное торсионное поле.

Кольцо Black Cubit из комплекта считается универсальным, обладает широким спектром полезных свойств и рекомендуется абсолютно всем.

Подходит для повседневного использования и улучшения сна.

Выполнено в увеличенном формате для ношения на шее и отличается мягким, стабилизирующим воздействием на системы организма, а также защитными свойствами.

Набор "Целителя" - два кольца Sacred + Royal - дополнительно усилен за счет кручения спина каждой жилы отдельно. Эти кольца предназначены преимущественно для местного, локального применения и глубокой проработки проблем физического тела.

Стоимость полного комплекта 18-ти жильных колец - 6.600 грн.

Кольцо Black Cubit отдельно - 2.400 грн.

Набор "Целителя" Royal Cubit + Sacred Cubit - 4.600 грн.

Мини-кольцо Sacred 18 - 600 грн. при заказе вместе с комплектом, отдельно - 1000 грн.`,
  },
  {
    source: "https://telegra.ph/Asortiment-stoimost-opisanie-01-01",
    text: `18-жильное кольцо 333 МГц "3М": медь + нейзильбер + латунь.

Основные свойства сакральной меры 333 МГц:

Резонирует с Землей, помогает заземлиться.

Работает с сердечным центром.

Способствует эмоциональному балансу, углубляет интуитивное восприятие.

Стимулирует ясновидение, усиливает тонкое восприятие.

Помогает упорядочить мысли, навести ментальную ясность и внутреннее прояснение.

Усиливает материализацию намерений, поддерживает визуализацию и манифестацию, повышает вибрации.

Особенно интенсивно воздействует на воду: структурирует, оживляет, повышает вибрационный уровень.

Действие кольца:

За счет алхимии трех металлов имеет расширенный волновой диапазон. Поле мягко окутывает, вводит в состояние созидания, формирует ощущение оси и внутреннего стержня, раскрывает сердечный центр, пробуждает любовь, легкость и радость.

Подходит для медитаций, энергетических и телесных практик, манифестаций, работы с намерением, спортсменов и людей с физической нагрузкой.

Стоимость - 3600 грн.`,
  },
  {
    source: "https://telegra.ph/Asortiment-stoimost-opisanie-01-01",
    text: `Работа пространственных гармонизаторов направлена на гармонизацию пространства и человека в нем.

Гармонизатор 177 МГц идеально подходит для размещения в спальне возле кровати: улучшает сон и эмоциональное состояние.

Гармонизатор 144 МГц рекомендуется устанавливать в помещениях, где происходит дневная активность. Он способствует улучшению самочувствия, настроения и гармоничному взаимодействию между людьми в пространстве.

Гармонизаторы не заменяют тензорные кольца, а являются отличным дополнением к ним.

Новые усовершенствованные гармонизаторы выполнены из комбинации двух металлов: медь + латунь, с использованием серебряного припоя.

Стоимость:

Гармонизатор 177 МГц, размер в одну сакральную меру, диаметр 20 см - 9 000 грн.

Гармонизатор 144 МГц двойного размера, диаметр 34 см - 12 000 грн.`,
  },
  {
    source: "https://telegra.ph/Asortiment-stoimost-opisanie-01-01",
    text: `Галактический гармонизатор человека направлен в первую очередь на человека: на тело, сознание и энергетические поля.

Подходит для тех, кто хочет работать над собой на всех уровнях.

В ассортиментах указана новая усовершенствованная модель из трех металлов: медь + латунь + нейзильбер.

Стоимость Галактического гармонизатора человека - 9900 грн.`,
  },
  {
    source: "https://telegra.ph/Asortiment-stoimost-opisanie-01-01",
    text: `Энергетический кулон-гармонизатор 764 МГц состоит из 15 колец.

За счет количества и формы Семени Жизни каждое кольцо закручивает торсионное поле и влияет на соседние, усиливая друг друга. В синергии они сильнее раскручивают воронку целебной энергии.

Кулон обладает мощным энергетическим воздействием на высоких частотах, преобразовывает негативную энергию в положительную.

Снижает вредное воздействие различных патогенных излучений, геопатогенных зон, а также негатива, который может исходить в вашу сторону от других людей.

Стоимость энергетического кулона - 7.000 грн.

Пайка и обвязка кулона осуществляется серебром.`,
  },
  {
    source: "https://telegra.ph/Asortiment-stoimost-opisanie-01-01",
    text: `Тензорные браслеты и кольца способствуют прохождению энергии и расширению, повышают емкость энергетики рук.

Также выполняют защитную функцию: от проникновения негативной энергии и постороннего влияния при взаимодействии с окружающими, особенно на правой руке при рукопожатиях.

Помогают снимать усталость, спазмы и боль в руках. Влияют на состояние крови, венозный отток и суставную жидкость, улучшают текучесть и качество.

За счет активации энергетических меридианов внутренних органов, проходящих через руки, улучшается работа самих органов.

Медными браслетами хорошо заряжать и структурировать воду: многие отмечают, что после этого вода становится заметно вкуснее.

Браслеты не заменяют полноразмерные тензорные кольца в целую сакральную меру, но прекрасно их дополняют. Они оказывают локальное действие и являются полезным украшением.

Набор браслетов из нейзильбера 8 + 18 - 2000 грн.

В наборе два браслета разных размеров. Сочетание сакральных мер браслетов может быть любым, в зависимости от размера руки.`,
  },
  {
    source: "https://telegra.ph/Asortiment-stoimost-opisanie-01-01",
    text: `"Пилюля Острогора" - защитный амулет, основное свойство которого заключается в нейтрализации негативного энергетического воздействия, направленного на человека.

Стоимость:

Отдельно - 1800 грн.

При заказе вместе с тензорными кольцами - 1600 грн.`,
  },
];

let currentLang = LANGS.includes(
  new URLSearchParams(location.search).get("lang"),
)
  ? new URLSearchParams(location.search).get("lang")
  : localStorage.getItem("lang") || "uk";
let currentFilter = "all";

function get(obj, path) {
  return path.split(".").reduce((acc, key) => acc && acc[key], obj);
}
function tr(path) {
  return get(t[currentLang], path) || get(t.uk, path) || path;
}
function localized(obj) {
  return obj[currentLang] || obj.uk || obj.en || "";
}
function safe(str) {
  return String(str).replace(
    /[&<>'"]/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" })[
        c
      ],
  );
}
function detailMarkup(text) {
  return String(text)
    .trim()
    .split(/\n{2,}/)
    .map((part) => `<p>${safe(part).replace(/\n/g, "<br>")}</p>`)
    .join("");
}

function applyStaticText() {
  document.documentElement.lang = currentLang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = tr(el.dataset.i18n);
  });
  document
    .querySelectorAll("[data-lang]")
    .forEach((btn) =>
      btn.classList.toggle("active", btn.dataset.lang === currentLang),
    );
  const title = {
    uk: "Tensor Ukraine — тензорні кільця, гармонізатори та консультації",
    ru: "Tensor Ukraine — тензорные кольца, гармонизаторы и консультации",
    en: "Tensor Ukraine — tensor rings, harmonizers and consultation",
    ja: "Tensor Ukraine — テンソルリング、ハーモナイザー、相談",
  };
  document.title = title[currentLang] || title.uk;
  document.querySelector('meta[name="description"]').content = tr("hero.lead");
}
function renderMeasures() {
  document.getElementById("measureCards").innerHTML = data.measures[currentLang]
    .map(
      (item) =>
        `<article class="card reveal visible"><div class="num">${safe(item[0])}</div><h3>${safe(item[1])}</h3><p>${safe(item[2])}</p></article>`,
    )
    .join("");
}
function renderFilters() {
  const labels = [
    ["all", tr("catalog.all")],
    ["rings", tr("catalog.rings")],
    ["harmonizers", tr("catalog.harmonizers")],
    ["jewelry", tr("catalog.jewelry")],
  ];
  document.getElementById("filters").innerHTML = labels
    .map(
      ([key, label]) =>
        `<button type="button" class="${key === currentFilter ? "active" : ""}" data-filter="${key}">${safe(label)}</button>`,
    )
    .join("");
  document.querySelectorAll("[data-filter]").forEach((btn) =>
    btn.addEventListener("click", () => {
      currentFilter = btn.dataset.filter;
      renderFilters();
      renderProducts();
    }),
  );
}
function renderProducts() {
  const products = data.products.filter(
    (p) => currentFilter === "all" || p.cat === currentFilter,
  );
  document.getElementById("productGrid").innerHTML = products
    .map((p) => {
      const index = data.products.indexOf(p);
      const images = productImages[index];
      const coverImage =
        (Array.isArray(images) ? images[0] : images) ||
        "assets/og-tensor-ukraine.svg";
      const hasGallery = Array.isArray(images) && images.length > 1;

      // Eager load the first 3 products to avoid lazy-load interventions above the fold on mobile
      const isEager = index < 3;
      const loadingAttr = isEager ? "" : ' loading="lazy"';

      const mediaHtml = `<div class="product-media-wrapper${hasGallery ? " has-gallery" : ""}" data-gallery-trigger="${index}">
        <img class="product-media" src="${coverImage}" alt="${safe(localized(p.name))}" width="400" height="210"${loadingAttr} decoding="async">
        ${hasGallery ? `<div class="gallery-badge"><span class="gallery-badge-icon">📷</span><span class="gallery-badge-count">1/${images.length}</span></div>` : ""}
        <div class="product-media-overlay">
          <span class="zoom-icon">🔍</span>
        </div>
      </div>`;

      return `<article class="product-card reveal visible">${mediaHtml}<span class="tag">${safe(tr("catalog." + p.cat))}</span><h3>${safe(localized(p.name))}</h3><p>${safe(localized(p.desc))}</p><div class="price">${safe(p.price)}</div><div class="product-actions"><a class="btn primary" target="_blank" rel="noopener" href="${TELEGRAM_ORDER}?text=${encodeURIComponent(localized(p.name))}">${safe(tr("catalog.order"))}</a><button class="btn ghost" type="button" data-product-detail="${index}">${safe(tr("catalog.details"))}</button></div></article>`;
    })
    .join("");
}
function renderHow() {
  document.getElementById("howList").innerHTML = data.howList[currentLang]
    .map((x) => `<li>${safe(x)}</li>`)
    .join("");
}
function renderQuiz() {
  const goals = data.goals[currentLang];
  const select = document.getElementById("goalSelect");
  select.innerHTML = goals
    .map((g) => `<option value="${safe(g[0])}">${safe(g[1])}</option>`)
    .join("");
  const update = () => {
    const found = goals.find((g) => g[0] === select.value) || goals[0];
    document.getElementById("quizResult").textContent = found[2];
  };
  select.onchange = update;
  update();
}
function renderBlog() {
  const el = document.getElementById("blogGrid");
  if (!el) return;
  el.innerHTML = data.blog[currentLang]
    .map(([title, desc, url, mins]) => {
      const isExternal = /^https?:\/\//.test(url);
      const attrs = isExternal ? ' target="_blank" rel="noopener"' : "";
      const readLabel = tr("blog.read");
      const minsLabel =
        currentLang === "ja"
          ? `${mins}分`
          : currentLang === "uk"
            ? `${mins} хв`
            : currentLang === "ru"
              ? `${mins} мин`
              : `${mins} min`;
      return `<a class="blog-card reveal" href="${safe(url)}"${attrs}>
        <p class="eyebrow">${safe(minsLabel)}</p>
        <h3>${safe(title)}</h3>
        <p>${safe(desc)}</p>
        <span class="blog-read-link">${safe(readLabel)} →</span>
      </a>`;
    })
    .join("");
}
function renderSteps() {
  document.getElementById("steps").innerHTML = data.steps[currentLang]
    .map((s, i) => `<div class="step"><b>${i + 1}</b><p>${safe(s)}</p></div>`)
    .join("");
}
function renderFaq() {
  document.getElementById("faqList").innerHTML = data.faq[currentLang]
    .map(
      (f) =>
        `<details class="faq-item"><summary>${safe(f[0])}</summary><p>${safe(f[1])}</p></details>`,
    )
    .join("");
}
function renderTextReviews() {
  const container = document.getElementById("textReviewsGrid");
  if (!container) return;
  const reviews = data.textReviews;
  if (!reviews || !reviews.length) return;
  const audioLabel = tr("reviews.listenAudio");
  container.innerHTML = reviews
    .map((r) => {
      const text = r[currentLang] || r.ru || r.uk || "";
      const handle = r.handle
        ? `<span class="review-handle">${safe(r.handle)}</span>`
        : "";
      const audio = r.audio
        ? `<a class="review-audio" href="${safe(r.audio)}" target="_blank" rel="noopener">🎧 ${safe(audioLabel)}</a>`
        : "";
      return `<article class="text-review-card reveal">
        <p class="review-text">${safe(text)}</p>
        <footer class="review-author">
          <div><strong>${safe(r.name)}</strong>${handle}</div>
          ${audio}
        </footer>
      </article>`;
    })
    .join("");
}
function renderMaster() {
  const section = document.getElementById("masterSection");
  if (!section) return;
  const m = t[currentLang].master || t.uk.master;
  if (!m) return;
  [
    "master.eyebrow",
    "master.title",
    "master.text1",
    "master.text2",
    "master.f1Title",
    "master.f1",
    "master.f2Title",
    "master.f2",
    "master.f3Title",
    "master.f3",
  ].forEach((key) => {
    const el = section.querySelector(`[data-i18n="${key}"]`);
    if (el) el.textContent = tr(key);
  });
  const ctaBtn = section.querySelector('[data-i18n="master.cta"]');
  if (ctaBtn) ctaBtn.textContent = m.cta;
}
function renderSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Tensor Ukraine",
    url:
      location.protocol === "file:" ? "" : location.origin + location.pathname,
    sameAs: [
      "https://www.instagram.com/tensor.ukraine",
      "https://t.me/tensorUkraine",
    ],
    makesOffer: data.products.slice(0, 8).map((p) => ({
      "@type": "Offer",
      name: localized(p.name),
      priceCurrency: "UAH",
      description: localized(p.desc),
    })),
  };
  document.getElementById("schema-org").textContent = JSON.stringify(schema);
}
function setLang(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  localStorage.setItem("lang", lang);
  // Avoid using replaceState under file:// protocol to prevent security origin warnings during local testing
  if (location.protocol !== "file:") {
    try {
      history.replaceState(
        null,
        "",
        `${location.pathname}?lang=${lang}${location.hash}`,
      );
    } catch (e) {
      console.warn("history.replaceState blocked by browser policy:", e);
    }
  }
  renderAll();
}
function renderAll() {
  applyStaticText();
  renderMeasures();
  renderFilters();
  renderProducts();
  renderHow();
  renderQuiz();
  renderBlog();
  renderSteps();
  renderFaq();
  renderSchema();
  renderReviews();
  renderTextReviews();
  renderMaster();
}

function renderReviews() {
  const container = document.getElementById("reviewsCarousel");
  if (!container) return;

  const review = reviewsData[activeReviewIndex];
  if (!review) return;

  const localizedTitle = review.title[currentLang] || review.title["uk"] || "";

  container.innerHTML = `
    <div class="reviews-carousel">
      <div class="reviews-carousel__stage">
        <span class="reviews-carousel__badge">${activeReviewIndex + 1} / ${reviewsData.length}</span>

        <button class="reviews-carousel__arrow reviews-carousel__arrow--prev" type="button" aria-label="Предыдущий отзыв">‹</button>

        <video
          class="reviews-carousel__video"
          controls
          preload="metadata"
          src="${review.src}">
        </video>

        <button class="reviews-carousel__arrow reviews-carousel__arrow--next" type="button" aria-label="Следующий отзыв">›</button>
      </div>
      <h3 class="reviews-carousel__title">${localizedTitle}</h3>
      <div class="reviews-carousel__dots">
        ${reviewsData
          .map(
            (_, idx) => `
          <span class="reviews-carousel__dot${idx === activeReviewIndex ? " active" : ""}" data-review-slide="${idx}"></span>
        `,
          )
          .join("")}
      </div>
    </div>
  `;
}

function setupReviewsCarousel() {
  const container = document.getElementById("reviewsCarousel");
  if (!container) return;

  const next = () => {
    const video = container.querySelector(".reviews-carousel__video");
    if (video) video.pause();
    activeReviewIndex = (activeReviewIndex + 1) % reviewsData.length;
    renderReviews();
  };

  const prev = () => {
    const video = container.querySelector(".reviews-carousel__video");
    if (video) video.pause();
    activeReviewIndex =
      (activeReviewIndex - 1 + reviewsData.length) % reviewsData.length;
    renderReviews();
  };

  const select = (idx) => {
    const video = container.querySelector(".reviews-carousel__video");
    if (video) video.pause();
    activeReviewIndex = idx;
    renderReviews();
  };

  container.addEventListener("click", (event) => {
    if (event.target.closest(".reviews-carousel__arrow--prev")) {
      prev();
    } else if (event.target.closest(".reviews-carousel__arrow--next")) {
      next();
    } else {
      const dot = event.target.closest("[data-review-slide]");
      if (dot) {
        select(Number(dot.dataset.reviewSlide));
      }
    }
  });

  // Swipe support for mobile
  let touchStartX = 0;
  let touchStartY = 0;
  let touchEndX = 0;
  let touchEndY = 0;

  container.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0].screenX;
      touchStartY = e.changedTouches[0].screenY;
    },
    { passive: true },
  );

  container.addEventListener(
    "touchend",
    (e) => {
      touchEndX = e.changedTouches[0].screenX;
      touchEndY = e.changedTouches[0].screenY;
      handleSwipe();
    },
    { passive: true },
  );

  const handleSwipe = () => {
    const minSwipeX = 50;
    const maxSwipeY = 40;
    const diffX = touchEndX - touchStartX;
    const diffY = Math.abs(touchEndY - touchStartY);

    if (Math.abs(diffX) > minSwipeX && diffY < maxSwipeY) {
      if (diffX < 0) {
        next();
      } else {
        prev();
      }
    }
  };
}

function setupForm() {
  const form = document.getElementById("orderForm");
  const keyEl = document.getElementById("idempotencyKey");
  keyEl.value = crypto.randomUUID
    ? crypto.randomUUID()
    : String(Date.now()) + Math.random().toString(16).slice(2);
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const now = Date.now();
    const last = Number(localStorage.getItem("lastSubmit") || 0);
    const status = document.getElementById("formStatus");
    if (now - last < 10000) {
      status.textContent = tr("form.wait");
      return;
    }
    localStorage.setItem("lastSubmit", String(now));
    const fd = new FormData(form);
    const message = `Tensor Ukraine request%0AID: ${encodeURIComponent(fd.get("idempotencyKey"))}%0AName: ${encodeURIComponent(fd.get("name"))}%0AContact: ${encodeURIComponent(fd.get("contact"))}%0ARequest: ${encodeURIComponent(fd.get("message"))}`;
    status.textContent = tr("form.sent");
    window.open(`${TELEGRAM_ORDER}?text=${message}`, "_blank", "noopener");
  });
}
function setupUI() {
  document
    .querySelectorAll("[data-lang]")
    .forEach((btn) =>
      btn.addEventListener("click", () => setLang(btn.dataset.lang)),
    );
  const toggle = document.querySelector(".menu-toggle");
  const links = document.getElementById("navLinks");
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  links
    .querySelectorAll("a")
    .forEach((a) =>
      a.addEventListener("click", () => links.classList.remove("open")),
    );
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add("visible");
      }),
    { threshold: 0.12 },
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
}
function setupProductDetails() {
  const modal = document.createElement("div");
  modal.className = "product-modal";
  modal.id = "productModal";
  modal.hidden = true;
  modal.innerHTML = `<div class="product-modal__panel" role="dialog" aria-modal="true" aria-labelledby="productModalTitle"><button class="product-modal__close" type="button" aria-label="Закрыть">×</button><span class="eyebrow">Tensor Ukraine</span><h3 id="productModalTitle"></h3><div class="product-modal__content" id="productModalContent"></div></div>`;
  document.body.appendChild(modal);

  const title = modal.querySelector("#productModalTitle");
  const content = modal.querySelector("#productModalContent");
  const close = () => {
    modal.hidden = true;
    document.body.classList.remove("modal-open");
  };
  const open = (index) => {
    const product = data.products[index];
    const details = productDetails[index];
    if (!product || !details) return;
    title.textContent = localized(product.name);
    content.innerHTML = detailMarkup(details.text);
    modal.hidden = false;
    document.body.classList.add("modal-open");
    modal.querySelector(".product-modal__close").focus();
  };

  document.getElementById("productGrid").addEventListener("click", (event) => {
    const button = event.target.closest("[data-product-detail]");
    if (!button) return;
    open(Number(button.dataset.productDetail));
  });
  modal.addEventListener("click", (event) => {
    if (
      event.target === modal ||
      event.target.closest(".product-modal__close")
    ) {
      close();
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) close();
  });
}

function setupGalleryLightbox() {
  const lightbox = document.createElement("div");
  lightbox.className = "gallery-lightbox";
  lightbox.id = "galleryLightbox";
  lightbox.hidden = true;
  lightbox.innerHTML = `
    <div class="gallery-lightbox__backdrop"></div>
    <div class="gallery-lightbox__container" role="dialog" aria-modal="true" aria-label="Product Gallery">
      <button class="gallery-lightbox__close" type="button" aria-label="Закрыть">×</button>
      <button class="gallery-lightbox__arrow gallery-lightbox__arrow--prev" type="button" aria-label="Предыдущее изображение">‹</button>
      <div class="gallery-lightbox__stage">
        <img class="gallery-lightbox__img" src="" alt="">
      </div>
      <button class="gallery-lightbox__arrow gallery-lightbox__arrow--next" type="button" aria-label="Следующее изображение">›</button>
      <div class="gallery-lightbox__footer">
        <h4 class="gallery-lightbox__title"></h4>
        <div class="gallery-lightbox__dots"></div>
      </div>
    </div>
  `;
  document.body.appendChild(lightbox);

  const img = lightbox.querySelector(".gallery-lightbox__img");
  const title = lightbox.querySelector(".gallery-lightbox__title");
  const dotsContainer = lightbox.querySelector(".gallery-lightbox__dots");
  const btnPrev = lightbox.querySelector(".gallery-lightbox__arrow--prev");
  const btnNext = lightbox.querySelector(".gallery-lightbox__arrow--next");

  let activeProductIndex = -1;
  let activeImageIndex = 0;

  const getImages = (prodIdx) => {
    const imgs = productImages[prodIdx];
    return Array.isArray(imgs)
      ? imgs
      : [imgs || "assets/og-tensor-ukraine.svg"];
  };

  const updateGallery = () => {
    const images = getImages(activeProductIndex);
    const product = data.products[activeProductIndex];
    if (!product) return;

    if (activeImageIndex < 0) activeImageIndex = images.length - 1;
    if (activeImageIndex >= images.length) activeImageIndex = 0;

    img.src = images[activeImageIndex];
    img.alt = `${localized(product.name)} - ${activeImageIndex + 1}/${images.length}`;

    title.textContent = `${localized(product.name)} (${activeImageIndex + 1}/${images.length})`;

    if (images.length <= 1) {
      btnPrev.style.display = "none";
      btnNext.style.display = "none";
      dotsContainer.style.display = "none";
    } else {
      btnPrev.style.display = "flex";
      btnNext.style.display = "flex";
      dotsContainer.style.display = "flex";

      dotsContainer.innerHTML = images
        .map(
          (_, i) =>
            `<span class="gallery-lightbox__dot${i === activeImageIndex ? " active" : ""}" data-slide-to="${i}"></span>`,
        )
        .join("");
    }
  };

  const open = (prodIdx) => {
    activeProductIndex = prodIdx;
    activeImageIndex = 0;
    updateGallery();
    lightbox.hidden = false;
    document.body.classList.add("lightbox-open");
    lightbox.querySelector(".gallery-lightbox__close").focus();
  };

  const close = () => {
    lightbox.hidden = true;
    document.body.classList.remove("lightbox-open");
  };

  const next = () => {
    const images = getImages(activeProductIndex);
    if (images.length <= 1) return;
    activeImageIndex = (activeImageIndex + 1) % images.length;
    updateGallery();
  };

  const prev = () => {
    const images = getImages(activeProductIndex);
    if (images.length <= 1) return;
    activeImageIndex = (activeImageIndex - 1 + images.length) % images.length;
    updateGallery();
  };

  document.getElementById("productGrid").addEventListener("click", (event) => {
    const wrapper = event.target.closest("[data-gallery-trigger]");
    if (!wrapper) return;
    open(Number(wrapper.dataset.galleryTrigger));
  });

  lightbox.addEventListener("click", (event) => {
    if (
      event.target.classList.contains("gallery-lightbox__backdrop") ||
      event.target.closest(".gallery-lightbox__close")
    ) {
      close();
    }
  });

  btnPrev.addEventListener("click", prev);
  btnNext.addEventListener("click", next);

  dotsContainer.addEventListener("click", (event) => {
    const dot = event.target.closest("[data-slide-to]");
    if (!dot) return;
    activeImageIndex = Number(dot.dataset.slideTo);
    updateGallery();
  });

  document.addEventListener("keydown", (event) => {
    if (lightbox.hidden) return;
    if (event.key === "Escape") close();
    if (event.key === "ArrowLeft") prev();
    if (event.key === "ArrowRight") next();
  });

  let touchStartX = 0;
  let touchEndX = 0;

  lightbox.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0].screenX;
    },
    { passive: true },
  );

  lightbox.addEventListener(
    "touchend",
    (e) => {
      touchEndX = e.changedTouches[0].screenX;
      handleSwipe();
    },
    { passive: true },
  );

  const handleSwipe = () => {
    const swipeThreshold = 50;
    if (touchEndX < touchStartX - swipeThreshold) {
      next();
    }
    if (touchEndX > touchStartX + swipeThreshold) {
      prev();
    }
  };
}

renderAll();
setupForm();
setupUI();
setupProductDetails();
setupGalleryLightbox();
setupReviewsCarousel();
