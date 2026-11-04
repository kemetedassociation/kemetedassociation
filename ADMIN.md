# Espace admin

Adresse : https://kemeted-association.org/admin (connexion par e-mail et mot de passe).

## Ce qu'on peut faire

- **Articles** du blog, **événements** de l'agenda, **publications** de la page Réalisations :
  créer, modifier, masquer, rétablir la version d'origine, supprimer.
- **Textes et médias** : sur n'importe quelle page du site, bouton « Modifier la page »
  dans la barre noire, puis clic sur un texte, une photo ou une vidéo pour le remplacer.
  Le remplacement vaut partout où ce texte ou ce média apparaît.
- Les photos sont réduites et converties en WebP à l'envoi ; vidéos : 50 Mo au maximum.

Les changements sont visibles aussitôt, sans redéployer le site.

## Fonctionnement

- Projet Supabase `kemeted-site` (réf. `lmtfzklophhuubxxadcw`, Paris), schéma dans
  `supabase/schema.sql` : table `contenu`, table `admins`, stockage public `medias`.
  Lecture publique, écriture réservée aux comptes présents dans `admins`.
  Inscriptions fermées : un nouvel admin se crée depuis le tableau de bord Supabase
  (Authentication > Add user), puis s'ajoute dans la table `admins`.
- Le contenu écrit dans le code (`src/eco/blog.ts`, `evenements.ts`, `realisations.ts`)
  reste la base ; `src/admin/donnees.ts` y fusionne les lignes de la base avant le
  premier rendu. Si Supabase ne répond pas, le site s'affiche avec le contenu du code.
- Les remplacements de textes et de médias sont appliqués par `src/admin/interface-dom.ts`.
  Un texte modifié ensuite dans le code n'est plus remplacé (le remplacement vise
  le texte d'origine exact) : il suffit de le refaire en mode édition.
- Offre gratuite : Supabase met en pause un projet resté 7 jours sans activité ; les
  visites du site devraient suffire à le garder actif. Sinon, le relancer depuis
  le tableau de bord Supabase.
