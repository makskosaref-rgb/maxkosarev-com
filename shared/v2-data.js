/**
 * V2 MASTERCRAFT PORTFOLIO CONFIG (75% CREATOR + SHOWREEL / 25% CRAFT + CONTACT)
 * -------------------------------------------------------------------------------
 * Единая точка правки для всех 3 обновлённых концептов.
 * Чтобы подключить реальный видеоролик шоурила, укажите путь в showreel.videoUrl
 * (например, "assets/showreel-real.mp4") — плеер и скролл-видео подхватят его автоматически.
 */

window.V2_PORTFOLIO = {
  creator: {
    firstName: "Максим",
    lastName: "Косарев",
    fullName: "Максим Косарев",
    monogram: "MK",
    role: "Режиссёр-постановщик & Видеограф",
    roleEn: "Director of Photography · Filmmaker",
    tagline: "Делаю видео для брендов, ивентов и артистов, которое держит зрителя с первых секунд — соединяю живую кинокамеру, ритм монтажа и AI-видеопродакшн в одном пайплайне.",
    microBio: "5 лет в коммерческом продакшне · 40+ реализованных проектов. База — Москва; работаю с брендами, агентствами и международными клиентами из Европы и США.",
    craftLines: [
      "Реклама, ивенты, музыкальные клипы и проекты для брендов из Европы и США",
      "Техника: Sony FX3, Blackmagic Pocket Cinema Camera 6K, стабилизация и аэросъёмка DJI",
      "Постпродакшн и навыки: монтаж, цветокоррекция в DaVinci Resolve Studio и коммерческий AI-видеопродакшн"
    ],
    portraits: {
      monolith: "assets/hero-max-kosarev.webp"
    }
  },

  showreel: {
    title: "Showreel 2025 / 2026",
    duration: "01:14",
    aspect: "2.39:1",
    videoUrl: "", // Подставьте реальный .mp4 сюда — например "assets/showreel-demo.mp4"
    poster: "assets/hero-showreel.webp",
    chapters: [
      { time: "00:00", label: "Intro · Night Mist", optics: "Cooke 40mm · T2.3", image: "assets/hero-showreel.webp" },
      { time: "00:14", label: "Aurum · Fashion", optics: "Alexa Mini LF · 2.39:1", image: "assets/case-fashion-aurum.webp" },
      { time: "00:28", label: "Kinetic · Motion", optics: "RED 8K · Atlas 32mm", image: "assets/case-auto-kinetic.webp" },
      { time: "00:41", label: "Private Gala · Live", optics: "Leica 28mm · Documentary", image: "assets/event-gala-atmosphere.webp" },
      { time: "00:54", label: "Mira · Stage Light", optics: "Leica R 50mm · f/1.4", image: "assets/case-music-mira.webp" },
      { time: "01:03", label: "North · 16mm Poetry", optics: "Bolex H16 · Kodak 250D", image: "assets/case-doc-north.webp" }
    ]
  },

  // 5 компактных флагманских работ на главной (без текстового мусора)
  featuredWorks: [
    {
      id: "aurum",
      title: "Aurum — Тишина металла",
      category: "Fashion Film",
      year: "2026",
      duration: "01:48",
      optics: "Cooke Anamorphic 40mm",
      image: "assets/case-fashion-aurum.webp",
      alt: "Fashion-фильм Aurum: модель в тёмном пальто в луче солнца внутри бетонного пространства",
      note: "Имиджевый кампейн ювелирного дома. Один жёсткий луч и анаморфная глубина."
    },
    {
      id: "kinetic",
      title: "Kinetic EV — Ночной импульс",
      category: "Commercial",
      year: "2026",
      duration: "00:45",
      optics: "Atlas Orion 32mm",
      image: "assets/case-auto-kinetic.webp",
      alt: "Коммерческий ролик Kinetic EV: электрокупе на мокрой горной трассе в сумерках",
      note: "Динамичный автомобильный спот с низкого операторского рига."
    },
    {
      id: "mira",
      title: "Mira — Сквозь туман",
      category: "Music Video",
      year: "2025",
      duration: "03:24",
      optics: "Leica R 50mm f/1.4",
      image: "assets/case-music-mira.webp",
      alt: "Музыкальный клип Mira: танец в объёмном сценическом свете и тумане",
      note: "Хореографическое видео одним длинным дыханием камеры."
    },
    {
      id: "north",
      title: "Северный ветер",
      category: "Brand Doc · 16mm",
      year: "2025",
      duration: "12:10",
      optics: "Bolex 16mm + Sigma 24mm",
      image: "assets/case-doc-north.webp",
      alt: "Документальный фильм на побережье Северного моря со смотрителем маяка",
      note: "Короткометражный бренд-док с живыми кадрами на 16-мм плёнку."
    },
    {
      id: "forma",
      title: "Forma — Свет и камень",
      category: "Architecture",
      year: "2025",
      duration: "01:15",
      optics: "Zeiss Supreme 29mm",
      image: "assets/case-arch-forma.webp",
      alt: "Архитектурный фильм Forma: павильон из травертина и отражение в воде на закате",
      note: "Медитативный архитектурный портрет по движению естественного солнца."
    }
  ],

  // Глубокий архив (открывается по клику, когда заказчик хочет порыться в мероприятиях, фото и творчестве)
  archive: {
    events: [
      {
        title: "Закрытый вечерний приём · Галерея современного искусства",
        meta: "Event Photo & Aftermovie · Leica Q3 / Sony FX3",
        year: "2026",
        image: "assets/event-gala-atmosphere.webp",
        alt: "Вечерний закрытый приём в архитектурной галерее с тёплым светом и живой динамикой гостей"
      },
      {
        title: "Живое аудиовизуальное шоу · Главная сцена",
        meta: "Concert Film & Stills · 24fps",
        year: "2026",
        image: "assets/event-concert-stage.webp",
        alt: "Атмосферная съёмка живого концерта с лучами объёмного света со стороны сцены"
      },
      {
        title: "Закулисье закрытого показа · Fashion Presentation",
        meta: "Backstage Documentary · 35mm Look",
        year: "2025",
        image: "assets/event-fashion-backstage.webp",
        alt: "Камерный репортажный кадр с бэкстейджа модного показа в мягком боковом свете"
      },
      {
        title: "Atelier Noir · Дневная презентация и Reels-серия",
        meta: "Event Reels & Lookbook · 9:16",
        year: "2026",
        image: "assets/case-content-atelier.webp",
        alt: "Движение модели в кожаном тренче во время дневной fashion-презентации"
      }
    ],
    creative: [
      {
        title: "Берег тишины · Личный киноэтюд",
        meta: "Personal 35mm Essay · Director / DP",
        year: "2026",
        image: "assets/case-doc-north.webp",
        alt: "Поэтичный авторский кадр: одинокая фигура у туманного северного озера на рассвете"
      },
      {
        title: "Северный ветер · 16mm фрагменты",
        meta: "Kodak Vision3 250D · Экспедиция",
        year: "2025",
        image: "assets/case-doc-north.webp",
        alt: "Кадр 16-мм документальной экспедиции у маяка"
      },
      {
        title: "Ночной монолог · Тест анаморфной оптики",
        meta: "Cooke Anamorphic 40mm · Night Study",
        year: "2026",
        image: "assets/hero-showreel.webp",
        alt: "Ночной оптический этюд после дождя с тёплыми фарами и анаморфным бликом"
      },
      {
        title: "Свет и пространство · Архитектурная серия",
        meta: "Natural Light Study · 29mm",
        year: "2025",
        image: "assets/case-arch-forma.webp",
        alt: "Минималистичная архитектурная игра теней на травертине"
      }
    ],
    commercial: [
      {
        title: "Aurum Fine Jewelry",
        meta: "Fashion Campaign · 2.39:1",
        year: "2026",
        image: "assets/case-fashion-aurum.webp",
        alt: "Ювелирная кампания Aurum"
      },
      {
        title: "Kinetic Motors EV",
        meta: "Commercial TV & OLV Spot",
        year: "2026",
        image: "assets/case-auto-kinetic.webp",
        alt: "Рекламный спот Kinetic EV"
      },
      {
        title: "Mira — Сквозь туман",
        meta: "Music Video · Independent Release",
        year: "2025",
        image: "assets/case-music-mira.webp",
        alt: "Музыкальное видео Mira"
      },
      {
        title: "Atelier Noir Collection Drop",
        meta: "8 × Vertical Reels System",
        year: "2026",
        image: "assets/case-content-atelier.webp",
        alt: "Коллекция вертикальных видео Atelier Noir"
      }
    ]
  },

  formats: [
    {
      id: "pilot-72h",
      title: "Быстрый тест-тизер / пилот (72 часа)",
      priceRub: "65 000–120 000 ₽",
      priceUsd: "$750 (агентства, 15–20 сек) / $1,500 (SaaS и бренды, 30–40 сек + 2 хука)",
      turnaround: "3–5 дней"
    },
    {
      id: "hero-film",
      title: "Главный продуктовый фильм и съёмка в Москве под ключ",
      priceRub: "140 000–250 000 ₽ (отдельная съёмочная смена от 65 000 ₽)",
      priceUsd: "$2,500–$4,500",
      turnaround: "7–14 дней"
    },
    {
      id: "retainer-engine",
      title: "Постоянный видео-конвейер (ретейнер)",
      priceRub: "160 000–280 000 ₽ / мес",
      priceUsd: "$2,000–$3,500 / мес",
      turnaround: "цикл 30 дней"
    }
  ],

  contacts: {
    telegramHandle: "@makskosarev",
    telegramUrl: "https://t.me/makskosarev",
    email: "hi@maxkosarev.com",
    instagramUrl: "https://instagram.com/maks.kosarev",
    vimeoUrl: "",
    city: "Москва · Европа · США"
  }
};
