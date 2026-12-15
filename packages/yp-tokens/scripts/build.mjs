import { cpSync, mkdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = resolve(root, 'dist')
mkdirSync(dist, { recursive: true })
cpSync(resolve(root, 'src/tokens.css'), resolve(dist, 'tokens.css'))
console.log('yp-tokens: built dist/tokens.css')
