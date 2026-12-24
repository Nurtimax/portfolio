import { IGithubProject } from '@/types';

export const GITHUB_REPOSITORIES_URL = 'https://github.com/Nurtimax?tab=repositories';

const GITHUB_PROJECTS: IGithubProject[] = [
  {
    id: 'nur-max',
    title: 'NUR MAX',
    description:
      'Telegram Mini App с планом питания на месяц и учётом расходов на еду: отметка приёмов пищи, замена блюд, дневной лимит, три языка, тёмная тема. В репозитории также бот-напоминалка на NestJS с PostgreSQL.',
    stack: ['React', 'Ionic', 'TypeScript', 'Zustand', 'NestJS', 'PostgreSQL'],
    github: 'https://github.com/Nurtimax/nur-max',
    demo: 'https://nur-max.netlify.app/'
  },
  {
    id: 'cargo-bot',
    title: 'Cargo Bot',
    description:
      'Два Telegram-бота для карго-доставки: клиент регистрируется, получает персональный код, добавляет трек-коды и видит свои посылки; админ загружает Excel с посылками, задаёт цену за кг и ищет по коду.',
    stack: ['NestJS', 'TypeScript', 'Telegraf', 'TypeORM', 'PostgreSQL', 'Docker'],
    github: 'https://github.com/Nurtimax/cargo-bot'
  },
  {
    id: 'nest-lalafo-parser',
    title: 'Lalafo Parser',
    description:
      'Парсер объявлений lalafo.kg: собирает товары и справочники моделей телефонов, ноутбуков и авто, отправляет объявления в Telegram на модерацию и публикует одобренные через API маркетплейса.',
    stack: ['NestJS', 'TypeScript', 'Playwright', 'Telegraf', 'Swagger'],
    github: 'https://github.com/Nurtimax/NEST-LALAFO-PARSER'
  },
  {
    id: 'nur-dev',
    title: 'Universal JSON Importer',
    description:
      'Браузерный инструмент для импорта JSON в любой HTTP API: мастер из 5 шагов с рекурсивным сопоставлением полей, пресетами, предпросмотром и отправкой пачками с параллельными запросами и повтором ошибок.',
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Zustand'],
    github: 'https://github.com/Nurtimax/nur-dev'
  },
  {
    id: 'porter-taxi-bishkek',
    title: 'Эвакуатор 24/7',
    description:
      'Одностраничный лендинг круглосуточной службы эвакуатора в Бишкеке: условия, цена, города, кнопки звонка и WhatsApp. HTML пререндерится при сборке для SEO, клики по контактам уходят в аналитику.',
    stack: ['React', 'TypeScript', 'Vite', 'Firebase', 'Vitest', 'Cypress'],
    github: 'https://github.com/Nurtimax/porter-taxi-bishkek',
    demo: 'https://evacuatr-312-bishkek.kg/'
  },
  {
    id: 'nasyikat-media',
    title: 'Nasyikat Media',
    description:
      'Исламский просветительский портал на кыргызском языке: дуа, хадисы, суры, время намаза, тасбих-счётчик, калькулятор закята, библиотека книг и курсы. Командный проект.',
    stack: ['React', 'JavaScript', 'Material UI', 'React Router', 'Swiper'],
    github: 'https://github.com/Nurtimax/nasyikat-media',
    demo: 'https://nasyikat-media-ashen.vercel.app/'
  },
  {
    id: 'sport-rec-layout',
    title: 'Sport Rec',
    description:
      'Адаптивная вёрстка страницы ленты спортивной платформы: шапка с навигацией и меню профиля, мобильное меню, окно входа по номеру телефона, пост с галереей и вложенными комментариями, фильтр ленты.',
    stack: ['React', 'TypeScript', 'Vite', 'Material UI', 'Swiper'],
    github: 'https://github.com/Nurtimax/sport-rec-layout'
  },
  {
    id: 'github-contributions-graph',
    title: 'GitHub Contributions Graph',
    description:
      'Тестовое задание: график активности в стиле GitHub contributions. Данные календаря загружаются по API, дни раскладываются по неделям и окрашиваются по числу вкладов, дата показывается в подсказке.',
    stack: ['React', 'TypeScript', 'Vite', 'Redux Toolkit', 'Material UI'],
    github: 'https://github.com/Nurtimax/Junior_WEB_Developer_Innovation_Digital',
    demo: 'https://junior-web-developer-innovation-digital.vercel.app/'
  },
  {
    id: 'cryptocoins',
    title: 'CryptoCoins',
    description:
      'Flutter-приложение со списком криптовалют: цены в USD из API CryptoCompare, обновление свайпом, экран ошибки с повтором и экран логов.',
    stack: ['Flutter', 'Dart', 'BLoC', 'Dio', 'Firebase'],
    github: 'https://github.com/Nurtimax/CryptoCoins'
  },
  {
    id: 'development-tools',
    title: 'Dev Tools: Object Converter',
    description:
      'Утилита для разработчика: разбирает вставленный JS-объект на пары ключ-значение, выводит их в таблице и сверяет значения со списком слов, отмечая найденные и отсутствующие.',
    stack: ['React', 'TypeScript', 'Material UI', 'MUI X Data Grid'],
    github: 'https://github.com/Nurtimax/development-tools',
    demo: 'https://development-tools-iota.vercel.app/'
  },
  {
    id: 'portfolio',
    title: 'Portfolio',
    description:
      'Этот сайт-портфолио: одностраничный лендинг с разделами о себе, навыках, услугах и проектах, с анимациями и адаптивной вёрсткой.',
    stack: ['Next.js', 'TypeScript', 'Material UI', 'Redux Toolkit', 'Framer Motion'],
    github: 'https://github.com/Nurtimax/portfolio'
  }
];

export default GITHUB_PROJECTS;
