#!/usr/bin/env node
/**
 * Importe les publications de @kemetedassociation depuis l'export officiel Instagram.
 *
 * 1. Sur Instagram : Paramètres > Espace Comptes > Vos informations et autorisations
 *    > Exporter vos informations > Publications et Reels, format JSON, qualité élevée.
 * 2. Décompressez l'archive reçue par email.
 * 3. node scripts/import-instagram.mjs "<dossier de l'export>" [--ffmpeg <chemin>]
 *
 * Résultat : les médias sont copiés dans public/eco/instagram/ et la liste est
 * écrite dans src/eco/instagram.json, que la page Réalisations affiche en premier.
 * Avec --ffmpeg, une image d'aperçu est extraite de chaque vidéo.
 */
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const args = process.argv.slice(2);
const dossier = args[0];
const ffIdx = args.indexOf("--ffmpeg");
const ffmpeg = ffIdx >= 0 ? args[ffIdx + 1] : null;
if (!dossier || !fs.existsSync(dossier)) {
  console.error('Usage : node scripts/import-instagram.mjs "<dossier export>" [--ffmpeg <chemin>]');
  process.exit(1);
}

const racine = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const sortieMedias = path.join(racine, "public/eco/instagram");
const sortieJson = path.join(racine, "src/eco/instagram.json");
fs.mkdirSync(sortieMedias, { recursive: true });

// L'export encode l'UTF-8 octet par octet ("Ã©" au lieu de "é") : on le répare.
const repare = (s = "") => {
  try {
    return Buffer.from(s, "latin1").toString("utf8");
  } catch {
    return s;
  }
};

const fichiersJson = [];
(function parcourir(d) {
  for (const f of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, f.name);
    if (f.isDirectory()) parcourir(p);
    else if (/^(posts_\d+|reels|igtv_videos)\.json$/.test(f.name)) fichiersJson.push(p);
  }
})(dossier);

const publications = [];
const ajouter = (groupe) => {
  const medias = (groupe.media ?? [groupe]).filter((m) => m && m.uri);
  if (!medias.length) return;
  const titre = repare(groupe.title || medias[0].title || "");
  const date = new Date((groupe.creation_timestamp || medias[0].creation_timestamp || 0) * 1000);
  publications.push({ titre, date, medias });
};
for (const f of fichiersJson) {
  const data = JSON.parse(fs.readFileSync(f, "utf8"));
  const liste = Array.isArray(data) ? data : data.ig_reels_media || data.ig_igtv_media || Object.values(data).flat();
  for (const g of liste) ajouter(g);
}

const vues = new Set();
const sortie = [];
for (const pub of publications.sort((a, b) => b.date - a.date)) {
  const m = pub.medias.find((x) => /\.(mp4|mov)$/i.test(x.uri)) || pub.medias[0];
  const src = path.join(dossier, m.uri);
  if (!fs.existsSync(src) || vues.has(m.uri)) continue;
  vues.add(m.uri);
  const nom = path.basename(m.uri);
  fs.copyFileSync(src, path.join(sortieMedias, nom));
  const estVideo = /\.(mp4|mov)$/i.test(nom);
  let image = `/eco/instagram/${nom}`;
  if (estVideo) {
    const apercu = nom.replace(/\.\w+$/, ".jpg");
    if (ffmpeg) {
      execFileSync(ffmpeg, ["-loglevel", "error", "-y", "-ss", "1", "-i", src, "-frames:v", "1", "-vf", "scale=-2:900", "-q:v", "4", path.join(sortieMedias, apercu)]);
      image = `/eco/instagram/${apercu}`;
    } else {
      const img = pub.medias.find((x) => /\.(jpe?g|png|webp|heic)$/i.test(x.uri));
      image = img ? `/eco/instagram/${path.basename(img.uri)}` : "";
      if (img) fs.copyFileSync(path.join(dossier, img.uri), path.join(sortieMedias, path.basename(img.uri)));
    }
  }
  const premiereLigne = pub.titre.split("\n").find((l) => l.trim()) ?? "";
  sortie.push({
    titre: premiereLigne.replace(/#\S+/g, "").trim().slice(0, 60) || "Publication Instagram",
    legende: pub.titre.replace(/\s+/g, " ").trim().slice(0, 220),
    image,
    ...(estVideo ? { video: `/eco/instagram/${nom}` } : {}),
    date: pub.date.toISOString().slice(0, 10),
    lien: "https://www.instagram.com/kemetedassociation/",
    source: "instagram",
  });
}

fs.writeFileSync(sortieJson, JSON.stringify(sortie, null, 2) + "\n");
console.log(`${sortie.length} publications importées dans src/eco/instagram.json`);
