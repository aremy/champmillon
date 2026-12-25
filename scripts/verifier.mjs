/**
 * Checks the built site in dist/:
 * - every internal link and #anchor leads somewhere (renaming a "##" title breaks its links);
 * - once MAQUETTE is false, no placeholder or fictional text is left in src/content/.
 * Build first. Uses BASE_PATH like astro.config.ts.
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { MAQUETTE } from "../src/config.ts";

const DIST = "dist";
const base = (process.env.BASE_PATH ?? "/").replace(/\/*$/, "/");
const erreurs = new Set();
const pages = readdirSync(DIST, { recursive: true }).filter(f => f.endsWith(".html"));
const lire = f => readFileSync(f, "utf8").replace(/&(amp|#38);/g, "&");
const ids = new Map();
const idsDe = f => ids.get(f) ?? ids.set(f, new Set([...lire(f).matchAll(/\sid="([^"]*)"/g)].map(m => m[1]))).get(f);

if (pages.length === 0) erreurs.add("dist/ ne contient aucune page");

let liens = 0;
for (const page of pages) {
  const fichier = join(DIST, page);
  for (const [, url] of lire(fichier).matchAll(/\s(?:href|src)="([^"]*)"/g)) {
    if (!/^(#|\/(?!\/))/.test(url)) continue;
    liens++;
    const [chemin, ancre] = url.split("#").map(decodeURIComponent);
    let cible = fichier;
    if (chemin) {
      if (!chemin.startsWith(base)) {
        erreurs.add(`${page} : ${url} (hors de ${base})`);
        continue;
      }
      cible = join(DIST, chemin.slice(base.length).split("?")[0]);
      if (existsSync(cible) && statSync(cible).isDirectory()) cible = join(cible, "index.html");
    }
    if (!existsSync(cible)) erreurs.add(`${page} : ${url} (page ou fichier introuvable)`);
    else if (ancre && !idsDe(cible).has(ancre)) erreurs.add(`${page} : ${url} (section introuvable)`);
  }
}

if (!MAQUETTE) {
  const PROVISOIRE = /à (compléter|confirmer|vérifier|remplacer|ajouter)|ficti(f|ve)|démonstration|maquette|\bexemple (d'actualité|:)/i;
  for (const f of readdirSync("src/content", { recursive: true }).filter(f => /\.(md|ya?ml)$/.test(f))) {
    readFileSync(join("src/content", f), "utf8")
      .split("\n")
      .forEach((ligne, i) => PROVISOIRE.test(ligne) && erreurs.add(`src/content/${f}:${i + 1} : contenu provisoire - ${ligne.trim()}`));
  }
}

if (erreurs.size) {
  console.error(`${erreurs.size} problème(s) :\n- ${[...erreurs].join("\n- ")}`);
  process.exit(1);
}
console.log(`${pages.length} pages, ${liens} liens internes : tout est bon (${MAQUETTE ? "maquette" : "production"}).`);
