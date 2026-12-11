# Molly Route — сайт (UA / EN)

Astro (статика). Украинский — основной (`/`), английский — `/en/`.

## Запуск
```
npm install
npm run dev      # http://localhost:4321
npm run build    # готовый сайт в dist/
```

## Структура
- `src/content/works/*.md` — одна работа = один файл (название UA/EN, год, техника, размер, серия, статус, цена)
- `src/assets/works/` — картинки работ (jpg/png, любой размер — оптимизируются автоматически)
- `src/data/exhibitions.ts` — выставки и резиденции (для страницы «Маршрут» и карты)
- `src/i18n/ui.ts` — все тексты интерфейса и био на двух языках
- `src/config.ts` — email и соцсети (пустой email не показывается)
- `_source/wix-dump/originals/` — оригиналы, скачанные со старого Wix-сайта
- `scripts/prep-images.mjs` — как готовились картинки

## Добавить новую работу (2 минуты)
1. Положить файл в `src/assets/works/w15.jpg`
2. `npm run new-work -- w15 "Назва" "Title" 2026`
3. Открыть `src/content/works/w15.md`, заполнить поля (`status: available|sold|collection|nfs`)
4. Работа появится в архиве, на странице `/works/w15/` и в sitemap на обоих языках. `featured: true` — показать на главной.

## Деплой (после покупки mollyroute.com)
Cloudflare Pages или Netlify: build `npm run build`, папка `dist`. Домен подключается в панели хостинга, DNS-записи добавляются у регистратора.
