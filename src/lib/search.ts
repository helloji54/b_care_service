// Forgiving part search: any word order, spelling mistakes and common other names.
type Item = { title: string; brand: string; model: string; fits: string; sku: string; category: string; quality: string };

const SAME = [
  ["iphone", "apple", "ifone", "aiphone"],
  ["xiaomi", "redmi", "poco"],
  ["pixel", "google"],
  ["motorola", "moto"],
  ["display", "screen", "lcd", "oled", "folder", "combo"],
  ["battery", "batery", "betri"],
  ["charging", "charger"],
  ["speaker", "ringer"],
  ["mic", "microphone"],
  ["back", "rear"],
];
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

// Words people type that do not describe a part
const FILLER = new Set(["ka", "ke", "ki", "for", "of", "wala", "wali", "mobile", "phone", "price", "chahiye"]);
const NAMES = ["iphone", "oneplus", "samsung", "oppo", "vivo", "realme", "redmi", "xiaomi", "motorola", "ipad"];

// "i phone" -> "iphone", "one plus" -> "oneplus": joins words that were split by a space
function toTokens(query: string, known: Set<string>): string[] {
  const raw = norm(query).split(" ").filter(Boolean);
  const out: string[] = [];
  for (let i = 0; i < raw.length; i++) {
    const both = raw[i] + (raw[i + 1] ?? "");
    if (raw[i + 1] && known.has(both)) { out.push(both); i++; }
    else out.push(raw[i]);
  }
  const useful = out.filter((t) => !FILLER.has(t));
  return useful.length ? useful : out;
}

// Number of typing mistakes (wrong, missing, extra or swapped letters)
function distance(a: string, b: string): number {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array<number>(b.length).fill(0)]);
  for (let j = 0; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  return d[a.length][b.length];
}

function has(word: string, words: string[], joined: string): boolean {
  if (joined.includes(word)) return true;
  if (/\d/.test(word) || word.length < 3) return false; // model numbers must be exact
  const allowed = word.length >= 7 ? 2 : 1;
  return words.some((w) => distance(word, w) <= allowed || (word.length >= 5 && distance(word, w.slice(0, word.length)) <= 1));
}

// Best matches first. If nothing has every word, returns parts with some of the words (related = true).
export function searchParts<T extends Item>(parts: T[], query: string): { rows: T[]; related: boolean } {
  const known = new Set(NAMES);
  parts.forEach((p) => norm(p.title + " " + p.brand + " " + p.model).split(" ").forEach((w) => known.add(w)));
  const tokens = toTokens(query, known);
  if (!tokens.length) return { rows: parts, related: false };
  const scored = parts.map((p) => {
    const text = norm([p.title, p.brand, p.model, p.fits, p.sku, p.category, p.quality].join(" "));
    const words = text.split(" ");
    const joined = text + " " + text.replace(/ /g, "");
    let score = 0;
    let matched = 0;
    for (const t of tokens) {
      if (joined.includes(t)) { score += 3; matched++; continue; }
      const group = SAME.find((g) => g.some((x) => x === t || (t.length >= 4 && distance(t, x) <= 1)));
      if (has(t, words, joined) || group?.some((x) => words.some((w) => w.startsWith(x)))) { score += 2; matched++; }
    }
    return { p, score, matched };
  });
  let hits = scored.filter((s) => s.matched === tokens.length);
  const related = !hits.length;
  if (related) hits = scored.filter((s) => s.matched > 0);
  return { rows: hits.sort((a, b) => b.score - a.score).map((s) => s.p), related };
}
