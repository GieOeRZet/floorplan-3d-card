// reguły strażnika bez uruchamiania czegokolwiek: łatwo je sprawdzić testem

/** Wzorce danych, które nie mogą trafić do publicznego repo. Własne słowa dokłada plik spoza repo. */
export const PRIVATE = [
  [/\b[\w.+-]+@(?!anthropic\.com|users\.noreply)[\w-]+\.(?:com|pl|net|org|eu)\b/i, 'adres e-mail'],
  [/\b(?:192\.168|10\.\d{1,3})\.\d{1,3}\.\d{1,3}\b/, 'adres w sieci domowej'],
  [/data:image\/(?:webp|png|jpeg);base64,[A-Za-z0-9+/]{40}/, 'wklejony obraz'],
  [/\b(?:latitude|longitude)\s*[:=]\s*-?\d{1,3}\.\d{3,}/i, 'współrzędne'],
  [/\beyJ[\w-]{20,}\.[\w-]{20,}/, 'token'],
];

/** Co prywatnego jest w tekście; nie zwraca samej treści, żeby nie przepisywać jej do raportu. */
export function leaks(text, words = []) {
  const found = PRIVATE.filter(([re]) => re.test(text)).map(([, name]) => name);
  if (words.some(w => new RegExp(`(?<![\\p{L}\\d])${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\p{L}\\d])`, 'iu').test(text))) found.push('słowo z prywatnej listy');
  return found;
}

/** Pliki, o których dokumentacja milczy. */
export const undocumented = (files, docs) => files.filter(f => !docs.includes(f));

/** Porównanie obchodu ze wzorcem: rysowania i trójkąty mogą urosnąć najwyżej o `slack`. */
export function compare(now, was, slack = 0.08) {
  const worse = [], better = [];
  for (const id of new Set([...Object.keys(was), ...Object.keys(now)])) {
    if (!was[id]) { worse.push(`${id}: nowy widok, nie ma go we wzorcu`); continue; }
    if (!now[id]) { worse.push(`${id}: widok zniknął`); continue; }
    ['rysowania', 'trójkąty'].forEach((name, i) => {
      const a = was[id][i], b = now[id][i];
      if (b > a * (1 + slack) + (i ? 0 : 5)) worse.push(`${id}: ${name} ${a} -> ${b}`);
      else if (b < a * (1 - slack)) better.push(`${id}: ${name} ${a} -> ${b}`);
    });
  }
  return { worse, better };
}
