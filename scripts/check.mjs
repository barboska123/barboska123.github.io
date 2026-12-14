import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { pages } from '../src/content.js'

const read = (file) => readFileSync(file, 'utf8')
const files = new Map(pages.map((page) => [page.file, read(page.file)]))
assert.ok(files.size >= 8 && files.size <= 10)
for (const [file, html] of files) {
  assert.equal(html, read('dist/' + file))
  assert.doesNotMatch(html, /undefined|lorem ipsum|panda-demo/i)
  for (const tag of ['header', 'nav', 'main', 'aside', 'footer', 'h1']) {
    assert.equal(html.match(new RegExp(`<${tag}\\b`, 'g'))?.length, 1, file + ' / ' + tag)
  }
  assert.match(html, /class="layout d_grid [^"]*lg:grid-tc_/)
  assert.ok(html.includes(`href="${file}" aria-current="page"`))
  for (const [, url] of html.matchAll(/(?:href|src|poster)="([^"]+)"/g)) {
    if (url.startsWith('https://')) continue
    const [target, fragment] = url.split('#')
    if (target) assert.ok(existsSync('dist/' + target), file + ' → ' + target)
    if (fragment) assert.ok(files.get(target || file)?.includes(`id="${fragment}"`), url)
  }
  for (const [img] of html.matchAll(/<img\b[^>]+>/g)) {
    for (const field of ['alt', 'title', 'srcset', 'sizes']) assert.ok(img.includes(field + '="'))
    const paths = img.match(/srcset="([^"]+)"/)[1].split(',')
    for (const item of paths) assert.ok(existsSync('dist/' + item.trim().split(' ')[0]))
  }
}
assert.equal(read('styles.css'), read('src/styled-system/styles.css'))
assert.match(read('styles.css'), /@layer utilities\s*\{/)
assert.match(read('providers.html'), /<table\b/)
assert.match(read('video.html'), /<video\b/)
assert.match(read('costs.html'), /<form\b/)
console.log(`Проверено страниц: ${files.size}. Локальные ссылки и ресурсы доступны.`)
