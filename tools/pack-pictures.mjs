// Szyfruje plik JSON z prywatnymi obrazami, żeby mógł leżeć w publicznym repozytorium.
// użycie: PICTURES_KEY=<64 znaki hex> node tools/pack-pictures.mjs obrazy.json dist/obrazy.bin
// Klucz (np. openssl rand -hex 32) trafia tylko do konfiguracji karty: pictures_key.
import { randomBytes } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { sealPictures } from '../src/pictures.js';

const [, , from, to] = process.argv;
writeFileSync(to, sealPictures(readFileSync(from), process.env.PICTURES_KEY || '', randomBytes(24)));
