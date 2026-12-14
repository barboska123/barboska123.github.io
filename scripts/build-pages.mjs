import { cp, mkdir, readFile, writeFile } from 'node:fs/promises'
import { transform } from 'esbuild'
import { pages } from '../src/content.js'
import { render } from '../src/layout.js'

const read = (file) => readFile(file, 'utf8')
const panda = await read('src/styled-system/styles.css')
const app = await transform(await read('src/app.js'), {
  minify: true,
  target: 'es2020',
  format: 'iife',
})

await mkdir('dist', { recursive: true })
async function publish(name, content) {
  await writeFile(name, content)
  await writeFile('dist/' + name, content)
}

await publish('styles.css', panda)
await publish('app.js', app.code)
for (const [index, page] of pages.entries()) {
  await publish(page.file, render(page, index).replace(/[ \t]+$/gm, ''))
}
await cp('assets', 'dist/assets', { recursive: true })
console.log(`Собрано страниц: ${pages.length}. Файлы в корне и dist обновлены.`)
