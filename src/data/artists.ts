export interface Artwork {
  id: string;
  title: string;
  description: string;
  price: number;
  image: string;
  available: boolean;
}

export interface Artist {
  id: string;
  name: string;
  category: string;
  subcategory: string;
  bio: string;
  story: string;
  image: string;
  artworks: Artwork[];
}

export const artists: Artist[] = [
  // Artisanat - Peinture
  {
    id: "artist-1",
    name: "Aminata Diallo",
    category: "artisanat",
    subcategory: "peinture",
    bio: "Artiste peintre sénégalaise, spécialisée dans l'art contemporain africain.",
    story: "Née à Dakar en 1985, Aminata a découvert sa passion pour la peinture à l'âge de 12 ans. Inspirée par les couleurs vibrantes de son Sénégal natal, elle crée des œuvres qui célèbrent la beauté de la culture africaine tout en abordant des thématiques sociales contemporaines.",
    image: "/api/placeholder/400/400",
    artworks: [
      {
        id: "art-1-1",
        title: "Horizon Africain",
        description: "Peinture acrylique représentant un coucher de soleil sur la savane, 80x60cm",
        price: 25000,
        image: "/api/placeholder/600/600",
        available: true
      },
      {
        id: "art-1-2",
        title: "Femmes du Sahel",
        description: "Œuvre célébrant la force des femmes africaines, technique mixte, 100x80cm",
        price: 35000,
        image: "/api/placeholder/600/600",
        available: true
      }
    ]
  },
  {
    id: "artist-2",
    name: "Kwame Mensah",
    category: "artisanat",
    subcategory: "peinture",
    bio: "Peintre ghanéen reconnu pour ses portraits expressifs et colorés.",
    story: "Kwame a grandi à Accra où il a appris les techniques traditionnelles de peinture auprès de son grand-père. Aujourd'hui, il fusionne ces techniques ancestrales avec un style moderne pour créer des portraits qui racontent l'histoire de son peuple.",
    image: "/api/placeholder/400/400",
    artworks: [
      {
        id: "art-2-1",
        title: "Visages d'Afrique",
        description: "Série de portraits contemporains, acrylique sur toile, 70x50cm",
        price: 28000,
        image: "/api/placeholder/600/600",
        available: true
      }
    ]
  },
  // Artisanat - Joaillerie
  {
    id: "artist-3",
    name: "Fatou Koné",
    category: "artisanat",
    subcategory: "joaillerie",
    bio: "Créatrice de bijoux ivoirienne, spécialisée dans les parures traditionnelles revisitées.",
    story: "Fatou perpétue un savoir-faire familial transmis de génération en génération. Elle transforme l'or, l'argent et les perles africaines en bijoux contemporains qui célèbrent l'élégance africaine.",
    image: "/api/placeholder/400/400",
    artworks: [
      {
        id: "art-3-1",
        title: "Collier Akan",
        description: "Collier inspiré des symboles Akan, or 18 carats et perles de verre",
        price: 45000,
        image: "/api/placeholder/600/600",
        available: true
      },
      {
        id: "art-3-2",
        title: "Bracelet Ashanti",
        description: "Bracelet traditionnel en argent massif avec motifs géométriques",
        price: 32000,
        image: "/api/placeholder/600/600",
        available: true
      }
    ]
  },
  // Artisanat - Sculpture
  {
    id: "artist-4",
    name: "Moussa Traoré",
    category: "artisanat",
    subcategory: "sculpture",
    bio: "Sculpteur malien travaillant le bois précieux et la pierre.",
    story: "Originaire de Bamako, Moussa sculpte depuis l'âge de 15 ans. Ses œuvres représentent des figures ancestrales et des scènes de la vie quotidienne africaine, transmettant un message de paix et d'unité.",
    image: "/api/placeholder/400/400",
    artworks: [
      {
        id: "art-4-1",
        title: "Mère Afrique",
        description: "Sculpture en bois d'ébène représentant une maternité, 50cm de hauteur",
        price: 55000,
        image: "/api/placeholder/600/600",
        available: true
      },
      {
        id: "art-4-2",
        title: "Guerrier Mandingue",
        description: "Sculpture en acajou, représentation d'un guerrier traditionnel, 70cm",
        price: 65000,
        image: "/api/placeholder/600/600",
        available: true
      }
    ]
  },
  // Mode & Textile - Créateurs
  {
    id: "artist-5",
    name: "Aïcha Bamba",
    category: "mode",
    subcategory: "vetements",
    bio: "Styliste et créatrice de mode malienne, pionnière de la mode afro-contemporaine.",
    story: "Après des études de mode à Paris, Aïcha est retournée au Mali pour créer sa propre marque. Elle utilise des tissus traditionnels africains qu'elle transforme en pièces modernes et élégantes, portées par des célébrités du monde entier.",
    image: "/api/placeholder/400/400",
    artworks: [
      {
        id: "art-5-1",
        title: "Robe Wax Élégance",
        description: "Robe longue en tissu wax, design unique, taille personnalisable",
        price: 18000,
        image: "/api/placeholder/600/600",
        available: true
      },
      {
        id: "art-5-2",
        title: "Ensemble Bogolan Chic",
        description: "Ensemble pantalon et veste en bogolan revisité",
        price: 22000,
        image: "/api/placeholder/600/600",
        available: true
      }
    ]
  },
  // Culture - Musique
  {
    id: "artist-6",
    name: "Sekou Diabaté",
    category: "culture",
    subcategory: "musique",
    bio: "Musicien et luthier guinéen, maître de la kora.",
    story: "Issu d'une famille de griots, Sekou perpétue la tradition musicale mandingue. En plus de ses performances, il fabrique des koras artisanales et enseigne cet instrument aux nouvelles générations.",
    image: "/api/placeholder/400/400",
    artworks: [
      {
        id: "art-6-1",
        title: "Kora Traditionnelle",
        description: "Instrument de musique artisanal, 21 cordes, calebasse et bois précieux",
        price: 75000,
        image: "/api/placeholder/600/600",
        available: true
      }
    ]
  },
  // Culture - Livres
  {
    id: "artist-7",
    name: "Dr. Yaye Ndiaye",
    category: "culture",
    subcategory: "livres",
    bio: "Écrivaine et historienne sénégalaise, spécialiste des civilisations africaines.",
    story: "Docteure en histoire, Yaye a consacré sa vie à la recherche et à l'enseignement de l'histoire africaine. Ses ouvrages sont des références pour comprendre les grandes civilisations du continent.",
    image: "/api/placeholder/400/400",
    artworks: [
      {
        id: "art-7-1",
        title: "Les Royaumes d'Afrique",
        description: "Livre illustré sur l'histoire des grands royaumes africains, 350 pages",
        price: 3500,
        image: "/api/placeholder/600/600",
        available: true
      },
      {
        id: "art-7-2",
        title: "Sagesses Africaines",
        description: "Recueil de proverbes et contes traditionnels commentés",
        price: 2500,
        image: "/api/placeholder/600/600",
        available: true
      }
    ]
  },
  // Gastronomie
  {
    id: "artist-8",
    name: "Mariam Kouyaté",
    category: "gastronomie",
    subcategory: "epices",
    bio: "Productrice d'épices bio burkinabée, spécialiste des mélanges traditionnels.",
    story: "Mariam cultive ses propres épices dans une ferme bio au Burkina Faso. Elle a redécouvert des mélanges ancestraux qu'elle propose aujourd'hui aux chefs européens et particuliers passionnés de cuisine africaine.",
    image: "/api/placeholder/400/400",
    artworks: [
      {
        id: "art-8-1",
        title: "Mélange Yassa Bio",
        description: "Mélange d'épices pour poulet yassa, 100g, certifié bio",
        price: 1200,
        image: "/api/placeholder/600/600",
        available: true
      },
      {
        id: "art-8-2",
        title: "Épices Mafé Authentique",
        description: "Composition traditionnelle pour sauce mafé, 150g",
        price: 1500,
        image: "/api/placeholder/600/600",
        available: true
      }
    ]
  }
];

export const getArtistsByCategory = (category: string) => {
  return artists.filter(artist => artist.category === category);
};

export const getArtistsBySubcategory = (category: string, subcategory: string) => {
  return artists.filter(
    artist => artist.category === category && artist.subcategory === subcategory
  );
};

export const getArtistById = (id: string) => {
  return artists.find(artist => artist.id === id);
};

export const getArtworkById = (artistId: string, artworkId: string) => {
  const artist = getArtistById(artistId);
  return artist?.artworks.find(artwork => artwork.id === artworkId);
};

export const subcategories = {
  artisanat: [
    { id: "peinture", name: "Peinture", icon: "🎨" },
    { id: "joaillerie", name: "Joaillerie", icon: "💍" },
    { id: "sculpture", name: "Sculpture", icon: "🗿" },
    { id: "poterie", name: "Poterie", icon: "🏺" }
  ],
  mode: [
    { id: "vetements", name: "Vêtements", icon: "👗" },
    { id: "accessoires", name: "Accessoires", icon: "👜" },
    { id: "tissus", name: "Tissus", icon: "🧵" }
  ],
  culture: [
    { id: "musique", name: "Instruments de Musique", icon: "🎵" },
    { id: "livres", name: "Livres", icon: "📚" },
    { id: "films", name: "Films & Documentaires", icon: "🎬" }
  ],
  gastronomie: [
    { id: "epices", name: "Épices", icon: "🌶️" },
    { id: "the", name: "Thés & Infusions", icon: "🍵" },
    { id: "conserves", name: "Conserves", icon: "🥫" }
  ]
};
