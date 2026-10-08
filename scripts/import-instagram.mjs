#!/usr/bin/env node
/**
 * Importe les publications et Reels de @kemetedassociation depuis l'export officiel Instagram.
 *
 * 1. Sur Instagram : Paramètres > Espace Comptes > Vos informations et autorisations
 *    > Exporter vos informations > Publications et Reels, format JSON, qualité élevée.
 * 2. Décompressez l'archive reçue par email.
 * 3. node scripts/import-instagram.mjs "<dossier de l'export>" --ffmpeg <chemin vers ffmpeg>
 *
 * Seuls your_instagram_activity/media/posts_1.json et reels.json sont lus : ni les
 * stories, ni les archives, ni le reste de l'export (messages, contacts...).
 * Les vidéos sont réencodées pour le web et les images converties en WebP, sans
 * métadonnées (les Reels contiennent des coordonnées GPS).
 * Résultat : public/eco/instagram/ et src/eco/instagram.json (affiché en premier
 * sur la page Réalisations).
 */
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const args = process.argv.slice(2);
const dossier = args[0];
const ffIdx = args.indexOf("--ffmpeg");
const ffmpeg = ffIdx >= 0 ? args[ffIdx + 1] : "ffmpeg";
if (!dossier || !fs.existsSync(dossier)) {
  console.error('Usage : node scripts/import-instagram.mjs "<dossier export>" --ffmpeg <chemin>');
  process.exit(1);
}

const racine = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const sortieMedias = path.join(racine, "public/eco/instagram");
const sortieJson = path.join(racine, "src/eco/instagram.json");
fs.mkdirSync(sortieMedias, { recursive: true });

// L'export encode l'UTF-8 octet par octet ("Ã©" au lieu de "é") : on le répare.
const repare = (s = "") => Buffer.from(s, "latin1").toString("utf8");
// Pas de tirets longs dans les textes du site.
const sansTirets = (s) => s.replace(/\s*[—–]\s*/g, " : ");

const lire = (f) => {
  const p = path.join(dossier, "your_instagram_activity/media", f);
  return fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, "utf8")) : [];
};
const posts = lire("posts_1.json");
const reelsBrut = lire("reels.json");
const reels = Array.isArray(reelsBrut) ? reelsBrut : reelsBrut.ig_reels_media ?? [];

const ff = (...a) => execFileSync(ffmpeg, ["-loglevel", "error", "-y", ...a]);

function image(uri) {
  const nom = path.basename(uri).replace(/\.\w+$/, ".webp");
  const dest = path.join(sortieMedias, nom);
  if (!fs.existsSync(dest))
    ff("-i", path.join(dossier, uri), "-map_metadata", "-1", "-vf", "scale='min(1080,iw)':-2", "-quality", "80", dest);
  return `/eco/instagram/${nom}`;
}

function video(uri) {
  const base = path.basename(uri).replace(/\.\w+$/, "");
  const mp4 = path.join(sortieMedias, base + ".mp4");
  const jpg = path.join(sortieMedias, base + ".jpg");
  if (!fs.existsSync(mp4))
    ff(
      "-i", path.join(dossier, uri),
      "-map_metadata", "-1",
      "-vf", "scale=-2:'min(960,ih)'",
      "-c:v", "libx264", "-preset", "slow", "-crf", "28", "-pix_fmt", "yuv420p",
      "-c:a", "aac", "-b:a", "96k", "-movflags", "+faststart",
      mp4,
    );
  if (!fs.existsSync(jpg)) ff("-ss", "1", "-i", mp4, "-frames:v", "1", "-vf", "scale=-2:900", "-q:v", "4", jpg);
  return { video: `/eco/instagram/${base}.mp4`, image: `/eco/instagram/${base}.jpg` };
}

function titreDepuis(legende) {
  const ligne = legende.split("\n").map((l) => l.trim()).find((l) => l && !l.startsWith("#")) ?? "";
  const propre = ligne.replace(/#\S+/g, "").replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, "").trim();
  if (!propre) return "Kemeted sur Instagram";
  const coupe = propre.split(/(?<=[.!?…])\s/)[0];
  return coupe.length > 58 ? coupe.slice(0, 55).replace(/\s+\S*$/, "") + "…" : coupe;
}

const vus = new Set();
const sortie = [];
for (const [type, liste] of [["post", posts], ["reel", reels]]) {
  for (const g of liste) {
    const medias = (g.media ?? []).filter((m) => m.uri && fs.existsSync(path.join(dossier, m.uri)));
    if (!medias.length) continue;
    const legende = sansTirets(repare(g.title || medias[0].title || "")).trim();
    const ts = g.creation_timestamp || medias[0].creation_timestamp;
    const cle = `${new Date(ts * 1000).toISOString().slice(0, 10)}|${legende.slice(0, 80)}`;
    if (vus.has(cle)) continue;
    vus.add(cle);
    const premier = medias[0];
    const estVideo = /\.(mp4|mov)$/i.test(premier.uri);
    const visuel = estVideo ? video(premier.uri) : { image: image(premier.uri) };
    const galerie =
      medias.length > 1 ? medias.map((m) => (/\.(mp4|mov)$/i.test(m.uri) ? video(m.uri).image : image(m.uri))) : undefined;
    sortie.push({
      titre: titreDepuis(legende),
      legende: legende.replace(/\n{2,}/g, "\n").replace(/(^|\s)#\S+/g, "").trim() || "Un moment Kemeted.",
      ...visuel,
      ...(galerie ? { galerie } : {}),
      date: new Date(ts * 1000).toISOString().slice(0, 10),
      lien: "https://www.instagram.com/kemetedassociation/",
      source: "instagram",
      type,
    });
    process.stdout.write(".");
  }
}

sortie.sort((a, b) => b.date.localeCompare(a.date));
fs.writeFileSync(sortieJson, JSON.stringify(sortie, null, 2) + "\n");
console.log(`\n${sortie.length} publications importées dans src/eco/instagram.json`);
