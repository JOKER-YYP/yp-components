import { cpSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const require = createRequire(import.meta.url)
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = resolve(root, 'dist')
const src = resolve(root, 'src')
mkdirSync(dist, { recursive: true })

const tokensPkg = dirname(require.resolve('yp-tokens/package.json'))
const tokensCss = readFileSync(resolve(tokensPkg, 'dist/tokens.css'), 'utf8')
const indexSrc = readFileSync(resolve(src, 'index.css'), 'utf8')

const componentCssFiles = readdirSync(src)
  .filter((f) => f.endsWith('.css') && f !== 'index.css')
  .sort()

const componentCss = componentCssFiles
  .map((f) => readFileSync(resolve(src, f), 'utf8'))
  .join('\n')

const indexCss = indexSrc.replace(
  /@import\s+['"]yp-tokens\/tokens\.css['"];?\s*/,
  `${tokensCss}\n\n`,
)

writeFileSync(resolve(dist, 'index.css'), `${indexCss}\n${componentCss}\n`)
for (const f of componentCssFiles) {
  writeFileSync(
    resolve(dist, f),
    `${tokensCss}\n\n${readFileSync(resolve(src, f), 'utf8')}\n`,
  )
}
cpSync(resolve(tokensPkg, 'dist/tokens.css'), resolve(dist, 'tokens.css'))
console.log(`yp-theme: built dist/index.css + ${componentCssFiles.join(', ')}`)
