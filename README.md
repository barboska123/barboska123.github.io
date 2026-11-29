# VPS и облачные платформы (AWS, GCP)

**Облако без тумана** — учебный путеводитель по VPS и облачным платформам.

**Работающий сайт:** https://barboska123.github.io/DimacssPeredelka/index.html

Учебный многостраничный путеводитель по VPS, моделям облачных услуг, AWS и Google Cloud Platform (GCP). Брендовое название сайта — «Облако без тумана».

## Технологии

- HTML5 и CSS3
- Panda CSS 0.53
- JavaScript для мобильной навигации и демонстрационной формы
- Vite для локального запуска

## Запуск

Требуются Node.js и pnpm.

```sh
pnpm install
pnpm run build
pnpm run dev
```

После запуска Vite откройте адрес, указанный в терминале.

## Страницы

В проекте 9 связанных страниц: `index.html` (обзор), `vps.html` (VPS), `cloud-models.html` (модели облака), `providers.html` (AWS и Google Cloud), `choose.html` (выбор платформы), `security.html` (безопасность), `costs.html` (стоимость), `video.html` (видео) и `about.html` (о проекте).

## Сборка

`pnpm run build` генерирует CSS Panda и собирает страницы в `dist/`. Также обновляются HTML-файлы в корне репозитория, используемые GitHub Pages.
