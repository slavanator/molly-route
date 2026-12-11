// Коллекции (серии) для плиток на главной. Работа попадает в серию через поле `series` в src/content/works/*.md
export const series = [
  { id: 'animals', title: { uk: 'Тварини', en: 'Animals' } },
  { id: 'objects', title: { uk: 'Речі', en: 'Objects' } },
  { id: 'plants', title: { uk: 'Рослини', en: 'Plants' } },
  { id: 'rooms', title: { uk: 'Кімнати й люди', en: 'Rooms & people' } },
];
// Серии/проекты с выставок — внешние ссылки (изображений пока нет)
export const projects = [
  {
    id: 'qr-of-paws',
    title: { uk: 'Qr of paws', en: 'Qr of paws' },
    note: { uk: 'відео, фото на плівку · 2020 · M17', en: 'video, film photography · 2020 · M17' },
    url: 'https://m17.kiev.ua/en/painters/molly-route-1/',
  },
];
