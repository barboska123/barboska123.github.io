import { cls } from './theme.js'
import { pages } from './content.js'

const paths = {
  logo: 'M12 2 1.5 7.5 12 13 22.5 7.5Z M1.5 12 12 17.5 22.5 12 M1.5 16.5 12 22 22.5 16.5',
  menu: 'M3 5h18M3 12h18M3 19h18',
  close: 'M5 5l14 14M19 5 5 19',
  arrow: 'M4 12h16M13 5l7 7-7 7',
  up: 'M5 19 19 5M6 5h13v13',
  play: 'M9 7.5v9l7-4.5ZM22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z',
  server:
    'M4 3h16q2 0 2 2v4q0 2-2 2H4q-2 0-2-2V5q0-2 2-2Zm0 10h16q2 0 2 2v4q0 2-2 2H4q-2 0-2-2v-4q0-2 2-2ZM6 7h.5M6 17h.5M11 7h7m-7 10h7',
  layers: 'M12 2 2 7.5 12 13 22 7.5ZM2 12l10 5.5L22 12M2 16.5 12 22l10-5.5',
  cloud: 'M6 19a4.5 4.5 0 0 1-1-8.9A7 7 0 0 1 18.6 9a5 5 0 0 1-.6 10Z',
  route:
    'M5 7a2 2 0 1 0 0-4 2 2 0 1 0 0 4Zm14 14a2 2 0 1 0 0-4 2 2 0 1 0 0 4ZM7 5h10a3.5 3.5 0 0 1 0 7H7a3.5 3.5 0 0 0 0 7h10',
  shield: 'M12 2 3.5 5v6c0 5 4 9 8.5 11 4.5-2 8.5-6 8.5-11V5ZM8.5 12l2.5 2.5 5-5',
  chart: 'M3 3v18h18M7 16v-4m6 4V5m6 11V8',
  book: 'M12 6C9 4 5 4 2 5v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1Zm0 0v14',
}
const icon = (id, size = 20) =>
  `<svg aria-hidden="true" focusable="false" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[id]}"/></svg>`
const brand = `<a class="${cls('brand')}" href="index.html">${icon('logo', 32)}Облако без тумана</a>`
const number = (i) => String(i).padStart(2, '0')
const list = (entries) =>
  `<ul class="${cls('links')}">${entries
    .map(([url, label]) => `<li><a href="${url}">${label} ${icon('arrow', 16)}</a></li>`)
    .join('\n')}</ul>`

function header(active) {
  return `<a class="skip" href="#main">К содержанию</a>
    <header class="${cls('header')}">
      <div class="${cls('shell')}"><div class="${cls('bar')}">
        ${brand}
        <button type="button" class="${cls('toggle')}" aria-controls="primary-nav" aria-expanded="false" aria-label="Открыть меню">
          ${icon('menu', 22)}${icon('close', 22)}
        </button>
        <nav class="${cls('nav')}" id="primary-nav" aria-label="Основная навигация">
          ${pages.map((p, i) => `<a href="${p.file}"${i === active ? ' aria-current="page"' : ''}>${p.nav}</a>`).join('\n')}
        </nav>
      </div></div>
    </header>`
}

function sidebar(page, next) {
  const anchors = page.sections?.map(([id, title]) => ['#' + id, title])
  return `<aside class="${cls('sidebar')}" aria-label="Дополнительная навигация">
    <div class="${cls('panel')}">
      <h2>${anchors ? 'На этой странице' : 'По задаче'}</h2>
      ${list(
        anchors ?? [
          ['providers.html#catalog', 'Сравнить AWS и GCP'],
          ['choose.html#scenario', 'Выбрать платформу'],
          ['costs.html#calculator', 'Рассчитать расходы'],
          ['security.html#backup', 'Проверить копии'],
        ],
      )}
    </div>
    <div class="${cls('panel')}">
      <span class="${cls('label')}">${icon(next.icon, 18)} ${page.sections ? 'Читайте дальше' : 'Видео · 10 сек'}</span>
      <h2>${next.title}</h2><p>${next.card}</p>
      <a class="${cls('link')}" href="${next.file}">${next.file === 'video.html' ? 'Смотреть видео' : 'Перейти к разделу'} →</a>
    </div>
  </aside>`
}

function home(page) {
  return `<div class="${cls('intro')}"><div class="${cls('shell')}"><div class="${cls('hero')}">
    <div>
      <p class="${cls('label')}">${icon('book', 18)}VPS · AWS · Google Cloud</p>
      <h1 class="${cls('headline')}">VPS и облачные <span>платформы</span></h1>
    </div>
    <div>
      <p class="${cls('lede')}">${page.intro}</p>
      <div class="${cls('actions')}">
        <a class="${cls('button')}" href="vps.html">Начать с VPS ${icon('arrow', 18)}</a>
        <a class="${cls('secondary')}" href="video.html">${icon('play', 18)} Смотреть видео</a>
      </div>
    </div>
  </div></div></div>
  <div class="${cls('shell')}"><div class="${cls('layout')}">
    <section class="${cls('section')}" aria-labelledby="topics">
      <h2 id="topics">Содержание</h2>
      <div class="${cls('grid')}">${pages
        .slice(1, 7)
        .map(
          (p, i) => `
        <a class="${cls('card')}" href="${p.file}">
          <span class="${cls('symbol')}" aria-hidden="true">${number(i + 1)} ${icon(p.icon, 22)}</span>
          <div><h3>${p.title}</h3><p>${p.card}</p></div>
          ${icon('arrow', 18)}
        </a>`,
        )
        .join('')}
      </div>
    </section>
    ${sidebar(page, pages[7])}
  </div></div>`
}

function article(page, index) {
  const next = pages[index + 1] ?? pages[1]
  return `<div class="${cls('shell')}"><div class="${cls('layout')}">
    <article class="${cls('stack')}" aria-labelledby="page-title">
      <div class="${cls('section')}">
        <p class="${cls('label')}"><a href="index.html">Обзор</a> / ${number(index)} · ${page.nav}</p>
        <h1 class="${cls('title')}" id="page-title">${page.title}</h1>
        <p class="${cls('lede')}">${page.intro}</p>
      </div>
      ${page.sections
        .map(
          ([id, title, html]) => `<section class="${cls('section')}" aria-labelledby="${id}">
        <h2 id="${id}">${title}</h2>
        ${html}
      </section>`,
        )
        .join('\n')}
      <div><a class="${cls('button')}" href="${next.file}">${next.nav} ${icon('arrow', 18)}</a></div>
    </article>
    ${sidebar(page, next)}
  </div></div>`
}

const footer = `<footer class="${cls('footer')}">
  <div class="${cls('shell')}"><div class="${cls('footerRow')}">
    <span>© 2026 Облако без тумана</span>
    <a href="https://github.com/barboska123" rel="author">Связь с автором · @barboska123</a>
    <a href="about.html">О проекте</a>
    <a href="https://github.com/barboska123/barboska123.github.io">Исходный код ↗</a>
  </div></div>
</footer>`

export function render(page, index) {
  return `<!doctype html>
<html lang="ru">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${page.intro}">
  <meta name="theme-color" content="#0a101a">
  <title>${page.title}${index === 8 ? ' · О проекте' : ' · Облако без тумана'}</title>
  <link rel="icon" href="assets/icon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="styles.css">
  <script src="app.js" defer></script>
</head>
<body>
  ${header(index)}
  <main id="main">${index === 0 ? home(page) : article(page, index)}</main>
  ${footer}
</body>
</html>
`
}
