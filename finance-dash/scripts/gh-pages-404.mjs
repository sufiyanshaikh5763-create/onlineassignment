import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const dist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist')
fs.copyFileSync(path.join(dist, 'index.html'), path.join(dist, '404.html'))
