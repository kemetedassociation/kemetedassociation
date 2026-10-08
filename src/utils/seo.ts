// SEO utility functions for dynamic meta tags

export interface SEOData {
  title: string;
  description: string;
  keywords?: string;
  canonical?: string;
  ogImage?: string;
}

export const updatePageSEO = (seoData: SEOData) => {
  // Update title
  document.title = seoData.title;
  
  // Update meta description
  updateMetaTag('description', seoData.description);
  
  // Update meta keywords if provided
  if (seoData.keywords) {
    updateMetaTag('keywords', seoData.keywords);
  }
  
  // Update Open Graph tags
  updateMetaTag('og:title', seoData.title, 'property');
  updateMetaTag('og:description', seoData.description, 'property');
  
  // Update canonical URL if provided
  if (seoData.canonical) {
    updateCanonicalTag(seoData.canonical);
  }
  
  // Update og:image if provided
  if (seoData.ogImage) {
    updateMetaTag('og:image', seoData.ogImage, 'property');
  }
};

const updateMetaTag = (name: string, content: string, attribute: 'name' | 'property' = 'name') => {
  let element = document.querySelector(`meta[${attribute}="${name}"]`);
  
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, name);
    document.head.appendChild(element);
  }
  
  element.setAttribute('content', content);
};

const updateCanonicalTag = (href: string) => {
  let element = document.querySelector('link[rel="canonical"]');
  
  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', 'canonical');
    document.head.appendChild(element);
  }
  
  element.setAttribute('href', href);
};

// SEO data for each page
export const pageSEOData: Record<string, SEOData> = {
  '/': {
    title: 'Kemeted & Association - Solidarité Afrique-Europe | Association Humanitaire',
    description: 'Association humanitaire créée en 2025, œuvrant pour la solidarité, l\'éducation et la valorisation des cultures africaines et diasporiques entre l\'Afrique et l\'Europe.',
    keywords: 'association humanitaire, solidarité afrique europe, culture africaine, éducation, kemeted, développement, partenariat, diaspora africaine',
    canonical: 'https://kemeted-association.org/'
  },
  '/about': {
    title: 'À Propos - Kemeted & Association | Notre Histoire et Mission',
    description: 'Découvrez l\'histoire de Kemeted & Association, créée le 14 juin 2025. Notre mission : créer des ponts durables entre les communautés africaines et européennes.',
    keywords: 'kemeted histoire, mission association, solidarité interculturelle, éducation formation, valorisation culturelle africaine',
    canonical: 'https://kemeted-association.org/about'
  },
  '/actions': {
    title: 'Nos Actions - Kemeted & Association | Projets Solidaires',
    description: 'Découvrez nos actions concrètes : relations internationales, programme Kemeted Prison, aide humanitaire et projets de développement culturel.',
    keywords: 'actions humanitaires, projets solidaires, kemeted prison, aide internationale, développement culturel, partenariats',
    canonical: 'https://kemeted-association.org/actions'
  },
  '/projects': {
    title: 'Nos Projets - Kemeted & Association | Initiatives de Développement',
    description: 'Explorez nos projets de développement durable, d\'éducation et de valorisation culturelle entre l\'Afrique et l\'Europe.',
    keywords: 'projets développement, initiatives culturelles, éducation afrique, partenariat international, développement durable',
    canonical: 'https://kemeted-association.org/projects'
  },
  '/contact': {
    title: 'Contact - Kemeted & Association | Nous Contacter',
    description: 'Contactez Kemeted & Association : 3 rue Granvelle, 25000 Besançon, kemeted.association@gmail.com, 07 58 71 52 76. Rejoignez notre mission solidaire.',
    keywords: 'contact kemeted, adresse association, téléphone kemeted, email association humanitaire',
    canonical: 'https://kemeted-association.org/contact'
  },
  '/boutique': {
    title: 'Boutique Solidaire - Kemeted & Association | Produits Culturels',
    description: 'Découvrez notre boutique solidaire proposant des produits culturels africains authentiques. Chaque achat soutient nos actions humanitaires.',
    keywords: 'boutique solidaire, produits africains, artisanat culturel, commerce équitable, soutien humanitaire',
    canonical: 'https://kemeted-association.org/boutique'
  },
  '/don': {
    title: 'Faire un Don - Kemeted & Association | Soutenir nos Actions',
    description: 'Soutenez Kemeted & Association par un don. Votre contribution finance nos projets de solidarité, d\'éducation et de valorisation culturelle.',
    keywords: 'faire un don, soutenir association, don humanitaire, financer projets, contribution solidaire',
    canonical: 'https://kemeted-association.org/don'
  },
  '/saveur': {
    title: 'Kemeted Saveur, la saveur d\'Afrique en bouteille | Kemeted & Association',
    description: 'Jus de bouye, de ditakh et de bissap : des fruits d\'Afrique transformés en boissons naturelles. Chaque bouteille soutient l\'association.',
    canonical: 'https://kemeted-association.org/saveur'
  },
  '/nexus': {
    title: 'Kemeted Nexus, le numérique pour tous | Kemeted & Association',
    description: 'Programme d\'inclusion numérique à Besançon : intelligence artificielle, no-code et portfolio en ligne pour les personnes éloignées de l\'emploi.',
    canonical: 'https://kemeted-association.org/nexus'
  },
  '/museum': {
    title: 'Kemeted Museum, gardien des arts et des mémoires vivantes | Kemeted & Association',
    description: 'Masques, peintures, sculptures et photographies, leurs histoires et leurs artistes. Entrez dans le Kemeted Museum.',
    canonical: 'https://kemeted-association.org/museum'
  },
  '/avis': {
    title: 'Avis et soutiens | Kemeted & Association',
    description: 'Les soutiens de Kemeted & Association et leurs avis. Laissez le vôtre.',
    canonical: 'https://kemeted-association.org/avis'
  },
  '/pole/culture': { title: 'Kemeted Culture, art et créativité | Kemeted & Association', description: 'Expositions, événements, marketplace et ateliers créatifs pour les artistes d\'Afrique et de la diaspora.', canonical: 'https://kemeted-association.org/pole/culture' },
  '/pole/femme': { title: 'Kemeted Femme, accompagnement économique | Kemeted & Association', description: 'Formation, artisanat, micro-entrepreneuriat, alphabétisation et coopératives pour l\'autonomie des femmes.', canonical: 'https://kemeted-association.org/pole/femme' },
  '/pole/education': { title: 'Kemeted Éducation, transmettre et former | Kemeted & Association', description: 'Ateliers éducatifs, formations, mentorat et échanges entre l\'Afrique et l\'Europe.', canonical: 'https://kemeted-association.org/pole/education' },
  '/pole/reinsertion': { title: 'Kemeted Prison, réinsertion et formation | Kemeted & Association', description: 'Un programme d\'insertion et de formation pour les personnes incarcérées : artisanat, agriculture, couture, numérique.', canonical: 'https://kemeted-association.org/pole/reinsertion' },
  '/realisations': { title: 'Nos réalisations et événements | Kemeted & Association', description: 'Vidéos, lancements, œuvres et événements de Kemeted & Association à Besançon. Inscrivez-vous à la newsletter pour recevoir nos prochains événements.', canonical: 'https://kemeted-association.org/realisations' },
  '/blog': { title: 'Le blog | Kemeted & Association', description: 'Superfoods africains, inclusion numérique, art et NFT, entrepreneuriat féminin, réinsertion : les articles de Kemeted & Association à Besançon.', canonical: 'https://kemeted-association.org/blog' },
  '/evenements': { title: 'Événements et agenda | Kemeted & Association', description: "L'agenda de Kemeted & Association à Besançon depuis janvier 2026 : expositions, ateliers, scènes ouvertes, Nuit étoilée et Kemeted à la recherche de Cupidon.", canonical: 'https://kemeted-association.org/evenements' },
  '/evenements/kemeted-a-la-recherche-de-cupidon': { title: 'Kemeted à la recherche de Cupidon, 13 et 14 février 2027 | Besançon', description: "Le festival des rencontres interculturelles de Besançon : speed dating, jeux, tombola culturelle, cuisine du monde et soirée afro, Salle Battant.", canonical: 'https://kemeted-association.org/evenements/kemeted-a-la-recherche-de-cupidon' },
};
