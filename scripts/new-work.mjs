// Использование: npm run new-work -- <id> "Назва UA" "Title EN" [рік]
// Затем положите картинку в src/assets/works/<id>.jpg|png и поправьте строку image в файле.
import fs from 'node:fs';
const [id, uk, en, year] = process.argv.slice(2);
if (!id || !uk || !en) {
  console.log('npm run new-work -- w15 "Назва" "Title" 2026');
  process.exit(1);
}
const file = `src/content/works/${id}.md`;
if (fs.existsSync(file)) { console.log('Уже существует:', file); process.exit(1); }
const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(file, `---
title:
  uk: "${uk}"
  en: "${en}"
image: ../../assets/works/${id}.jpg
${year ? `year: ${year}\n` : ''}# medium: { uk: "Гелева ручка на папері", en: "Gel pen on paper" }
# size: "30 × 40 cm"
# series: { uk: "", en: "" }
status: unknown   # available | sold | collection | nfs | unknown
added: ${today}
---
`);
console.log('Создано', file);
