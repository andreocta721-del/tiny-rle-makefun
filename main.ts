import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
const p = '/input/' + readdirSync('/input')[0]
writeFileSync(p.replace(/in/g, 'out'), readFileSync(p, 'utf8').replace(/.*\n/, '').replace(/(.)\1*/g, m => m.length + m[0]))
