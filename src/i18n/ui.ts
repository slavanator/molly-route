export type Lang = 'uk' | 'en';
export const langs: Lang[] = ['uk', 'en'];

export const ui = {
  uk: {
    tagline: 'Основний матеріал — чорна гелева ручка',
    nav: { archive: 'Малюнки', route: 'Маршрут', about: 'Про мене', contact: 'Контакти' },
    home: {
      heroKicker: 'Київ · графіка · з 2014',
      heroTitle: 'Малюю чорною гелевою ручкою.',
      heroText: 'Птахи, листя, речі й кімнати — лінія за лінією. Каталог росте разом зі студією.',
      latest: 'Свіже зі студії',
      allWorks: 'Усі малюнки',
      collections: 'Колекції',
      collectionsText: 'Серії рисунків і проєкти з виставок.',
      works: 'робіт',
      routeTitle: 'Маршрут',
      routeText: 'Студія в Києві, виставки й резиденції в Україні та Європі.',
      routeLink: 'Подивитись на карті',
      aboutLink: 'Читати більше',
      bookTitle: 'Книга',
      bookText: 'Ілюстрації Molly Route до збірки поезій та коротких історій.',
      bookMeta: 'Видавництво «Комубук», 2026',
      bookLink: 'Про книгу',
      bookBuy: 'Купити книгу',
      contactTitle: 'Цікавить робота, співпраця чи виставка?',
      contactText: 'Напишіть — відповім сама.',
    },
    archive: { title: 'Малюнки', intro: 'Усі роботи студії. Додаються регулярно.', all: 'Усі', works: 'робіт' },
    work: { back: '← Малюнки', year: 'Рік', medium: 'Техніка', size: 'Розмір', series: 'Серія', status: 'Статус', price: 'Ціна', enquire: 'Запитати про роботу', prev: '← Попередня', next: 'Наступна →' },
    status: { available: 'Доступна', sold: 'Продана', collection: 'У колекції', nfs: 'Не продається', unknown: '' },
    route: { title: 'Маршрут', intro: 'Виставки, резиденції й студії — карта шляху Molly Route.', solo: 'Персональні виставки', group: 'Групові виставки', residency: 'Резиденції', mapNote: 'Карта світу: місця виставок і резиденцій.', countries: 'країн', cities: 'міст', events: 'подій', all: 'Усі', world: 'Світ', europe: 'Європа', legendEx: 'виставки', legendRes: 'резиденції / студії', visited: 'країни, де була' },
    about: {
      title: 'Про мене',
      bio: [
        'Я народилась у Києві 1988 року. Після школи вивчала дизайн одягу та мистецьку освіту — творчість супроводжувала мене на всьому шляху.',
        'З 2014 року я створюю авторські листівки, які мандрують у різні куточки світу. Того ж року з’явився мій творчий псевдонім — Molly Route.',
        'Сьогодні працюю у власній студії в колишньому Київському інституті автоматики — просторі, що виріс у мистецьку спільноту.',
      ],
      intro: 'З 2014 року створюю авторські листівки, що мандрують різними куточками світу. Працюю у власній студії в колишньому Київському інституті автоматики — просторі, що виріс у мистецьку спільноту.',
      medium: 'Основний матеріал — чорна гелева ручка',
      more: 'Окрім малюнка, працюю з фотографією (зокрема на плівку), офортом, живописом, скульптурою та відео. Вдома зі мною живе кішка Марічка, а поруч — завжди кава.',
      education: 'Освіта: Київський університет імені Бориса Грінченка, Інститут мистецтв — образотворче мистецтво, вчитель мистецтв.',
      portraitAlt: 'Molly Route за малюванням',
    },
    contact: { title: 'Контакти', intro: 'Для співпраці, виставок, придбання робіт та листівок.', email: 'Email', social: 'Соцмережі', shop: 'Принти на Saatchi Art', soon: 'Email буде додано найближчим часом — поки що пишіть в Instagram або Facebook.' },
    footer: { rights: 'Усі зображення © Molly Route' },
    lang: { uk: 'UA', en: 'EN' },
  },
  en: {
    tagline: 'Primary medium — black gel pen',
    nav: { archive: 'Drawings', route: 'Route', about: 'About', contact: 'Contact' },
    home: {
      heroKicker: 'Kyiv · drawing · since 2014',
      heroTitle: 'I draw with a black gel pen.',
      heroText: 'Birds, leaves, objects and rooms — line by line. The catalog grows with the studio.',
      latest: 'Fresh from the studio',
      allWorks: 'All drawings',
      collections: 'Collections',
      collectionsText: 'Drawing series and exhibition projects.',
      works: 'works',
      routeTitle: 'Route',
      routeText: 'A studio in Kyiv, exhibitions and residencies across Ukraine and Europe.',
      routeLink: 'See the map',
      aboutLink: 'Read more',
      bookTitle: 'Book',
      bookText: 'Illustrations by Molly Route for a collection of poems and short stories.',
      bookMeta: 'Komubook, 2026',
      bookLink: 'About the book',
      bookBuy: 'Buy the book',
      contactTitle: 'Interested in a work, a collaboration or an exhibition?',
      contactText: 'Write to me — I answer myself.',
    },
    archive: { title: 'Drawings', intro: 'Every work from the studio. New pieces are added regularly.', all: 'All', works: 'works' },
    work: { back: '← Drawings', year: 'Year', medium: 'Medium', size: 'Size', series: 'Series', status: 'Status', price: 'Price', enquire: 'Enquire about this work', prev: '← Previous', next: 'Next →' },
    status: { available: 'Available', sold: 'Sold', collection: 'In a collection', nfs: 'Not for sale', unknown: '' },
    route: { title: 'Route', intro: 'Exhibitions, residencies and studios — the map of Molly Route’s path.', solo: 'Solo exhibitions', group: 'Group exhibitions', residency: 'Residencies', mapNote: 'World map: exhibition and residency locations.', countries: 'countries', cities: 'cities', events: 'events', all: 'All', world: 'World', europe: 'Europe', legendEx: 'exhibitions', legendRes: 'residencies / studios', visited: 'countries visited' },
    about: {
      title: 'About',
      bio: [
        'I was born in Kyiv in 1988. After school, I studied fashion design and art education, with creativity accompanying me throughout this path.',
        'Since 2014, I have been creating original postcards that have traveled to different corners of the world. That same year, my artistic pseudonym — Molly Route — was born.',
        'Today, I work in my own studio located in the former Kyiv Institute of Automation, a space that has grown into an artistic community.',
      ],
      intro: 'Since 2014 I have been creating original postcards that travel to different corners of the world. I work in my own studio in the former Kyiv Institute of Automation, a space that has grown into an artistic community.',
      medium: 'Primary medium — black gel pen',
      more: 'Besides drawing, I work with photography (including film), etching, painting, sculpture and video. At home I live with my cat Marichka, and there is always coffee nearby.',
      education: 'Education: Borys Grinchenko Kyiv University, Institute of Arts — Fine Art, Art Teacher.',
      portraitAlt: 'Molly Route drawing',
    },
    contact: { title: 'Contact', intro: 'For collaborations, exhibitions, works and postcards.', email: 'Email', social: 'Social', shop: 'Prints on Saatchi Art', soon: 'Email will be added soon — for now, message on Instagram or Facebook.' },
    footer: { rights: 'All images © Molly Route' },
    lang: { uk: 'UA', en: 'EN' },
  },
} as const;

export function t(lang: Lang) { return ui[lang]; }
const BASE = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');
/** Путь с учётом языка: url('en','/archive/') -> /en/archive/ ; url('uk','/archive/') -> /archive/ (+ base, если сайт лежит в подпапке) */
export function url(lang: Lang, path = '/') { return BASE + (lang === 'uk' ? path : '/en' + path); }
/** Тот же путь на другом языке */
export function switchPath(lang: Lang, pathname: string) {
  const p = BASE && pathname.startsWith(BASE) ? pathname.slice(BASE.length) || '/' : pathname;
  const bare = p.startsWith('/en/') ? p.slice(3) : p === '/en' ? '/' : p;
  return BASE + (lang === 'uk' ? bare : '/en' + bare);
}
