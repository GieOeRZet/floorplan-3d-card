// strażnik: jedno polecenie sprawdza cały projekt; opis w docs/rozwoj.md
//   npm run straznik              wszystko (ok. minuty)
//   npm run straznik -- szybko    bez przeglądarki (kilka sekund)
//   npm run straznik -- wzorzec   wszystko, a wynik obchodu staje się nowym wzorcem
import { spawn, execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { compare, leaks, undocumented } from './zasady.mjs';

const root = resolve(import.meta.dirname, '../..'), mode = process.argv[2] ?? '', BASE = join(root, 'tools/straznik/wzorzec.json');
const read = f => readFileSync(join(root, f), 'utf8'), LIMIT = 1.25 * 1024 * 1024;
const run = (cmd, args, { cwd = root, ms = 60000, env = {} } = {}) => new Promise(done => {
  const p = spawn(cmd, args, { cwd, env: { ...process.env, ...env }, detached: true }); let out = '';
  const timer = setTimeout(() => { out += '\nprzekroczony czas'; try { process.kill(-p.pid, 'SIGKILL'); } catch {} }, ms);
  p.stdout.on('data', d => out += d); p.stderr.on('data', d => out += d);
  p.on('error', e => { clearTimeout(timer); done({ code: 1, out: e.message }); });
  p.on('close', code => { clearTimeout(timer); done({ code, out }); });
});
const has = cmd => { try { execFileSync('sh', ['-c', `command -v ${cmd}`]); return true; } catch { return false; } };

const checks = {
  async testy() {
    const { code, out } = await run('npm', ['test', '--silent']), n = k => out.match(new RegExp(`^. ${k} (\\d+)`, 'm'))?.[1] ?? '?';
    return { bad: code ? [`nie przeszło: ${n('fail')} z ${n('tests')}`] : [], note: `${n('pass')} z ${n('tests')}` };
  },
  // budowanie w kopii: dist w repo ma dokładnie odpowiadać źródłom, bez prywatnych zmiennych
  async dist() {
    const dir = mkdtempSync(join(tmpdir(), 'straznik-'));
    try {
      for (const f of ['src', 'dist', 'build.mjs', 'package.json']) cpSync(join(root, f), join(dir, f), { recursive: true });
      symlinkSync(join(root, 'node_modules'), join(dir, 'node_modules'));
      const env = Object.fromEntries(Object.keys(process.env).filter(k => k.startsWith('FLOORPLAN_')).map(k => [k, '']));
      const { code, out } = await run('node', ['build.mjs'], { cwd: dir, env });
      if (code) return { bad: ['budowanie nie działa: ' + out.slice(-300)] };
      const files = readdirSync(join(root, 'dist')), stale = files.filter(f => !readFileSync(join(dir, 'dist', f)).equals(readFileSync(join(root, 'dist', f))));
      const size = readFileSync(join(root, 'dist/floorplan-3d-card.js')).length, bad = stale.map(f => `${f}: nie odpowiada źródłom, zbuduj jeszcze raz`);
      if (size > LIMIT) bad.push(`karta waży ${(size / 1048576).toFixed(2)} MB, granica 1,25 MB`);
      return { bad, note: `karta ${(size / 1048576).toFixed(2)} MB` };
    } finally { rmSync(dir, { recursive: true, force: true }); }
  },
  async prywatnosc() {
    const files = execFileSync('git', ['ls-files', '-co', '--exclude-standard'], { cwd: root, encoding: 'utf8' }).trim().split('\n').filter(f => existsSync(join(root, f)) && !/\.(webp|png|bin)$|package-lock/.test(f));
    const list = process.env.STRAZNIK_SLOWA ?? join(root, 'pub/prywatne.txt'), own = existsSync(list), words = own ? readFileSync(list, 'utf8').split('\n').map(s => s.trim()).filter(Boolean) : [];
    const bad = files.flatMap(f => leaks(read(f), words).map(w => `${f}: ${w}`));
    return { bad, warn: own ? [] : ['brak prywatnej listy słów (pub/prywatne.txt): imiona i nazwy encji niesprawdzone'], note: `${files.length} plików` };
  },
  async dokumentacja() {
    const docs = readdirSync(join(root, 'docs')).map(f => read('docs/' + f)).join('\n') + read('CLAUDE.md') + read('README.md');
    const src = readdirSync(join(root, 'src')), tests = readdirSync(join(root, 'test')).filter(f => f.endsWith('.test.js')).map(f => f.replace('.test.js', '')), rozwoj = read('docs/rozwoj.md');
    const bad = [...undocumented(src, docs).map(f => `src/${f}: nieopisany`), ...tests.filter(t => !rozwoj.includes('`' + t + '`')).map(t => `test ${t}: nieopisany w docs/rozwoj.md`)];
    const gone = [...new Set([...docs.matchAll(/`src\/([\w-]+\.js)`/g)].map(m => m[1]))].filter(f => !src.includes(f)); bad.push(...gone.map(f => `src/${f}: jest w opisie, nie ma pliku`));
    return { bad, note: `${src.length} plików, ${tests.length} testów` };
  },
  async wersja() {
    const a = JSON.parse(read('package.json')).version, l = JSON.parse(read('package-lock.json'));
    return { bad: [l.version, l.packages[''].version].some(v => v !== a) ? [`package.json ${a}, package-lock.json ${l.version} / ${l.packages[''].version}`] : [], note: a };
  },
  async obchod() {
    const shell = has('xvfb-run') ? ['xvfb-run', ['-a', 'node']] : ['node', []];
    const all = [];      // najwyżej dwie przeglądarki naraz
    for (const pair of [['zwykly', 'rysunek'], ['bryly', 'material']]) all.push(...await Promise.all(pair.map(async style => {
      const { out } = await run(shell[0], [...shell[1], 'tools/straznik/obchod.cjs', style], { ms: 180000, env: { LIBGL_ALWAYS_SOFTWARE: '1' } });
      const line = out.split('\n').find(l => l.startsWith('{"style"')); return line ? JSON.parse(line) : { style, errors: ['brak wyniku: ' + out.slice(-300)], views: {}, touch: {} };
    })));
    const bad = [], warn = [], base = existsSync(BASE) ? JSON.parse(readFileSync(BASE, 'utf8')) : {};
    for (const { style, errors, views, touch } of all) {
      bad.push(...errors.map(e => `${style}: ${e}`));
      if (!errors.length) for (const [k, ok] of Object.entries(touch)) if (!ok) bad.push(`${style}: nie działa ${k}`);
      if (mode === 'wzorzec' || !Object.keys(views).length) continue;
      if (!base[style]) { warn.push(`${style}: nie ma wzorca, uruchom z „wzorzec”`); continue; }
      const { worse, better } = compare(views, base[style]);
      bad.push(...worse.map(t => `${style}: ${t}`)); warn.push(...better.map(t => `${style}: lżej, ${t} (odśwież wzorzec)`));
    }
    if (mode === 'wzorzec') bad.length ? warn.push('wzorzec bez zmian, bo obchód ma błędy') : writeFileSync(BASE, JSON.stringify(Object.fromEntries(all.map(a => [a.style, a.views])), null, 1).replace(/\[\s+(\d+),\s+(\d+)\s+\]/g, '[$1, $2]') + '\n');
    return { bad, warn, note: `${Object.keys(all[0].views).length} widoków w czterech stylach, zdjęcia w pub/obchod_*.png` };
  },
};

if (!['', 'szybko', 'wzorzec'].includes(mode)) { console.error('Nieznany tryb. Możliwe: szybko, wzorzec'); process.exit(2); }
const names = Object.keys(checks).filter(n => mode !== 'szybko' || n !== 'obchod');
const results = await Promise.all(names.map(async n => { try { return [n, await checks[n]()]; } catch (e) { return [n, { bad: ['sprawdzenie się wywróciło: ' + e.message] }]; } }));
let failed = false;
for (const [n, { bad = [], warn = [], note = '' }] of results) {
  failed ||= bad.length > 0;
  console.log(`${bad.length ? 'ŹLE ' : warn.length ? 'UWAGA' : 'OK  '} ${n}${note ? ` (${note})` : ''}`);
  for (const t of bad) console.log('     - ' + t); for (const t of warn) console.log('     ~ ' + t);
}
if (mode === 'szybko') console.log('Bez obchodu w przeglądarce: wygląd i dotyk niesprawdzone.');
process.exit(failed ? 1 : 0);
