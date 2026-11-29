# Облако без тумана

> **Live-сайт:** будет добавлен после публикации на GitHub Pages

Учебный многостраничный сайт по теме **VPS и облачные платформы (AWS, Google Cloud)**. Проект показывает, как с помощью Panda CSS и собственных CSS-правил собрать семантическую адаптивную верстку с общей структурой, таблицами, видео, формами и responsive-навигацией.

## Страницы

1. Обзор — `index.html`
2. Что такое VPS — `vps.html`
3. Модели облачных услуг — `cloud-models.html`
4. AWS и Google Cloud — `providers.html`
5. Как выбрать платформу — `choose.html`
6. Безопасность облака — `security.html`
7. Стоимость облака — `costs.html`
8. Видео и визуализация — `video.html`
9. О проекте и форма обратной связи — `about.html`

## Технологии

- HTML5: семантическая структура, таблица с `caption`, `thead`, `tbody`, формы, lists, video.
- CSS3: кастомные токены, mobile-first правила, breakpoints `<768px`, `>=768px`, `>=992px`, responsive images (`srcset`, `sizes`).
- Panda CSS: конфигурация токенов и генерации в `panda.config.ts`.
- Native JavaScript: бургер-навигация и демонстрационная форма.
- Vite: локальная раздача готовой статической папки `dist`.

## Запуск

```bash
pnpm install
pnpm run build
pnpm run dev
```

Если CLI Panda CSS не может загрузить нативный `lightningcss` в конкретной среде, статические HTML-страницы всё равно собираются скриптом `scripts/build-pages.mjs` в папку `dist`.

## Материалы сдачи

- `read.md` — поля для ФИО, группы, темы, ссылок и описание состава архива.
- `report.md` — текст доклада на 7–10 минут с анализом связки темы и Panda CSS.
