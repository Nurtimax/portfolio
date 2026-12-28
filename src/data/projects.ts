export type ProjectGroup = 'main' | 'web' | 'practice';

/** Цвет сцены проекта и текста на ней. */
export type Tone = { background: string; ink: string };

export type Project = {
  id: string;
  title: string;
  year: string;
  group: ProjectGroup;
  description: string;
  stack: string[];
  /** Нет ссылки — репозиторий закрыт, на странице появится пометка. */
  github?: string;
  demo?: string;
  appStore?: string;
  figma?: string;
  tone?: Tone;
  image?: { src: string; width: number; height: number; phone?: boolean };
  /** У ботов нет сайта, поэтому вместо скриншота показываем переписку. */
  chat?: 'cargo' | 'lalafo';
};

/** Порядок в списке — порядок на странице внутри своей группы. */
export const PROJECTS: Project[] = [
  {
    id: 'telephone-kg',
    title: 'Telephone.kg',
    year: '2026',
    group: 'main',
    description:
      'Маркетплейс телефонов, ноутбуков и гаджетов: каталог с фильтрами, объявления, избранное и AI-помощник. Я сделал сайт, приложение для iPhone, сервер и админ-панель.',
    stack: ['Flutter', 'Next.js', 'NestJS', 'TypeScript', 'PostgreSQL', 'Firebase', 'Cloudflare'],
    demo: 'https://telephone.kg/',
    appStore: 'https://apps.apple.com/kg/app/telephone-kg/id6807009135',
    image: { src: '/projects/telephone-kg.webp', width: 1264, height: 860 },
    tone: { background: '#2bd163', ink: '#04210e' }
  },
  {
    id: 'turaq-kg',
    title: 'Turaq.kg',
    year: '2026',
    group: 'main',
    description:
      'Недвижимость по всему Кыргызстану: объявления, поиск на карте, новостройки, чаты и специалисты. Командный проект: я сделал мобильное приложение и админ-панель, сервер писали вместе.',
    stack: ['Flutter', 'NestJS', 'PostgreSQL', 'Elasticsearch', 'Redis', 'Socket.IO', 'MapLibre'],
    demo: 'https://turaq.kg/',
    appStore: 'https://apps.apple.com/kg/app/turaq-kg/id6803749594',
    image: { src: '/projects/turaq-kg.webp', width: 724, height: 1524, phone: true },
    tone: { background: '#2456f5', ink: '#ffffff' }
  },
  {
    id: 'bat-racing',
    title: 'Bat Racing',
    year: '2026',
    group: 'main',
    description:
      'Мобильная гонка по улицам Бишкека и дорогам Баткена. Есть автосалон, гараж с тюнингом, заезды с друзьями и свободная езда по городу онлайн. Игра, её сервер и сайт с рейтингом сделаны мной.',
    stack: ['Unity', 'C#', 'ASP.NET Core', 'WebSocket', 'PostgreSQL', 'Next.js'],
    image: { src: '/projects/bat-racing.webp', width: 1688, height: 810 },
    tone: { background: '#d8141c', ink: '#ffffff' }
  },
  {
    id: 'max-smm',
    title: 'MaxSMM',
    year: '2026',
    group: 'main',
    description:
      'Один пост уходит сразу в Instagram, Facebook, Threads и Telegram. AI пишет тексты на русском и кыргызском, составляет контент-план и отвечает на комментарии. Сейчас в бета-версии.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'NestJS', 'PostgreSQL', 'Redis', 'BullMQ'],
    demo: 'https://max-smm.netlify.app/',
    image: { src: '/projects/max-smm.webp', width: 1264, height: 860 },
    tone: { background: '#cbbcff', ink: '#1c1046' }
  },
  {
    id: 'nomer-kg',
    title: 'Nomer.kg',
    year: '2025',
    group: 'main',
    description:
      'Доска объявлений для автомобильных номеров: продажа и аренда, поиск по цифрам, серии и региону, избранное. Объявления проходят модерацию.',
    stack: ['React', 'Ionic', 'Capacitor', 'TypeScript', 'NestJS', 'PostgreSQL', 'Redis'],
    demo: 'https://nomer.kg/',
    image: { src: '/projects/nomer-kg.webp', width: 683, height: 1468, phone: true },
    tone: { background: '#ffb521', ink: '#1f1500' }
  },
  {
    id: 'nur-max',
    title: 'NUR MAX',
    year: '2026',
    group: 'main',
    description:
      'Telegram Mini App, в котором питание расписано на месяц вперёд: можно отметить приём пищи, заменить блюдо и следить за дневным лимитом расходов. Работает на трёх языках. Отдельный бот на NestJS присылает напоминания.',
    stack: ['React', 'Ionic', 'TypeScript', 'Zustand', 'NestJS', 'PostgreSQL'],
    github: 'https://github.com/Nurtimax/nur-max',
    demo: 'https://nur-max.netlify.app/',
    image: { src: '/projects/nur-max.webp', width: 369, height: 750, phone: true },
    tone: { background: '#0b5c43', ink: '#ffffff' }
  },
  {
    id: 'cargo-bot',
    title: 'Cargo Bot',
    year: '2025',
    group: 'main',
    description:
      'Клиент регистрируется, получает личный код, добавляет трек-номера и видит, где его посылки. Администратор загружает список посылок из Excel, задаёт цену за килограмм и ищет клиентов по коду.',
    stack: ['NestJS', 'TypeScript', 'Telegraf', 'TypeORM', 'PostgreSQL', 'Docker'],
    github: 'https://github.com/Nurtimax/cargo-bot',
    tone: { background: '#ff7a59', ink: '#2b0b00' },
    chat: 'cargo'
  },
  {
    id: 'lalafo-parser',
    title: 'Lalafo Parser',
    year: '2026',
    group: 'main',
    description:
      'Собирает объявления с lalafo.kg и справочники моделей телефонов, ноутбуков и машин. Каждое объявление приходит в Telegram на проверку, одобренные публикуются через API маркетплейса.',
    stack: ['NestJS', 'TypeScript', 'Playwright', 'Telegraf', 'Swagger'],
    github: 'https://github.com/Nurtimax/NEST-LALAFO-PARSER',
    tone: { background: '#bfe1f3', ink: '#0c2736' },
    chat: 'lalafo'
  },
  {
    id: 'evacuator',
    title: 'Эвакуатор 24/7',
    year: '2026',
    group: 'web',
    description:
      'Одна страница, с которой удобно вызвать эвакуатор с телефона: условия, цена, города, кнопки звонка и WhatsApp. HTML готовится при сборке, чтобы сайт находили в поиске, а клики по контактам уходят в аналитику.',
    stack: ['React', 'TypeScript', 'Vite', 'Firebase', 'Vitest', 'Cypress'],
    github: 'https://github.com/Nurtimax/porter-taxi-bishkek',
    demo: 'https://evacuatr-312-bishkek.kg/',
    image: { src: '/projects/evacuator.webp', width: 1264, height: 850 },
    tone: { background: '#ffb521', ink: '#1f1500' }
  },
  {
    id: 'json-importer',
    title: 'Universal JSON Importer',
    year: '2026',
    group: 'web',
    description:
      'Инструмент в браузере: загружаете JSON, сопоставляете поля с нужным API, проверяете результат и отправляете. Запросы уходят пачками, ошибочные повторяются, настройки сохраняются в пресеты.',
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Zustand'],
    github: 'https://github.com/Nurtimax/nur-dev',
    tone: { background: '#ff7a59', ink: '#2b0b00' },
    image: { src: '/projects/json-importer.webp', width: 980, height: 840 }
  },
  {
    id: 'nasyikat-media',
    title: 'Nasyikat Media',
    year: '2024',
    group: 'web',
    description:
      'Дуа, хадисы, суры, время намаза, счётчик тасбиха, калькулятор закята, библиотека книг и курсы — всё на кыргызском языке. Командный проект.',
    stack: ['React', 'JavaScript', 'Material UI', 'React Router', 'Swiper'],
    github: 'https://github.com/Nurtimax/nasyikat-media',
    demo: 'https://nasyikat-media-ashen.vercel.app/',
    image: { src: '/projects/nasyikat-media.webp', width: 1264, height: 800 },
    tone: { background: '#bfe1f3', ink: '#0c2736' }
  },
  {
    id: 'medcheck',
    title: 'Medcheck',
    year: '2023',
    group: 'web',
    description:
      'Сайт медицинской клиники: услуги, врачи, цены и онлайн-запись. У пациента есть личный кабинет, у клиники — админ-панель. Командный проект.',
    stack: ['React', 'JavaScript', 'Redux Toolkit', 'Material UI', 'Firebase'],
    github: 'https://github.com/Nurtimax/medcheck',
    demo: 'https://medcheck-three.vercel.app/',
    image: { src: '/projects/medcheck.webp', width: 1280, height: 897 },
    tone: { background: '#bfe9d6', ink: '#0b2e20' }
  },
  {
    id: 'gadgetarium',
    title: 'Gadgetarium',
    year: '2023',
    group: 'web',
    description:
      'Магазин с фильтрами, корзиной, избранным, сравнением товаров и историей заказов. В админ-панели — товары, скидки, статусы заказов и инфографика продаж.',
    stack: ['React', 'JavaScript', 'Redux Toolkit', 'Material UI', 'Stripe'],
    github: 'https://github.com/Nurtimax/gadgetarium',
    demo: 'https://gadgetarium.vercel.app/',
    figma:
      'https://www.figma.com/file/xiRfOZzx4shX7RovOuh2sy/Gadgetarium-(%D0%A8%D0%BA%D0%BE%D0%BB%D1%8C%D0%BD%D1%8B%D0%B9-%D0%BF%D1%80%D0%BE%D0%B5%D0%BA%D1%82)?type=design&node-id=3%3A26435&t=54EoG3G30J4TP1Ve-1',
    image: { src: '/projects/gadgetarium.webp', width: 1280, height: 772 },
    tone: { background: '#ffcbe2', ink: '#3d0a24' }
  },
  {
    id: 'bilingual',
    title: 'Bilingual',
    year: '2023',
    group: 'web',
    description:
      'Сервис, где можно составить тест на двух языках и пройти его, в том числе голосом через микрофон. Время на ответы настраивается, администратор управляет тестами и пользователями.',
    stack: ['Next.js', 'React', 'TypeScript', 'Redux Toolkit', 'Material UI', 'Storybook'],
    github: 'https://github.com/Nurtimax/bilimgual',
    demo: 'https://bilimgual.vercel.app/',
    figma:
      'https://www.figma.com/file/Jsif3YTj9p3LqXL9DhEbvI/Bilingual?type=design&node-id=948%3A13239&t=UAXQ90HGWPp4JuaS-1',
    image: { src: '/projects/bilingual.webp', width: 1280, height: 899 },
    tone: { background: '#d3d9ff', ink: '#141b4d' }
  },
  {
    id: 'finanalyst',
    title: 'Finanalyst',
    year: '2023',
    group: 'web',
    description:
      'Помогает вести бюджет: суммы по магазинам и месяцам складываются в таблицу, итоги считаются сами. Можно завести свои таблицы и расписание по дням, а открыть всё это — прямо из Telegram.',
    stack: ['React', 'TypeScript', 'Redux Toolkit', 'Material UI', 'Firebase'],
    github: 'https://github.com/Nurtimax/Finanalyst',
    demo: 'https://finanalyst.vercel.app/',
    image: { src: '/projects/finanalyst.webp', width: 1280, height: 741 },
    tone: { background: '#ffe59c', ink: '#332600' }
  },
  {
    id: 'trello',
    title: 'Trello',
    year: '2022',
    group: 'practice',
    description:
      'Учебный клон доски задач: регистрация, доски с фоновыми картинками, списки и карточки, которые можно добавлять, менять и удалять.',
    stack: ['React', 'JavaScript', 'Redux Toolkit', 'Styled Components', 'Firebase'],
    github: 'https://github.com/Nurtimax/my_trello',
    demo: 'https://nurtimax.github.io/my_trello/'
  },
  {
    id: 'sport-rec',
    title: 'Sport Rec',
    year: '2024',
    group: 'practice',
    description:
      'Адаптивная вёрстка ленты: мобильное меню, вход по номеру телефона, пост с галереей и вложенными комментариями, фильтр.',
    stack: ['React', 'TypeScript', 'Vite', 'Material UI', 'Swiper'],
    github: 'https://github.com/Nurtimax/sport-rec-layout'
  },
  {
    id: 'contributions-graph',
    title: 'Contributions Graph',
    year: '2023',
    group: 'practice',
    description:
      'Тестовое задание: календарь активности, как в профиле GitHub. Дни раскладываются по неделям и окрашиваются по числу вкладов.',
    stack: ['React', 'TypeScript', 'Vite', 'Redux Toolkit', 'Material UI'],
    github: 'https://github.com/Nurtimax/Junior_WEB_Developer_Innovation_Digital',
    demo: 'https://junior-web-developer-innovation-digital.vercel.app/'
  },
  {
    id: 'cryptocoins',
    title: 'CryptoCoins',
    year: '2024',
    group: 'practice',
    description:
      'Мобильное приложение на Flutter: список криптовалют с ценами в долларах, обновление свайпом и повтор запроса при ошибке.',
    stack: ['Flutter', 'Dart', 'BLoC', 'Firebase'],
    github: 'https://github.com/Nurtimax/CryptoCoins'
  },
  {
    id: 'object-converter',
    title: 'Object Converter',
    year: '2024',
    group: 'practice',
    description:
      'Утилита для разработчика: превращает JS-объект в таблицу ключей и значений и сверяет её со списком слов.',
    stack: ['React', 'TypeScript', 'Material UI'],
    github: 'https://github.com/Nurtimax/development-tools',
    demo: 'https://development-tools-iota.vercel.app/'
  },
  {
    id: 'portfolio',
    title: 'Этот сайт',
    year: '2026',
    group: 'practice',
    description:
      'Портфолио, которое вы сейчас читаете: одна страница, светлая и тёмная тема, без UI-библиотек.',
    stack: ['Next.js', 'React', 'TypeScript'],
    github: 'https://github.com/Nurtimax/portfolio'
  }
];

export const byGroup = (group: ProjectGroup) =>
  PROJECTS.filter((project) => project.group === group);
