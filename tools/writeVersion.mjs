// Scrive version.json per l'aggiornamento automatico dell'app Android.
// Uso: node tools/writeVersion.mjs <cartella> <numero_build> "<messaggio commit>"
import { readFileSync, writeFileSync } from 'node:fs';

const [dir, run, message = ''] = process.argv.slice(2);
const shell = Number(readFileSync(new URL('../android/shell-version.txt', import.meta.url), 'utf8').trim());
// Le "novità" mostrate nel banner sono la prima riga del messaggio del commit.
const notes = message.split('\n')[0].trim().slice(0, 140);
const data = { web: Number(run), shell, notes };
writeFileSync(`${dir}/version.json`, JSON.stringify(data));
console.log('version.json', data);
