/* Articles du blog Kemeted.
 * Source : « kemeted_10_articles_seo.pdf » et « kemeted_article11_prison.pdf »
 * (dossier Kemeted & association), convertis automatiquement puis relus.
 * Pour ajouter un article : ajoutez un objet à la liste, les blocs sont des
 * paragraphes (p), intertitres (h2, h3) ou listes (ul). */

export type BlocArticle = { t: "p" | "h2" | "h3"; text: string } | { t: "ul"; items: string[] };

export interface Article {
  slug: string;
  titre: string;
  resume: string;
  motCle: string;
  /** Pôle concerné : sert pour la couleur et le filtre. */
  pole: "association" | "saveur" | "nexus" | "femme" | "culture" | "museum" | "reinsertion";
  couverture: string | null;
  /** AAAA-MM-JJ */
  date: string;
  /** Minutes de lecture. */
  lecture: number;
  blocs: BlocArticle[];
}

export const ARTICLES: Article[] = [
  {
    "slug": "qu-est-ce-que-kemeted-association-le-pont-vivant",
    "titre": "Qu'est-ce que Kemeted Association ? Le pont vivant entre l'Afrique et Besançon",
    "resume": "Kemeted Association, créée en 2025 à Besançon, œuvre pour la solidarité, l'éducation et la valorisation des cultures africaines entre l'Afrique et l'Europe. Découvrez ses pôles et ses actions.",
    "motCle": "association solidarité Afrique Besançon",
    "pole": "association",
    "couverture": "/eco/realisations/reveler-relier-reparer.jpg",
    "date": "2026-04-15",
    "lecture": 2,
    "blocs": [
      {
        "t": "h2",
        "text": "Une association née d'une vision : réunir deux continents"
      },
      {
        "t": "p",
        "text": "À Besançon, au cœur de la Bourgogne-Franche-Comté, une association hors du commun a vu le jour en 2025 : Kemeted & Association. Son nom, inspiré de « Kemet », l'ancien nom de l'Égypte antique signifiant « la terre noire », est un hommage à la richesse civilisationnelle du continent africain. Mais Kemeted, c'est bien plus qu'un nom : c'est une promesse, celle d'un pont vivant entre l'Afrique et l'Europe, entre les savoirs ancestraux et les outils du monde moderne."
      },
      {
        "t": "p",
        "text": "Dans une ville comme Besançon, marquée par une histoire industrielle et universitaire forte, Kemeted vient combler un vide : celui d'un espace dédié à la valorisation des cultures africaines et diasporiques, à l'inclusion numérique, à l'entrepreneuriat féminin et à la créativité culturelle."
      },
      {
        "t": "h2",
        "text": "Les valeurs fondatrices de Kemeted"
      },
      {
        "t": "p",
        "text": "Kemeted repose sur trois piliers fondamentaux :"
      },
      {
        "t": "ul",
        "items": [
          "La solidarité : créer des liens concrets entre les communautés africaines de la diaspora et les habitants de Besançon, sans distinction d'origine.",
          "L'éducation : transmettre des savoirs, qu'il s'agisse des propriétés des superfoods africains, de la maîtrise des outils numériques ou des clés pour monter un projet entrepreneurial.",
          "La valorisation culturelle : mettre en lumière l'art, la musique, la gastronomie et l'histoire du continent africain à travers des formats innovants, notamment la technologie blockchain et les NFT."
        ]
      },
      {
        "t": "h2",
        "text": "Cinq pôles pour agir concrètement"
      },
      {
        "t": "p",
        "text": "Ce qui distingue Kemeted des autres associations bisontines, c'est la richesse et la complémentarité de ses pôles d'action. Chacun répond à un besoin identifié dans le territoire :"
      },
      {
        "t": "ul",
        "items": [
          "Kemeted Saveur : la découverte des superfoods africains et de leurs bienfaits.",
          "Kemeted Nexus : l'acculturation numérique et l'accompagnement des entrepreneurs via l'IA.",
          "Kemeted Femme : le soutien à l'entrepreneuriat féminin en milieu rural et urbain.",
          "Kemeted Culture : la valorisation de l'art africain par les technologies NFT et NFC.",
          "Kemeted Museum : un musée interactif qui raconte l'histoire des œuvres et de leurs artistes."
        ]
      },
      {
        "t": "h2",
        "text": "Kemeted à Besançon : une dynamique locale et internationale"
      },
      {
        "t": "p",
        "text": "Installée à Besançon, Kemeted agit d'abord localement en s'adressant aux habitants de la ville, aux entrepreneurs, aux artistes et aux personnes éloignées des structures d'accompagnement classiques. Mais ses ambitions dépassent les frontières de la Franche-Comté : l'association tisse des liens avec des partenaires en Afrique et dans la diaspora à travers l'Europe."
      },
      {
        "t": "p",
        "text": "En quelques mois d'existence, Kemeted a déjà organisé des événements ouverts au public, réunissant artistes, porteurs de projets et simples curieux autour d'une vision commune : construire ensemble un espace de solidarité, de créativité et d'innovation."
      },
      {
        "t": "h2",
        "text": "Comment soutenir ou rejoindre Kemeted ?"
      },
      {
        "t": "p",
        "text": "Vous habitez Besançon ou ses environs et souhaitez vous impliquer dans la dynamique Kemeted ? Plusieurs portes s'ouvrent à vous :"
      },
      {
        "t": "ul",
        "items": [
          "Faire un don sur la page Don du site pour soutenir les projets en cours.",
          "Participer aux événements organisés par les différents pôles (ateliers, conférences, expositions).",
          "Devenir bénévole ou partenaire de l'association.",
          "Suivre l'actualité de Kemeted sur les réseaux sociaux et le site kemeted-association.org."
        ]
      },
      {
        "t": "p",
        "text": "Kemeted n'est pas seulement une association : c'est un mouvement, une communauté, un écosystème en construction. Et à Besançon, cette aventure ne fait que commencer."
      }
    ]
  },
  {
    "slug": "kemeted-saveur-decouvrez-les-superfoods-africains-a-besancon",
    "titre": "Kemeted Saveur : découvrez les superfoods africains à Besançon",
    "resume": "Kemeted Saveur fait découvrir aux Bisontins les superfoods africains : bouye (pain de singe), ditakh, bissap, moringa… Des aliments aux propriétés nutritionnelles exceptionnelles, présentés par Kemeted Association à Besançon.",
    "motCle": "superfoods africains Besançon baobab moringa bissap",
    "pole": "saveur",
    "couverture": "/eco/saveur/bouye.webp",
    "date": "2026-04-15",
    "lecture": 3,
    "blocs": [
      {
        "t": "h2",
        "text": "L'Afrique, continent des superfoods méconnus"
      },
      {
        "t": "p",
        "text": "Spiruline, goji, açaï, matcha… Les superfoods ont envahi nos rayons bio. Pourtant, l'Afrique regorge de trésors nutritionnels tout aussi puissants, bien moins connus en Europe. C'est précisément la mission de Kemeted Saveur : faire découvrir aux habitants de Besançon ces aliments extraordinaires, porteurs d'histoire, de culture et de bienfaits scientifiquement reconnus."
      },
      {
        "t": "h2",
        "text": "Le bouye (pain de singe) : le superfood du baobab"
      },
      {
        "t": "p",
        "text": "Le bouye, ou fruit du baobab, est l'un des aliments les plus emblématiques d'Afrique de l'Ouest. Ce fruit, qui pousse sur le « Arbre de Vie », est consommé depuis des millénaires au Sénégal, au Mali ou au Burkina Faso. Sa poudre, obtenue par séchage naturel de la pulpe, possède des propriétés nutritionnelles remarquables :"
      },
      {
        "t": "ul",
        "items": [
          "Richesse exceptionnelle en vitamine C : le baobab contient jusqu'à 10 fois plus de vitamine C que l'orange.",
          "Source majeure de calcium : idéal pour les personnes intolérantes au lactose.",
          "Teneur élevée en fibres prébiotiques : favorise le transit intestinal et nourrit le microbiote.",
          "Index glycémique bas : intéressant pour les personnes diabétiques ou souhaitant réguler leur glycémie.",
          "Richesse en antioxydants : protection cellulaire contre le stress oxydatif."
        ]
      },
      {
        "t": "p",
        "text": "Le bouye peut être consommé en boisson, mélangé à de l'eau ou du lait végétal, incorporé dans des smoothies, des yaourts ou utilisé comme ingrédient en pâtisserie. Son goût légèrement acidulé et fruité plaît à la plupart des palais européens."
      },
      {
        "t": "h2",
        "text": "Le ditakh : l'anti-âge africain"
      },
      {
        "t": "p",
        "text": "Moins connu en France que le bouye, le ditakh (Detarium senegalense) est un fruit du Sénégal aux propriétés spectaculaires. Sa pulpe sucrée est utilisée depuis des siècles dans la médecine traditionnelle africaine. Sur le plan nutritionnel :"
      },
      {
        "t": "ul",
        "items": [
          "Concentré en vitamine C et en antioxydants naturels : il combat le vieillissement cellulaire.",
          "Riche en acide ascorbique : renforce le système immunitaire.",
          "Source de minéraux essentiels : potassium, magnésium, fer.",
          "Effets anti-inflammatoires reconnus par plusieurs études ethnobotaniques."
        ]
      },
      {
        "t": "p",
        "text": "En Afrique, le ditakh est souvent consommé en jus ou intégré dans des sauces. Kemeted Saveur propose de le faire découvrir sous différentes formes adaptées au palais bisontin."
      },
      {
        "t": "h2",
        "text": "Le bissap : la fleur d'hibiscus aux mille vertus"
      },
      {
        "t": "p",
        "text": "Le bissap est la fleur d'hibiscus (Hibiscus sabdariffa), pilier de la cuisine sénégalaise et ouest-africaine. Cette fleur pourpre intense est consommée principalement en infusion, froide ou chaude. Ses bienfaits sont nombreux et désormais reconnus par la recherche scientifique :"
      },
      {
        "t": "ul",
        "items": [
          "Effet hypotenseur : des études montrent que la consommation régulière de bissap contribue à faire baisser la tension artérielle.",
          "Riche en anthocyanes : ces pigments naturels ont des propriétés antioxydantes et anti-inflammatoires puissantes.",
          "Soutien du foie : le bissap favorise la détoxification hépatique.",
          "Richesse en vitamine C et en acides organiques.",
          "Effets diurétiques légers : favorise l'élimination rénale."
        ]
      },
      {
        "t": "p",
        "text": "Le bissap est aujourd'hui reconnu par de nombreux naturopathes et nutritionnistes comme l'une des tisanes les plus bénéfiques pour la santé cardiovasculaire. Kemeted Saveur le propose en version artisanale, préparé selon les recettes traditionnelles."
      },
      {
        "t": "h2",
        "text": "Le moringa : l'arbre de la vie en capsule"
      },
      {
        "t": "p",
        "text": "Surnommé « l'arbre miracle » ou « l'arbre de la vie », le moringa (Moringa oleifera) est probablement le végétal le plus nutritionnellement dense au monde. Ses feuilles, consommées fraîches ou en poudre, contiennent :"
      },
      {
        "t": "ul",
        "items": [
          "7 fois plus de vitamine C que l'orange.",
          "4 fois plus de calcium que le lait.",
          "3 fois plus de potassium que la banane.",
          "2 fois plus de protéines que le yaourt.",
          "De la vitamine A, du fer, du zinc et des acides aminés essentiels."
        ]
      },
      {
        "t": "p",
        "text": "Le moringa est utilisé en Afrique pour lutter contre la malnutrition, mais aussi comme complément alimentaire par les sportifs, les personnes âgées ou celles souffrant de fatigue chronique. Son profil nutritionnel en fait un aliment de choix dans une alimentation équilibrée."
      },
      {
        "t": "p",
        "text": "Kemeted Saveur propose des ateliers de dégustation et de sensibilisation pour faire découvrir le moringa sous différentes formes : poudre à intégrer dans des smoothies, des soupes ou des plats mijotés."
      },
      {
        "t": "h2",
        "text": "Kemeted Saveur à Besançon : bien plus qu'une épicerie"
      },
      {
        "t": "p",
        "text": "Le pôle Kemeted Saveur ne se contente pas de vendre des produits. C'est un espace de partage, de sensibilisation et d'échange. Au programme :"
      },
      {
        "t": "ul",
        "items": [
          "Ateliers de cuisine africaine avec des chefs et des membres de la diaspora.",
          "Conférences sur les propriétés nutritionnelles des superfoods africains.",
          "Dégustation d'infusions, jus et plats préparés à base de ces ingrédients.",
          "Rencontres avec des producteurs africains et des acteurs du commerce équitable."
        ]
      },
      {
        "t": "p",
        "text": "Kemeted Saveur s'adresse à tous : aux curieux qui veulent diversifier leur alimentation, aux professionnels de santé intéressés par les médecines traditionnelles africaines, et à tous ceux qui souhaitent soutenir une économie solidaire et équitable."
      }
    ]
  },
  {
    "slug": "le-moringa-et-ses-proprietes-nutritionnelles-tout-ce-que",
    "titre": "Le moringa et ses propriétés nutritionnelles : tout ce que vous devez savoir",
    "resume": "Le moringa est surnommé « l'arbre miracle ». Découvrez ses propriétés nutritionnelles extraordinaires, ses bienfaits pour la santé et comment le consommer, avec Kemeted Saveur à Besançon.",
    "motCle": "moringa propriétés nutritionnelles bienfaits santé",
    "pole": "saveur",
    "couverture": "/eco/saveur/fruits.webp",
    "date": "2026-04-15",
    "lecture": 3,
    "blocs": [
      {
        "t": "h2",
        "text": "Le moringa, une plante aux vertus millénaires"
      },
      {
        "t": "p",
        "text": "Originaire du sous-continent indien et largement répandu en Afrique subsaharienne, le moringa (Moringa oleifera) est cultivé et consommé depuis plus de 4 000 ans. Les Anciens Égyptiens l'utilisaient pour protéger leur peau dans le désert. Les guerriers de l'Empire Maurya en consommaient pour maintenir leur énergie au combat. Aujourd'hui, la science moderne confirme ce que les traditions savaient depuis longtemps : le moringa est l'un des végétaux les plus nutritionnellement denses de la planète."
      },
      {
        "t": "h2",
        "text": "Composition nutritionnelle exceptionnelle"
      },
      {
        "t": "p",
        "text": "Voici ce que contiennent 100g de poudre de feuilles de moringa séchées, comparé aux aliments de référence :"
      },
      {
        "t": "ul",
        "items": [
          "Vitamine C : 17,3 mg/100g de feuilles fraîches, soit 7 fois plus que l'orange à poids équivalent.",
          "Calcium : 185 mg/100g de feuilles fraîches, soit 4 fois plus que le lait entier.",
          "Potassium : 337 mg/100g de feuilles fraîches, soit 3 fois plus que la banane.",
          "Protéines : 27g/100g de poudre sèche, un taux comparable à certaines légumineuses.",
          "Fer : 28 mg/100g de poudre sèche, soit 25 fois plus que les épinards.",
          "Vitamine A (bêta-carotène) : 10 fois plus que la carotte.",
          "Zinc, magnésium, acide folique, vitamine E et B complexe."
        ]
      },
      {
        "t": "h2",
        "text": "Les bienfaits scientifiquement documentés du moringa"
      },
      {
        "t": "h3",
        "text": "1. Action anti-inflammatoire"
      },
      {
        "t": "p",
        "text": "Les feuilles de moringa contiennent des isothiocyanates, des flavonoïdes et des acides phénoliques. Ces composés bioactifs inhibent les marqueurs de l'inflammation (notamment NF-κB), un mécanisme impliqué dans les maladies chroniques comme l'arthrite, les maladies cardiovasculaires ou le diabète de type 2."
      },
      {
        "t": "h3",
        "text": "2. Régulation de la glycémie"
      },
      {
        "t": "p",
        "text": "Plusieurs études cliniques montrent que l'extrait de moringa réduit significativement le taux de glucose sanguin à jeun. Une étude publiée dans le Journal of Food Science and Technology a observé une réduction de 13,5% de la glycémie post-prandiale chez des sujets diabétiques ayant consommé 50g de feuilles de moringa avec leur repas."
      },
      {
        "t": "h3",
        "text": "3. Soutien du système immunitaire"
      },
      {
        "t": "p",
        "text": "La combinaison vitamine C, zinc, vitamine A et antioxydants en fait un allié de choix pour renforcer les défenses naturelles, particulièrement en période hivernale ou de convalescence."
      },
      {
        "t": "h3",
        "text": "4. Protection hépatique"
      },
      {
        "t": "p",
        "text": "Des études sur modèles animaux montrent que le moringa protège les cellules hépatiques contre les dommages induits par les médicaments ou les toxines environnementales, grâce à ses propriétés antioxydantes."
      },
      {
        "t": "h3",
        "text": "5. Soutien à l'allaitement"
      },
      {
        "t": "p",
        "text": "Le moringa est traditionnellement utilisé en Afrique et en Asie pour stimuler la lactation chez les femmes qui allaitent. Certaines études suggèrent une augmentation de la production de lait, probablement liée à la richesse en phytostérols de la plante."
      },
      {
        "t": "h2",
        "text": "Comment consommer le moringa ?"
      },
      {
        "t": "p",
        "text": "Le moringa se consomme sous plusieurs formes :"
      },
      {
        "t": "ul",
        "items": [
          "Poudre de feuilles séchées : à intégrer dans un smoothie, un jus d'orange, une soupe ou une sauce. 1 à 2 cuillères à café par jour suffisent.",
          "Feuilles fraîches : dans les pays producteurs, elles sont cuisinées comme des épinards.",
          "Gélules : pour ceux qui n'apprécient pas le goût (légèrement herbacé, proche de la spiruline).",
          "Huile de ben : extraite des graines, utilisée en cosmétique pour nourrir la peau et les cheveux."
        ]
      },
      {
        "t": "p",
        "text": "Attention : le moringa est déconseillé aux femmes enceintes (sauf les feuilles) en raison des propriétés abortives des racines et de l'écorce. En cas de traitement médicamenteux, consulter un professionnel de santé avant toute supplémentation régulière."
      },
      {
        "t": "h2",
        "text": "Le moringa chez Kemeted Saveur à Besançon"
      },
      {
        "t": "p",
        "text": "Kemeted Saveur propose des ateliers de découverte du moringa à Besançon. Vous y apprendrez à l'intégrer facilement dans votre alimentation quotidienne, à travers des recettes accessibles et savoureuses. Ces ateliers sont animés par des membres de la diaspora africaine qui partagent leurs savoirs culinaires et leurs pratiques ancestrales."
      },
      {
        "t": "p",
        "text": "Rejoindre un atelier Kemeted Saveur, c'est à la fois prendre soin de sa santé et soutenir une économie solidaire qui bénéficie directement aux producteurs africains."
      }
    ]
  },
  {
    "slug": "kemeted-nexus-l-acculturation-numerique-et-l-ia-au",
    "titre": "Kemeted Nexus : l'acculturation numérique et l'IA au service des entrepreneurs bisontins",
    "resume": "Kemeted Nexus accompagne les personnes éloignées du numérique et les entrepreneurs de Besançon grâce à l'intelligence artificielle : comptabilité, marketing digital, communication et automatisation.",
    "motCle": "formation numérique entrepreneurs Besançon intelligence artificielle",
    "pole": "nexus",
    "couverture": "/eco/nexus/poster.jpg",
    "date": "2026-04-15",
    "lecture": 3,
    "blocs": [
      {
        "t": "h2",
        "text": "Le fossé numérique, un enjeu majeur à Besançon"
      },
      {
        "t": "p",
        "text": "En France, 15% de la population adulte reste éloignée du numérique, selon les données de l'Agence Nationale de la Cohésion des Territoires. À Besançon, comme dans d'autres villes moyennes, ce fossé touche en priorité les personnes âgées, les personnes peu diplômées, et une partie des populations issues de l'immigration qui n'ont pas eu accès à une formation numérique structurée."
      },
      {
        "t": "p",
        "text": "Parallèlement, les entrepreneurs, qu'ils soient auto-entrepreneurs, gérants de TPE ou porteurs de projets associatifs, se retrouvent souvent seuls face à la complexité des outils numériques : site web, réseaux sociaux, comptabilité dématérialisée, devis automatisés… Sans accompagnement, ces obstacles peuvent décourager les initiatives les plus prometteuses."
      },
      {
        "t": "p",
        "text": "C'est pour répondre à ces deux réalités que Kemeted a créé Nexus."
      },
      {
        "t": "h2",
        "text": "Kemeted Nexus : qui sommes-nous ?"
      },
      {
        "t": "p",
        "text": "Kemeted Nexus est le pôle d'acculturation numérique de Kemeted Association. Sa mission : rendre le numérique accessible à tous les Bisontins, et transformer l'intelligence artificielle en outil concret au service des entrepreneurs, même ceux qui partent de zéro."
      },
      {
        "t": "p",
        "text": "Nexus s'adresse en priorité aux :"
      },
      {
        "t": "ul",
        "items": [
          "Personnes éloignées des structures d'accompagnement classiques (Pôle Emploi, CCI, ADIE).",
          "Entrepreneurs de la diaspora africaine ou d'autres communautés peu représentées dans les circuits économiques traditionnels.",
          "Femmes souhaitant créer leur activité mais freinées par le manque de compétences numériques.",
          "Auto-entrepreneurs et micro-entrepreneurs cherchant à professionnaliser leur communication et leur gestion."
        ]
      },
      {
        "t": "h2",
        "text": "L'IA comme outil de démocratisation économique"
      },
      {
        "t": "p",
        "text": "L'intelligence artificielle est souvent présentée comme une menace pour l'emploi. Kemeted Nexus propose une lecture radicalement différente : l'IA est le meilleur allié du petit entrepreneur qui n'a ni le budget ni le temps pour embaucher des spécialistes."
      },
      {
        "t": "h3",
        "text": "Comptabilité et gestion avec l'IA"
      },
      {
        "t": "p",
        "text": "Des outils comme ChatGPT, Claude ou les assistants intégrés dans des logiciels comme Pennylane ou Indy permettent aujourd'hui de :"
      },
      {
        "t": "ul",
        "items": [
          "Générer automatiquement des devis et des factures professionnelles.",
          "Catégoriser les dépenses et préparer la TVA.",
          "Analyser ses marges et ses flux de trésorerie sans être comptable.",
          "Préparer sa déclaration de revenus avec des assistants dédiés."
        ]
      },
      {
        "t": "p",
        "text": "Kemeted Nexus forme les entrepreneurs à l'utilisation de ces outils, avec des ateliers pratiques et des tutoriels adaptés au niveau de chaque participant."
      },
      {
        "t": "h3",
        "text": "Communication digitale et marketing avec l'IA"
      },
      {
        "t": "p",
        "text": "Créer du contenu pour les réseaux sociaux, rédiger des descriptions de produits, concevoir une newsletter, répondre aux avis clients… Ces tâches chronophages peuvent aujourd'hui être réalisées en quelques minutes avec les bons outils d'IA."
      },
      {
        "t": "p",
        "text": "Nexus enseigne comment utiliser :"
      },
      {
        "t": "ul",
        "items": [
          "Les générateurs de texte IA pour créer du contenu authentique et engageant.",
          "Les outils de création visuelle (Canva IA, Adobe Firefly) pour des visuels professionnels sans graphiste.",
          "Les outils de planification (Buffer, Later) pour automatiser sa présence sur les réseaux sociaux.",
          "Les chatbots pour gérer les demandes clients en dehors des heures d'ouverture."
        ]
      },
      {
        "t": "h3",
        "text": "Automatisation des processus métier"
      },
      {
        "t": "p",
        "text": "Grâce à des outils comme Make (ex-Integromat) ou Zapier, il est possible d'automatiser des tâches répétitives : envoi automatique de devis après un formulaire de contact, relance de factures impayées, mise à jour de bases de données… Kemeted Nexus démystifie ces technologies et les rend accessibles à tous."
      },
      {
        "t": "h2",
        "text": "Les formats d'accompagnement proposés par Kemeted Nexus"
      },
      {
        "t": "ul",
        "items": [
          "Ateliers collectifs hebdomadaires : 2h par semaine sur des thématiques pratiques.",
          "Coaching individuel : pour un accompagnement personnalisé adapté à votre projet.",
          "Ressources en ligne : tutoriels vidéo, guides PDF et templates accessibles librement.",
          "Événements mensuels : rencontres entre entrepreneurs pour partager les bonnes pratiques."
        ]
      },
      {
        "t": "h2",
        "text": "Rejoindre Kemeted Nexus à Besançon"
      },
      {
        "t": "p",
        "text": "Les ateliers Kemeted Nexus sont ouverts à tous, sans condition de niveau ou d'origine. Ils sont organisés dans des espaces accessibles à Besançon, à des horaires adaptés aux personnes actives. Des sessions spécifiques sont proposées pour les femmes entrepreneures, en lien avec le pôle Kemeted Femme."
      },
      {
        "t": "p",
        "text": "Si vous souhaitez développer votre activité grâce au numérique, ou simplement prendre confiance avec un ordinateur et internet, Kemeted Nexus est fait pour vous."
      }
    ]
  },
  {
    "slug": "kemeted-femme-l-entrepreneuriat-feminin-au-coeur-des-quartiers",
    "titre": "Kemeted Femme : l'entrepreneuriat féminin au cœur des quartiers bisontins",
    "resume": "Kemeted Femme accompagne les femmes de Besançon, en milieu rural et urbain, dans la création de leur propre activité. Formation, réseau, financement : Kemeted est à leurs côtés.",
    "motCle": "entrepreneuriat féminin Besançon accompagnement femmes création entreprise",
    "pole": "femme",
    "couverture": "/eco/realisations/qui-sommes-nous.jpg",
    "date": "2026-04-15",
    "lecture": 3,
    "blocs": [
      {
        "t": "h2",
        "text": "Pourquoi un pôle dédié aux femmes entrepreneures ?"
      },
      {
        "t": "p",
        "text": "En France, les femmes représentent moins de 40% des créateurs d'entreprise. Ce chiffre cache des réalités encore plus contrastées pour certaines catégories de femmes : celles issues de quartiers prioritaires, celles qui ont interrompu leur carrière pour élever leurs enfants, celles qui souhaitent valoriser un savoir-faire artisanal ou culinaire sans savoir comment structurer leur projet."
      },
      {
        "t": "p",
        "text": "À Besançon, ces femmes existent. Elles ont des idées, de la motivation et des compétences. Ce qui leur manque, c'est souvent un espace bienveillant pour oser, un réseau pour s'entourer, et des outils concrets pour passer de l'idée à l'action."
      },
      {
        "t": "p",
        "text": "Kemeted Femme est né pour combler ce vide."
      },
      {
        "t": "h2",
        "text": "La vision de Kemeted Femme"
      },
      {
        "t": "p",
        "text": "Kemeted Femme ne se contente pas d'organiser des ateliers de sensibilisation. C'est un programme structuré d'accompagnement à l'entrepreneuriat féminin, ancré dans les réalités locales bisontines mais connecté aux expériences de femmes entrepreneures du monde entier, notamment d'Afrique."
      },
      {
        "t": "p",
        "text": "La conviction qui porte ce pôle : chaque femme est une entrepreneuse en puissance. Il suffit de lui donner les bons outils, la bonne communauté et la confiance nécessaire pour se lancer."
      },
      {
        "t": "h2",
        "text": "Ce que propose Kemeted Femme concrètement"
      },
      {
        "t": "h3",
        "text": "1. Identifier et structurer son projet"
      },
      {
        "t": "p",
        "text": "Le premier frein à l'entrepreneuriat féminin est souvent l'absence de clarté sur le projet. Kemeted Femme propose des ateliers de clarification de projet (étude de marché simplifiée, identification de la clientèle cible, définition de l'offre) animés par des expertes de l'accompagnement."
      },
      {
        "t": "h3",
        "text": "2. Accéder au financement"
      },
      {
        "t": "p",
        "text": "Microcrédit, aides régionales, financement participatif, bourses associatives… Les options de financement sont nombreuses mais peu connues. Kemeted Femme guide chaque"
      },
      {
        "t": "p",
        "text": "participante vers les dispositifs adaptés à sa situation, notamment en partenariat avec des acteurs comme l'ADIE (Association pour le Droit à l'Initiative Économique) ou la BGE."
      },
      {
        "t": "h3",
        "text": "3. Se former au numérique et au marketing"
      },
      {
        "t": "p",
        "text": "En lien avec le pôle Kemeted Nexus, Kemeted Femme intègre une formation aux outils numériques essentiels pour une entrepreneuse d'aujourd'hui : création d'une page professionnelle sur les réseaux sociaux, gestion des commandes en ligne, communication par email et WhatsApp Business."
      },
      {
        "t": "h3",
        "text": "4. Construire son réseau"
      },
      {
        "t": "p",
        "text": "L'isolement est l'un des principaux obstacles à la réussite entrepreneuriale, particulièrement pour les femmes. Kemeted Femme organise régulièrement des rencontres, des afterworks et des événements de networking pour créer des liens entre participantes, mais aussi avec des entrepreneures confirmées."
      },
      {
        "t": "h3",
        "text": "5. S'inspirer des modèles africains"
      },
      {
        "t": "p",
        "text": "L'Afrique regorge de modèles d'entrepreneuriat féminin inspirants : les Nana Benz du Togo, les tontines comme mode de financement collectif, les coopératives de femmes au Maroc ou au Sénégal… Kemeted Femme s'inspire de ces expériences pour proposer des modèles adaptés au contexte bisontin."
      },
      {
        "t": "h2",
        "text": "Kemeted Femme en milieu rural : ne laisser personne de côté"
      },
      {
        "t": "p",
        "text": "L'action de Kemeted Femme ne se limite pas à la ville de Besançon. L'association est consciente que les femmes vivant en zone rurale dans le Doubs ou en Haute-Saône sont souvent encore plus isolées des structures d'accompagnement. Des ateliers itinérants et des sessions en ligne sont prévus pour toucher ces femmes là où elles se trouvent."
      },
      {
        "t": "h2",
        "text": "Témoignages et réussites"
      },
      {
        "t": "p",
        "text": "Depuis sa création, Kemeted Femme a déjà accompagné des femmes dans des projets variés : vente de produits cosmétiques naturels à base d'ingrédients africains, création d'une activité de cuisine traiteur, lancement d'un service de garde d'enfants à domicile, création d'une marque de vêtements inspirés des tissus africains…"
      },
      {
        "t": "p",
        "text": "Ces réussites sont la preuve que l'entrepreneuriat féminin, quand il est bien accompagné, est un puissant levier d'émancipation et de développement économique local."
      },
      {
        "t": "h2",
        "text": "Rejoindre Kemeted Femme"
      },
      {
        "t": "p",
        "text": "Vous êtes une femme à Besançon ou dans le Doubs et vous avez un projet entrepreneurial ? Que vous soyez au stade de l'idée ou déjà en train de développer votre activité, Kemeted Femme vous accueille. Les premières sessions sont gratuites et ouvertes à toutes."
      }
    ]
  },
  {
    "slug": "kemeted-culture-quand-l-art-africain-rencontre-la-blockchain",
    "titre": "Kemeted Culture : quand l'art africain rencontre la blockchain et les NFT à Besançon",
    "resume": "Kemeted Culture révolutionne la diffusion de l'art africain à Besançon grâce aux NFT et aux puces NFC. Traçabilité des œuvres, authenticité garantie et mise en valeur du patrimoine artistique africain.",
    "motCle": "NFT art africain Besançon blockchain culture numérique",
    "pole": "culture",
    "couverture": "/eco/museum/danse-du-ciel.webp",
    "date": "2026-04-15",
    "lecture": 3,
    "blocs": [
      {
        "t": "h2",
        "text": "L'art africain à l'ère du numérique"
      },
      {
        "t": "p",
        "text": "L'art africain est l'un des patrimoines culturels les plus riches et les plus diversifiés au monde. Peintures, sculptures, textiles, arts numériques… Les artistes africains et de la diaspora créent des œuvres d'une vitalité extraordinaire. Pourtant, ce marché de l'art reste largement sous-valorisé en Europe, et les artistes eux-mêmes bénéficient rarement de la juste reconnaissance et rémunération de leur travail."
      },
      {
        "t": "p",
        "text": "Kemeted Culture propose une réponse innovante à cette réalité : utiliser les technologies les plus avancées, la blockchain et les NFT, pour révolutionner la façon dont l'art africain est diffusé, authentifié et valorisé."
      },
      {
        "t": "h2",
        "text": "Les NFT : qu'est-ce que c'est et pourquoi c'est révolutionnaire pour l'art ?"
      },
      {
        "t": "p",
        "text": "NFT signifie « Non-Fungible Token » (jeton non fongible). Il s'agit d'un certificat d'authenticité numérique, inscrit de manière permanente et inaltérable sur une blockchain (comme Ethereum ou Solana). Contrairement à une image numérique classique qui peut être copiée à l'infini, un NFT est unique et traçable."
      },
      {
        "t": "p",
        "text": "Pour un artiste, créer un NFT associé à son œuvre, c'est :"
      },
      {
        "t": "ul",
        "items": [
          "Garantir l'authenticité de l'œuvre : impossible à falsifier grâce à la blockchain.",
          "Tracer l'historique de propriété : chaque transaction est enregistrée et consultable publiquement.",
          "Percevoir des royalties automatiques : à chaque revente de l'œuvre, l'artiste perçoit un pourcentage défini à l'avance (généralement 5 à 10%), de manière automatique et sans intermédiaire.",
          "Donner une rareté numérique à l'œuvre : le NFT certifie qu'il n'existe qu'un seul original."
        ]
      },
      {
        "t": "h2",
        "text": "Les puces NFC : le lien entre l'œuvre physique et son jumeau numérique"
      },
      {
        "t": "p",
        "text": "La technologie NFC (Near Field Communication) est celle qui permet à votre smartphone de payer sans contact. Kemeted Culture l'utilise d'une manière innovante : chaque œuvre physique (tableau, sculpture, photographie) est équipée d'une puce NFC discrète."
      },
      {
        "t": "p",
        "text": "En approchant son téléphone de la puce, le visiteur ou l'acheteur accède instantanément à :"
      },
      {
        "t": "ul",
        "items": [
          "L'histoire de l'œuvre et de l'artiste.",
          "Le certificat d'authenticité NFT sur la blockchain.",
          "La valeur actuelle du NFT associé.",
          "Des contenus multimédias exclusifs : interview de l'artiste, vidéo de création, contexte culturel."
        ]
      },
      {
        "t": "h2",
        "text": "Le modèle Kemeted Culture : quand l'œuvre prend de la valeur, le NFT aussi"
      },
      {
        "t": "p",
        "text": "C'est là que le modèle de Kemeted Culture devient réellement innovant. L'association établit un lien dynamique entre la valeur de l'œuvre physique et celle du NFT associé."
      },
      {
        "t": "p",
        "text": "Concrètement : si un artiste exposé chez Kemeted vend ses œuvres de plus en plus cher au fil de sa carrière, la valeur du NFT correspondant augmente également. L'acheteur du NFT bénéficie donc d'une plus-value numérique en plus de la possession de l'œuvre physique."
      },
      {
        "t": "p",
        "text": "Ce modèle crée une nouvelle économie de l'art africain :"
      },
      {
        "t": "ul",
        "items": [
          "Les artistes sont mieux rémunérés et bénéficient de revenus récurrents grâce aux royalties.",
          "Les collectionneurs ont un intérêt à soutenir les artistes tôt dans leur carrière.",
          "Les œuvres africaines acquièrent une traçabilité et une légitimité sur le marché international de l'art."
        ]
      },
      {
        "t": "h2",
        "text": "Kemeted Museum : le musée interactif qui raconte l'art"
      },
      {
        "t": "p",
        "text": "Pour mettre en œuvre cette vision, Kemeted Culture s'appuie sur le Kemeted Museum : un espace d'exposition interactif où chaque œuvre est connectée à son univers numérique. Le visiteur ne voit pas seulement une peinture ou une sculpture : il entre dans l'histoire de l'artiste, découvre la signification culturelle de l'œuvre, et peut, s'il le souhaite, acquérir le NFT associé."
      },
      {
        "t": "p",
        "text": "Le Kemeted Museum n'est pas un musée figé. C'est un espace vivant, en constante évolution, qui accueille régulièrement de nouvelles expositions et de nouveaux artistes."
      },
      {
        "t": "h2",
        "text": "Kemeted Culture à Besançon : ouvrir la ville à l'art africain contemporain"
      },
      {
        "t": "p",
        "text": "À Besançon, Kemeted Culture ambitionne de devenir un hub culturel de référence pour l'art africain et de la diaspora. La ville, réputée pour son patrimoine historique (Citadelle classée UNESCO) et son dynamisme culturel, est un terreau fertile pour cette initiative."
      },
      {
        "t": "p",
        "text": "En connectant artistes africains, collectionneurs, technophiles et simples curieux, Kemeted Culture contribue à faire de Besançon une ville pionnière dans l'intersection entre art, culture et technologies émergentes."
      }
    ]
  },
  {
    "slug": "kemeted-museum-l-histoire-des-oeuvres-africaines-racontee-en",
    "titre": "Kemeted Museum : l'histoire des œuvres africaines racontée en immersif à Besançon",
    "resume": "Le Kemeted Museum est le premier musée interactif dédié à l'art africain à Besançon. Chaque œuvre raconte son histoire grâce aux puces NFC et aux NFT. Une expérience culturelle unique.",
    "motCle": "musée art africain Besançon interactif exposition",
    "pole": "museum",
    "couverture": "/eco/museum/masque_africain.jpg",
    "date": "2026-04-15",
    "lecture": 2,
    "blocs": [
      {
        "t": "h2",
        "text": "Un musée comme il en existe peu en France"
      },
      {
        "t": "p",
        "text": "Imaginez un musée où chaque œuvre vous parle. Pas métaphoriquement : littéralement. Vous approchez votre smartphone d'une sculpture africaine, et instantanément, la voix de l'artiste vous raconte l'histoire qui l'a inspiré, la technique utilisée, la signification culturelle des symboles gravés dans le bois ou modelés dans l'argile. C'est l'expérience que propose le Kemeted Museum à Besançon."
      },
      {
        "t": "h2",
        "text": "L'art africain, entre tradition et contemporanéité"
      },
      {
        "t": "p",
        "text": "Le Kemeted Museum n'est pas un musée ethnographique au sens classique du terme. Il ne conserve pas des artefacts d'un passé figé. Il célèbre la vitalité de la création artistique africaine contemporaine, tout en ancrant chaque œuvre dans son contexte culturel et historique."
      },
      {
        "t": "p",
        "text": "Les artistes exposés au Kemeted Museum sont vivants, actifs, connectés à leur époque. Certains sont bisontins ou franc-comtois, issus de la diaspora africaine. D'autres viennent de pays africains et sont présentés via des partenariats avec des galeries et des associations culturelles du continent."
      },
      {
        "t": "h2",
        "text": "La technologie NFC au service de la narration"
      },
      {
        "t": "p",
        "text": "Chaque œuvre exposée au Kemeted Museum est équipée d'une puce NFC (Near Field Communication). En effleurant la puce avec son smartphone, le visiteur accède à une page web dédiée à l'œuvre, qui comprend :"
      },
      {
        "t": "ul",
        "items": [
          "La biographie de l'artiste et son parcours.",
          "L'histoire et la signification culturelle de l'œuvre.",
          "Des photos et vidéos du processus de création.",
          "Des extraits audio ou vidéo de l'artiste s'exprimant sur son travail.",
          "Le certificat d'authenticité NFT de l'œuvre sur la blockchain.",
          "La valeur actuelle de l'œuvre et de son NFT associé."
        ]
      },
      {
        "t": "h2",
        "text": "Pourquoi la blockchain garantit l'authenticité"
      },
      {
        "t": "p",
        "text": "Le marché de l'art africain souffre depuis longtemps d'un problème de falsification et de traçabilité. Des œuvres sont copiées, attribuées à de faux artistes, vendues sans que leur créateur ne perçoive le moindre revenu. La blockchain change la donne."
      },
      {
        "t": "p",
        "text": "En enregistrant de manière permanente et immuable la création de chaque NFT associé à une œuvre, Kemeted Museum crée un registre d'authenticité infalsifiable. L'historique de chaque transaction est public et vérifiable par quiconque dispose du hash de la transaction."
      },
      {
        "t": "h2",
        "text": "Un musée accessible à tous les Bisontins"
      },
      {
        "t": "p",
        "text": "Le Kemeted Museum est conçu pour être accessible au plus grand nombre. L'entrée est libre ou à prix libre, avec des visites guidées régulières animées par des médiateurs culturels. Des ateliers pédagogiques sont organisés pour les écoles et les centres sociaux de Besançon."
      },
      {
        "t": "p",
        "text": "L'objectif : que chaque Bisontin, quelle que soit son origine ou son niveau de familiarité avec l'art africain ou les technologies blockchain, puisse vivre une expérience enrichissante et mémorable."
      },
      {
        "t": "h2",
        "text": "Le Kemeted Museum comme vitrine internationale"
      },
      {
        "t": "p",
        "text": "À terme, le Kemeted Museum ambitionne de devenir une référence nationale et internationale pour la diffusion de l'art africain contemporain. Les expositions itinérantes, les partenariats avec des institutions culturelles européennes et africaines, et la plateforme NFT associée permettront à Kemeted de rayonner bien au-delà des frontières du Doubs."
      }
    ]
  },
  {
    "slug": "nft-et-art-africain-comment-la-blockchain-protege-les",
    "titre": "NFT et art africain : comment la blockchain protège les artistes et valorise leur travail",
    "resume": "Comment les NFT et la blockchain protègent-ils les artistes africains ? Kemeted Culture explique ce système innovant qui garantit l'authenticité des œuvres et permet aux artistes de toucher des royalties sur chaque revente.",
    "motCle": "NFT art africain blockchain traçabilité artistes",
    "pole": "culture",
    "couverture": "/eco/museum/arbre_bleu.jpg",
    "date": "2026-04-15",
    "lecture": 3,
    "blocs": [
      {
        "t": "h2",
        "text": "Le problème structurel de l'art africain sur le marché mondial"
      },
      {
        "t": "p",
        "text": "Le marché mondial de l'art génère chaque année plus de 65 milliards de dollars de transactions. Pourtant, l'art africain, l'une des expressions artistiques les plus riches et les plus influentes au monde, n'en représente qu'une infime part. Pire : une grande partie des œuvres africaines qui circulent sur le marché occidental sont des copies ou des œuvres dont l'origine est mal documentée, privant les artistes de toute rémunération sur leur travail."
      },
      {
        "t": "p",
        "text": "Kemeted Culture propose une réponse technologique à ce problème structurel : la blockchain et les NFT."
      },
      {
        "t": "h2",
        "text": "La blockchain : un registre universel et infalsifiable"
      },
      {
        "t": "p",
        "text": "La blockchain est une base de données décentralisée, distribuée sur des milliers d'ordinateurs à travers le monde. Chaque information qui y est enregistrée est permanente, publique et infalsifiable. Impossible de modifier ou d'effacer une entrée une fois qu'elle a été validée par le réseau."
      },
      {
        "t": "p",
        "text": "Pour l'art, c'est révolutionnaire : en enregistrant la création d'une œuvre sur la blockchain dès son achèvement, l'artiste crée une preuve d'existence et d'authenticité incontestable, horodatée et permanente."
      },
      {
        "t": "h2",
        "text": "Comment fonctionne un NFT artistique ?"
      },
      {
        "t": "p",
        "text": "Quand Kemeted Culture créé un NFT pour une œuvre, voici ce qui se passe techniquement :"
      },
      {
        "t": "ul",
        "items": [
          "L'artiste confie à Kemeted une image haute résolution et les métadonnées de l'œuvre (titre, date, matériaux, signification).",
          "Kemeted génère un « hash » (empreinte numérique unique) de ces informations.",
          "Ce hash est enregistré sur la blockchain, créant un NFT unique associé à l'œuvre.",
          "Le NFT est lié à la puce NFC de l'œuvre physique : scanner la puce affiche instantanément le NFT correspondant.",
          "Toute transaction impliquant ce NFT (vente, transfert) est enregistrée automatiquement sur la blockchain."
        ]
      },
      {
        "t": "h2",
        "text": "Les royalties automatiques : une révolution pour les artistes"
      },
      {
        "t": "p",
        "text": "L'une des fonctionnalités les plus importantes des NFT pour les artistes est le système de royalties automatiques. Voici comment il fonctionne dans le contexte de Kemeted Culture :"
      },
      {
        "t": "p",
        "text": "Lors de la création du NFT, Kemeted et l'artiste définissent un taux de royalties (généralement entre 5% et 10%). À chaque revente de ce NFT sur n'importe quelle marketplace blockchain, ce pourcentage est automatiquement transféré au portefeuille numérique de l'artiste, sans intervention humaine et sans possibilité de contournement."
      },
      {
        "t": "p",
        "text": "Concrètement : si un artiste bisontin ou africain exposé chez Kemeted vend une toile 500€ aujourd'hui, et que l'acheteur la revend 2 000€ dans cinq ans, l'artiste perçoit automatiquement 100€ à 200€ de cette revente. Multipliez ce mécanisme sur l'ensemble de la carrière d'un artiste, et vous comprenez l'impact économique potentiel."
      },
      {
        "t": "h2",
        "text": "La rareté numérique : donner de la valeur à l'unique"
      },
      {
        "t": "p",
        "text": "Dans le monde physique, une sculpture est unique par définition. Dans le monde numérique, une image peut être copiée à l'infini. Les NFT résolvent ce paradoxe en créant la notion de « rareté numérique »."
      },
      {
        "t": "p",
        "text": "Un NFT peut être défini comme unique (1/1) ou comme une édition limitée (1/10, 1/100). Dans le cas de Kemeted Culture, chaque NFT associé à une œuvre physique est unique (1/1), reflétant l'unicité de l'œuvre elle-même. Il peut exister des éditions numérotées pour des prints ou des reproductions, mais l'œuvre originale n'a qu'un seul NFT."
      },
      {
        "t": "h2",
        "text": "Kemeted Culture : pionnier de l'art africain tokenisé en France"
      },
      {
        "t": "p",
        "text": "En France, peu d'initiatives associent aussi concrètement art africain, puces NFC et blockchain. Kemeted Culture se positionne comme un pionnier de cette approche, avec l'ambition de créer un standard que d'autres galeries et musées pourront adopter."
      },
      {
        "t": "p",
        "text": "À Besançon, cette initiative contribue à placer la ville sur la carte des territoires innovants à l'intersection de la culture et de la technologie."
      }
    ]
  },
  {
    "slug": "bissap-bouye-ditakh-les-superboissons-africaines-qui-s-invitent",
    "titre": "Bissap, bouye, ditakh : les superboissons africaines qui s'invitent à Besançon",
    "resume": "Bissap (fleur d'hibiscus), bouye (baobab) et ditakh font partie des superboissons africaines les plus bénéfiques pour la santé. Kemeted Saveur les fait découvrir aux Bisontins.",
    "motCle": "bissap bouye ditakh boisson africaine Besançon santé",
    "pole": "saveur",
    "couverture": "/eco/saveur/bissap.webp",
    "date": "2026-04-15",
    "lecture": 3,
    "blocs": [
      {
        "t": "h2",
        "text": "Des boissons millénaires aux bienfaits scientifiquement prouvés"
      },
      {
        "t": "p",
        "text": "Longtemps réservées aux communautés africaines et à quelques épiceries spécialisées, les boissons à base de bissap, de bouye et de ditakh font leur entrée dans les cafés, les restaurants et les épiceries fines de France. À Besançon, Kemeted Saveur est à l'avant-garde de cette tendance, en proposant ces boissons dans leur version la plus authentique et la plus nutritive."
      },
      {
        "t": "h2",
        "text": "Le bissap : reine des boissons africaines"
      },
      {
        "t": "p",
        "text": "Le bissap est préparé à partir des fleurs séchées de l'hibiscus (Hibiscus sabdariffa). Cette plante, largement cultivée en Afrique de l'Ouest et en Afrique centrale, produit des fleurs d'un rouge pourpre intense, riches en pigments et en actifs bénéfiques."
      },
      {
        "t": "p",
        "text": "La boisson bissap, servie froide avec du sucre de canne et parfois aromatisée à la menthe ou au gingembre, est l'une des plus consommées au Sénégal, au Mali, en Côte d'Ivoire et dans toute la sous-région ouest-africaine. Ses propriétés :"
      },
      {
        "t": "ul",
        "items": [
          "Antihypertenseur naturel : une méta-analyse publiée dans le Journal of Nutrition a montré que la consommation de 3 tasses de bissap par jour pendant 6 semaines réduisait significativement la pression artérielle systolique.",
          "Riche en anthocyanes et en polyphénols : puissants antioxydants qui protègent les cellules du vieillissement prématuré.",
          "Source de vitamine C : renforce l'immunité et favorise l'absorption du fer.",
          "Léger effet diurétique : utile pour soutenir la fonction rénale.",
          "Anti-inflammatoire : utile dans le cadre de régimes anti-inflammatoires."
        ]
      },
      {
        "t": "h2",
        "text": "Le bouye : la limonade africaine du baobab"
      },
      {
        "t": "p",
        "text": "Le bouye (prononcé « bouyé ») est la boisson préparée à partir de la poudre de fruit du baobab. On la retrouve principalement au Sénégal, en Gambie et dans les pays du Sahel sous différentes appellations (bouy, lalo…)."
      },
      {
        "t": "p",
        "text": "Pour préparer le bouye traditionnel, on mélange la poudre de baobab avec de l'eau, du sucre et parfois du lait. Le résultat est une boisson crémeuse, légèrement acidulée, d'une couleur beige clair. Ses atouts nutritionnels :"
      },
      {
        "t": "ul",
        "items": [
          "Extraordinairement riche en vitamine C : jusqu'à 500 mg pour 100g de poudre, contre 53 mg pour l'orange.",
          "Source de calcium biodisponible : idéal pour les intolérants au lactose.",
          "Riche en fibres prébiotiques : nourrit le microbiote et améliore le transit.",
          "Index glycémique bas : n'entraîne pas de pic de glycémie.",
          "Richesse en potassium, magnésium et antioxydants."
        ]
      },
      {
        "t": "h2",
        "text": "Le ditakh : la boisson secrète du Sénégal"
      },
      {
        "t": "p",
        "text": "Moins connu en Europe que le bissap ou le bouye, le ditakh (Detarium senegalense) est un fruit charnu et sucré qui pousse sur un arbre de la famille des légumineuses, dans les forêts du Sénégal et de Gambie. Sa pulpe est consommée fraîche ou transformée en jus."
      },
      {
        "t": "p",
        "text": "Le jus de ditakh est une boisson épaisse, sucrée naturellement, d'une couleur verte ou brun clair selon la maturité du fruit. Il est particulièrement apprécié des femmes sénégalaises enceintes ou allaitantes pour sa richesse en nutriments. Ses propriétés :"
      },
      {
        "t": "ul",
        "items": [
          "Très riche en vitamine C et en antioxydants naturels.",
          "Source de minéraux : potassium, calcium, fer.",
          "Effets anti-inflammatoires et immunostimulants.",
          "Gout sucré naturel : peu besoin d'ajouter du sucre."
        ]
      },
      {
        "t": "h2",
        "text": "Comment Kemeted Saveur fait découvrir ces boissons à Besançon"
      },
      {
        "t": "p",
        "text": "Kemeted Saveur organise régulièrement des dégustations ouvertes au public, dans un esprit convivial et pédagogique. Pendant ces événements, les participants peuvent :"
      },
      {
        "t": "ul",
        "items": [
          "Goûter les trois boissons dans leurs versions traditionnelles.",
          "Apprendre à les préparer eux-mêmes grâce à des démonstrations.",
          "Repartir avec les ingrédients et les recettes pour les reproduire chez eux.",
          "Comprendre l'origine culturelle de ces boissons et leur place dans la vie quotidienne en Afrique."
        ]
      },
      {
        "t": "p",
        "text": "Ces événements sont des ponts entre les cultures : ils permettent aux Bisontins de toutes origines de se retrouver autour d'une dégustation, de partager et d'apprendre. Et ils permettent aux membres de la diaspora africaine de célébrer et de transmettre leur patrimoine culinaire."
      }
    ]
  },
  {
    "slug": "solidarite-afrique-europe-a-besancon-comment-kemeted-construit-des",
    "titre": "Solidarité Afrique-Europe à Besançon : comment Kemeted construit des ponts durables",
    "resume": "Kemeted Association construit à Besançon des ponts durables entre l'Afrique et l'Europe : culture, entrepreneuriat, numérique, alimentation. Découvrez comment rejoindre ce mouvement de solidarité et de coopération.",
    "motCle": "solidarité Afrique Europe association Besançon coopération",
    "pole": "association",
    "couverture": "/eco/realisations/presentation-kemeted.jpg",
    "date": "2026-04-15",
    "lecture": 3,
    "blocs": [
      {
        "t": "h2",
        "text": "Pourquoi la solidarité Afrique-Europe est-elle un enjeu d'avenir ?"
      },
      {
        "t": "p",
        "text": "L'Afrique et l'Europe sont deux continents liés par l'histoire, la géographie et les flux humains. La diaspora africaine en France représente plusieurs millions de personnes, dont une part significative réside dans des villes comme Besançon. Ces femmes et ces hommes sont des ponts naturels entre deux cultures, deux économies, deux visions du monde."
      },
      {
        "t": "p",
        "text": "Pourtant, trop souvent, ces ponts restent informels, invisibles, sous-valorisés. Les compétences culturelles de la diaspora, ses réseaux, ses savoirs ancestraux ne sont que rarement mobilisés au service du développement local ou du renforcement des liens Afrique-Europe."
      },
      {
        "t": "p",
        "text": "Kemeted Association s'est donné pour mission de changer cela, concrètement, à Besançon."
      },
      {
        "t": "h2",
        "text": "Une approche holistique de la solidarité"
      },
      {
        "t": "p",
        "text": "Ce qui distingue Kemeted des autres associations de solidarité internationale, c'est la vision holistique qui sous-tend son action. La solidarité n'est pas seulement l'envoi d'aide humanitaire ou de dons financiers. C'est la création de relations équilibrées, durables et mutuellement bénéfiques entre des personnes, des communautés et des territoires."
      },
      {
        "t": "p",
        "text": "Concrètement, cela signifie :"
      },
      {
        "t": "ul",
        "items": [
          "Valoriser les savoirs africains en France : la cuisine, la médecine par les plantes, les arts, la musique, les modèles économiques coopératifs.",
          "Transférer les compétences européennes en Afrique : le numérique, l'entrepreneuriat structuré, les accès aux financements.",
          "Créer des espaces de rencontre et d'échange à Besançon : pour que Bisontins de toutes origines se rencontrent, se connaissent et collaborent.",
          "Développer des partenariats économiques équitables : entre producteurs africains de superfoods et consommateurs bisontins, entre artistes africains et collectionneurs européens."
        ]
      },
      {
        "t": "h2",
        "text": "Les cinq pôles : une réponse systémique"
      },
      {
        "t": "p",
        "text": "Les cinq pôles de Kemeted ne sont pas des projets indépendants. Ils forment un écosystème cohérent, où chaque pôle renforce les autres :"
      },
      {
        "t": "ul",
        "items": [
          "Kemeted Saveur nourrit le lien culturel par la gastronomie et crée une économie solidaire autour des producteurs africains.",
          "Kemeted Nexus donne les outils numériques pour que tous les membres de la communauté puissent développer leurs projets.",
          "Kemeted Femme garantit que les femmes, souvent en première ligne de la solidarité familiale, sont aussi au premier rang des bénéficiaires.",
          "Kemeted Culture et le Kemeted Museum créent un rayonnement culturel qui donne de la visibilité à l'ensemble de la démarche."
        ]
      },
      {
        "t": "h2",
        "text": "Les partenariats : la force du réseau"
      },
      {
        "t": "p",
        "text": "Kemeted croit profondément que la solidarité se construit en réseau. L'association développe activement des partenariats avec :"
      },
      {
        "t": "ul",
        "items": [
          "Des associations locales bisontines : centres sociaux, associations d'insertion, structures d'accompagnement à l'emploi.",
          "Des acteurs économiques du territoire : CCI du Doubs, BGE Franche-Comté, pépinières d'entreprises.",
          "Des institutions culturelles : musées, médiathèques, théâtres bisontins.",
          "Des partenaires africains : associations de producteurs, galeries d'art, structures d'accompagnement entrepreneurial.",
          "Des médias locaux et nationaux : pour donner de la visibilité aux actions et aux artistes soutenus."
        ]
      },
      {
        "t": "h2",
        "text": "Comment s'impliquer dans la dynamique Kemeted à Besançon ?"
      },
      {
        "t": "p",
        "text": "Kemeted est une association ouverte à tous. Vous n'avez pas besoin d'être d'origine africaine pour vous impliquer. Vous avez besoin d'une conviction : que la solidarité, la créativité et la coopération sont des forces positives pour Besançon et pour le monde."
      },
      {
        "t": "p",
        "text": "Voici les différentes façons de rejoindre le mouvement Kemeted :"
      },
      {
        "t": "ul",
        "items": [
          "Participer aux événements : dégustations, ateliers numériques, expositions, conférences. Chaque événement est une occasion de découvrir, d'apprendre et de rencontrer.",
          "Devenir bénévole : Kemeted a besoin de compétences variées, communication, informatique, cuisine, médiation culturelle, comptabilité, traduction…",
          "Devenir partenaire : si vous êtes une entreprise, une institution ou une association, un partenariat avec Kemeted est une façon concrète de soutenir une initiative innovante et solidaire.",
          "Faire un don : chaque euro donné à Kemeted est investi directement dans les projets de l'association, sans frais administratifs excessifs.",
          "Partager la parole de Kemeted : suivre et partager les réseaux sociaux, parler de l'association autour de vous, recommander Kemeted à ceux qui cherchent une association engagée à Besançon."
        ]
      },
      {
        "t": "h2",
        "text": "Kemeted, un projet d'avenir pour Besançon"
      },
      {
        "t": "p",
        "text": "En quelques mois d'existence, Kemeted a déjà montré qu'il est possible de faire de la solidarité autrement : de manière innovante, joyeuse, créative et ancrée dans les réalités concrètes du territoire bisontin."
      },
      {
        "t": "p",
        "text": "Les superfoods africains, les NFT, l'intelligence artificielle au service de l'entrepreneuriat, l'accompagnement des femmes… Ces sujets peuvent sembler disparates, mais ils sont tous au service d'une même vision : construire à Besançon un espace où la diversité est une richesse, où l'innovation est accessible à tous, et où la solidarité Afrique-Europe se traduit en projets concrets et durables."
      },
      {
        "t": "p",
        "text": "Rejoignez Kemeted. Construisez avec nous ce pont vivant entre l'Afrique et l'Europe, depuis Besançon."
      }
    ]
  },
  {
    "slug": "kemeted-prison-former-remunerer-et-reinserer-une-seconde-chance",
    "titre": "Kemeted Prison : former, rémunérer et réinsérer, une seconde chance concrète pour les détenus du Doubs",
    "resume": "Kemeted Prison accompagne les personnes incarcérées dans le Doubs grâce à des formations professionnelles et des activités rémunérées en partenariat avec des industries du secondaire et du tertiaire. Un programme concret pour une réinsertion durable.",
    "motCle": "formation prisonniers réinsertion professionnelle Besançon",
    "pole": "reinsertion",
    "couverture": null,
    "date": "2026-05-20",
    "lecture": 7,
    "blocs": [
      {
        "t": "h2",
        "text": "Un constat alarmant : la récidive, symptôme d'un système à réinventer"
      },
      {
        "t": "p",
        "text": "En France, le taux de récidive des personnes libérées de prison atteint 60% dans les cinq ans suivant la sortie, selon les données du Ministère de la Justice. Ce chiffre n'est pas une fatalité : il est le reflet d'un système pénitentiaire qui peine à préparer réellement les détenus à leur retour dans la société."
      },
      {
        "t": "p",
        "text": "Sortir de prison sans emploi, sans qualification reconnue, sans réseau, sans logement stable… c'est, pour beaucoup, une porte ouverte vers la récidive. Non par choix, mais par absence d'alternative. Les structures d'accompagnement existent, SPIP (Service Pénitentiaire d'Insertion et de Probation), missions locales, associations d'insertion, mais elles ne suffisent pas à répondre à l'ampleur du défi."
      },
      {
        "t": "p",
        "text": "Kemeted Association propose avec Kemeted Prison une réponse complémentaire, innovante et ancrée dans la réalité économique locale : former les détenus à des métiers porteurs, les rémunérer pour leur travail dès leur incarcération, et les connecter à des entreprises partenaires qui les accueilleront à leur sortie."
      },
      {
        "t": "h2",
        "text": "La vision de Kemeted Prison : la dignité par le travail et la formation"
      },
      {
        "t": "p",
        "text": "Kemeted Prison est fondé sur une conviction simple mais puissante : chaque être humain, quelle que soit son histoire, est capable de se former, de travailler et de contribuer positivement à la société. La peine d'emprisonnement doit être un temps de reconstruction, pas d'exclusion supplémentaire."
      },
      {
        "t": "p",
        "text": "Ce pôle s'inscrit dans la tradition portée par Kemeted depuis sa fondation : l'inclusion par l'action concrète, le respect de la dignité de chacun, et la création de passerelles durables entre des personnes marginalisées et le monde économique."
      },
      {
        "t": "p",
        "text": "Kemeted Prison ne se substitue pas aux institutions pénitentiaires : il travaille en partenariat avec elles, pour enrichir l'offre de formation et d'activité déjà existante dans les établissements du Doubs et de la région Bourgogne-Franche-Comté."
      },
      {
        "t": "h2",
        "text": "Deux piliers : la formation professionnelle et l'activité rémunérée"
      },
      {
        "t": "h3",
        "text": "Pilier 1 : La formation professionnelle pendant l'incarcération"
      },
      {
        "t": "p",
        "text": "Kemeted Prison propose des modules de formation adaptés au contexte carcéral, avec des objectifs clairs : déboucher sur une qualification reconnue ou des compétences directement employables à la sortie."
      },
      {
        "t": "p",
        "text": "Les formations proposées couvrent deux grands domaines :"
      },
      {
        "t": "h3",
        "text": "Formations aux métiers du secondaire (industrie et artisanat)"
      },
      {
        "t": "ul",
        "items": [
          "Montage et assemblage de montures de lunettes : un secteur où la région Franche-Comté est historiquement leader mondial. Les formations sont dispensées en lien avec des entreprises lunettières du bassin de Morez et de la Vallée de l'Albarine.",
          "Assemblage de bracelets de montre : en lien avec l'industrie horlogère franc-comtoise, présente de longue date dans le Doubs et le territoire de Belfort.",
          "Travail du tissu et couture industrielle : assemblage, surpiquage, contrôle qualité, en partenariat avec des ateliers de confection locaux ou des marques qui souhaitent relocaliser une partie de leur production.",
          "Pose de systèmes de vacuum pour baignoires et sanitaires : un métier précis, en demande dans le secteur de la rénovation et de la construction, accessible après une formation courte de quelques semaines.",
          "Conditionnement et logistique légère : emballage, étiquetage, préparation de commandes, en partenariat avec des plateformes logistiques de la région."
        ]
      },
      {
        "t": "h3",
        "text": "Formations aux métiers du tertiaire (services et bureautique)"
      },
      {
        "t": "ul",
        "items": [
          "Assistance de direction et secrétariat : rédaction de courriers professionnels, gestion d'agenda, maîtrise des outils bureautiques (Word, Excel, messagerie). Une formation dispensée par Kemeted Nexus, adaptée au contexte pénitentiaire.",
          "Gestion des appels téléphoniques professionnels : accueil client, prise de rendez-vous, gestion des réclamations. Des compétences directement valorisables dans des centres d'appels, des cabinets médicaux, des agences immobilières ou des TPE locales.",
          "Communication digitale de base : initiation aux réseaux sociaux professionnels, création de contenu simple, utilisation des outils IA pour la rédaction et la communication. En lien direct avec les modules de Kemeted Nexus.",
          "Comptabilité et gestion de base : facturation, suivi de trésorerie, déclarations simples. Des compétences utiles aussi bien pour travailler en entreprise que pour se lancer en auto-entrepreneuriat.",
          "Entrepreneuriat et création d'activité : pour ceux qui souhaitent se mettre à leur compte à leur sortie, un module complet sur la création d'entreprise, le business plan, les aides disponibles et la gestion quotidienne d'une activité."
        ]
      },
      {
        "t": "h3",
        "text": "Pilier 2 : L'activité rémunérée pendant l'incarcération"
      },
      {
        "t": "p",
        "text": "La formation seule ne suffit pas. Kemeted Prison développe des partenariats avec des entreprises du secondaire et du tertiaire pour que les détenus puissent exercer une activité productive et rémunérée pendant leur incarcération, dans le respect du cadre légal du travail pénitentiaire."
      },
      {
        "t": "p",
        "text": "Le travail en détention en France est encadré par le Code de procédure pénale. Les détenus travaillant sous contrat de travail pénitentiaire perçoivent une rémunération dont le montant minimum est fixé par décret. Kemeted Prison s'engage à négocier des conditions de rémunération justes et valorisantes, au-dessus des minimums légaux, en accord avec ses valeurs de dignité et de solidarité."
      },
      {
        "t": "h3",
        "text": "Les secteurs partenaires visés par Kemeted Prison"
      },
      {
        "t": "ul",
        "items": [
          "L'industrie lunetière : assemblage de montures, polissage, contrôle qualité. La région Franche-Comté est historiquement la capitale mondiale de la lunette (Morez, Oyonnax). Des ateliers de sous-traitance peuvent être organisés en milieu carcéral.",
          "Horlogerie et bijouterie : assemblage de bracelets, de boîtiers, de composants. Le Doubs et le Jura concentrent de nombreuses manufactures et sous-traitants horlogers.",
          "Textile et confection : assemblage de vêtements, broderie, contrôle qualité, pour des marques souhaitant relocaliser une partie de leur production en France.",
          "Sanitaire et équipement de la maison : installation de systèmes vacuum pour baignoires et bacs à douche, fabrication de composants plastiques ou métalliques pour l'équipement sanitaire.",
          "Centre de contacts et téléservices : prise en charge d'appels entrants pour des entreprises partenaires (information client, prise de rendez-vous, enquêtes de satisfaction). Un secteur qui peut fonctionner en milieu carcéral avec les équipements téléphoniques adaptés.",
          "Saisie de données et numérisation : traitement de documents, saisie de bases de données, numérisation d'archives pour des administrations ou des entreprises. Une activité adaptée à l'environnement carcéral et facilement scalable."
        ]
      },
      {
        "t": "h2",
        "text": "Un continuum : de la cellule à l'emploi ou à l'entreprise"
      },
      {
        "t": "p",
        "text": "Ce qui différencie Kemeted Prison des initiatives classiques de formation en détention, c'est la notion de continuum. Le programme ne s'arrête pas à la porte de la prison : il accompagne le détenu jusqu'à son insertion professionnelle effective."
      },
      {
        "t": "h3",
        "text": "Avant la sortie"
      },
      {
        "t": "ul",
        "items": [
          "Bilan de compétences personnalisé dès l'entrée dans le programme.",
          "Construction d'un projet professionnel réaliste et adapté au bassin d'emploi local.",
          "Constitution d'un dossier de candidature professionnel (CV, lettre de motivation, portfolio si applicable).",
          "Mise en relation avec des employeurs partenaires de Kemeted avant la libération.",
          "Ouverture d'un compte bancaire et démarches administratives préparées en amont."
        ]
      },
      {
        "t": "h3",
        "text": "À la sortie"
      },
      {
        "t": "ul",
        "items": [
          "Accueil dans la communauté Kemeted : réseau de soutien, mentorat par des personnes ayant vécu une expérience similaire.",
          "Accès prioritaire aux ateliers de Kemeted Nexus pour approfondir les compétences numériques.",
          "Accompagnement vers l'emploi salarié ou vers la création d'activité via Kemeted Femme (pour les femmes) ou les dispositifs généralistes.",
          "Suivi pendant les 12 premiers mois post-libération : un référent Kemeted reste disponible pour chaque bénéficiaire."
        ]
      },
      {
        "t": "h2",
        "text": "Les partenariats : la clé du modèle Kemeted Prison"
      },
      {
        "t": "p",
        "text": "Kemeted Prison ne peut fonctionner qu'avec des partenaires engagés. L'association sollicite activement :"
      },
      {
        "t": "ul",
        "items": [
          "Les établissements pénitentiaires du Doubs et de Bourgogne-Franche-Comté : maison d'arrêt de Besançon, centre de détention de Lure, centre pénitentiaire de Dijon-Chevigny.",
          "Le SPIP du Doubs (Service Pénitentiaire d'Insertion et de Probation) : pour une articulation cohérente avec les dispositifs existants.",
          "Les entreprises industrielles locales : lunetteries, horlogers, sous-traitants industriels du Doubs et du Jura.",
          "Les entreprises de services : centres d'appels, cabinets comptables, agences de communication, PME à la recherche de compétences administratives.",
          "Les collectivités locales : Ville de Besançon, Département du Doubs, Région Bourgogne-Franche-Comté, pour des cofinancements et un portage institutionnel.",
          "Les fondations et mécènes privés : qui souhaitent s'engager sur un projet à fort impact social et mesurable."
        ]
      },
      {
        "t": "h2",
        "text": "Kemeted Prison et la réalité bisontine"
      },
      {
        "t": "p",
        "text": "La maison d'arrêt de Besançon accueille plusieurs centaines de détenus, dont une proportion significative est originaire de Besançon ou de sa région. Ces personnes ont des familles, des proches, des racines dans le territoire. Leur réinsertion réussie est un bénéfice pour eux, mais aussi pour leurs familles et pour la société bisontine dans son ensemble."
      },
      {
        "t": "p",
        "text": "Les chiffres sont éloquents : un détenu correctement inséré à sa sortie coûte infiniment moins à la société, en termes de récidive, de procédures judiciaires, d'incarcération nouvelle, qu'un détenu livré à lui-même. Kemeted Prison n'est pas seulement un projet social : c'est un investissement économiquement rationnel pour le territoire."
      },
      {
        "t": "h2",
        "text": "Comment soutenir ou rejoindre Kemeted Prison ?"
      },
      {
        "t": "p",
        "text": "Kemeted Prison est un projet en cours de déploiement. Plusieurs façons de s'y impliquer :"
      },
      {
        "t": "ul",
        "items": [
          "Vous êtes une entreprise industrielle ou de services : proposez un partenariat pour des activités rémunérées ou des débouchés à la sortie.",
          "Vous êtes un professionnel de la formation : proposez votre expertise pour co-concevoir les modules pédagogiques.",
          "Vous êtes un particulier : faites un don pour Kemeted Prison sur la page Don du site pour financer le matériel pédagogique et les outils de formation.",
          "Vous travaillez dans le milieu pénitentiaire ou judiciaire : contactez Kemeted pour explorer les modalités de partenariat."
        ]
      },
      {
        "t": "p",
        "text": "Kemeted Prison part d'une conviction profonde : personne n'est condamné à l'échec. Avec les bons outils, le bon accompagnement et la bonne communauté, chaque personne incarcérée peut écrire un nouveau chapitre de sa vie. Et Kemeted sera là, à chaque étape."
      }
    ]
  }
];

export const articleParSlug = (slug?: string) => ARTICLES.find((a) => a.slug === slug);
