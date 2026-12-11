// Источник: старый сайт на Wix. Координаты — центр города (для карты).
// TODO (спросить Молли): проверить названия, добавить ссылки на анонсы и фото.
export const mapCountry: Record<string,string> = { 'Україна':'Ukraine','Франція':'France','Німеччина':'Germany','Фінляндія':'Finland','Польща':'Poland','Австрія':'Austria' };
export type Kind = 'solo' | 'group' | 'residency';
export interface Item {
  year: number; kind: Kind; title: string; venue: string;
  city: { uk: string; en: string }; country: { uk: string; en: string };
  lat: number; lng: number; note?: { uk: string; en: string };
}
const UA = { uk: 'Україна', en: 'Ukraine' };
const KYIV = { city: { uk: 'Київ', en: 'Kyiv' }, country: UA, lat: 50.4501, lng: 30.5234 };
const LVIV = { city: { uk: 'Львів', en: 'Lviv' }, country: UA, lat: 49.8397, lng: 24.0297 };
const LUTSK = { city: { uk: 'Луцьк', en: 'Lutsk' }, country: UA, lat: 50.7472, lng: 25.3254 };
const KHARKIV = { city: { uk: 'Харків', en: 'Kharkiv' }, country: UA, lat: 49.9935, lng: 36.2304 };

export const exhibitions: Item[] = [
  { year: 2026, kind: 'solo', title: 'Swifts Before August', venue: 'Squat 17b', ...KYIV },
  { year: 2024, kind: 'solo', title: 'One day we will all die', venue: 'Draft Gallery', ...KYIV },
  { year: 2021, kind: 'solo', title: 'Graphics about Kyiv', venue: 'Nf Sichovyh', ...KYIV },
  { year: 2019, kind: 'solo', title: 'Two O\'Clock at Night', venue: 'Mystetskyi Barbakan', ...KYIV },

  { year: 2026, kind: 'group', title: 'Le Pont', venue: 'Le Garage Moderne', city: { uk: 'Бордо', en: 'Bordeaux' }, country: { uk: 'Франція', en: 'France' }, lat: 44.8378, lng: -0.5792 },
  { year: 2026, kind: 'group', title: 'First act. Nahirna 22', venue: 'VIVID FUSION', ...KYIV },
  { year: 2025, kind: 'group', title: 'The Other Beside Me', venue: 'The Korsaks’ Museum of Contemporary Ukrainian Art', ...LUTSK },
  { year: 2025, kind: 'group', title: 'HAUNTED', venue: 'DER MIXER Gallery', city: { uk: 'Франкфурт', en: 'Frankfurt' }, country: { uk: 'Німеччина', en: 'Germany' }, lat: 50.1109, lng: 8.6821 },
  { year: 2025, kind: 'group', title: 'Closed Garden', venue: 'Kut Artist-Run Space', ...KYIV },
  { year: 2024, kind: 'group', title: 'Open Book', venue: 'Kyiv Institute of Automation', ...KYIV },
  { year: 2024, kind: 'group', title: 'Empty Garden', venue: 'Kyiv Institute of Automation', ...KYIV },
  { year: 2023, kind: 'group', title: 'Assembly Scheme', venue: 'M17 Contemporary Art Center', ...KYIV, note: { uk: 'учасниця й співорганізаторка', en: 'participant and co-organizer' } },
  { year: 2022, kind: 'group', title: 'Relocation', venue: 'PM Gallery', ...LVIV },
  { year: 2022, kind: 'group', title: 'Open Space Studio', venue: 'White World Gallery', ...KYIV },
  { year: 2021, kind: 'group', title: 'Institualization', venue: 'Imagine Point Gallery', ...KYIV },
  { year: 2021, kind: 'group', title: 'Popcorn', venue: 'Imagine Point Gallery', ...KYIV },
  { year: 2020, kind: 'group', title: '«Museum of Contemporary Art of Ukraine» project', venue: 'Kyiv Institute of Automation', ...KYIV },
  { year: 2019, kind: 'group', title: 'A4 Ballpoint Pen', venue: 'Karas Gallery', ...KYIV },
  { year: 2018, kind: 'group', title: 'A4 Ballpoint Pen', venue: 'Karas Gallery', ...KYIV },
  { year: 2016, kind: 'group', title: 'A4 Ballpoint Pen', venue: 'Karas Gallery', ...KYIV },

  { year: 2025, kind: 'residency', title: 'Artists at Risk', venue: 'Story Villa Heinävaara', city: { uk: 'Heinävaara', en: 'Heinävaara' }, country: { uk: 'Фінляндія', en: 'Finland' }, lat: 62.4, lng: 28.9 },
  { year: 2024, kind: 'residency', title: 'Artistic Residency', venue: '', ...KHARKIV },
  { year: 2023, kind: 'residency', title: 'Artistic Residency', venue: 'Ukrainian House', city: { uk: 'Перемишль', en: 'Przemyśl' }, country: { uk: 'Польща', en: 'Poland' }, lat: 49.7838, lng: 22.7677 },
  { year: 2022, kind: 'residency', title: 'Office Ukraine', venue: '', city: { uk: 'Фельдкірх', en: 'Feldkirch' }, country: { uk: 'Австрія', en: 'Austria' }, lat: 47.2386, lng: 9.5978 },
];
