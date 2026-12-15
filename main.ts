import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
const file = '/input/' + readdirSync('/input')[0];
writeFileSync(file.replace(/in/g, 'out'), readFileSync(file, 'utf8').replace(/.*\n/, '').replace(/(.)\1*/g, line => line.length + line[0]));
