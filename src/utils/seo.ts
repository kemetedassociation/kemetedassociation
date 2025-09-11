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
    canonical: 'https://kemeted-association.lovable.app/'
  },
  '/about': {
    title: 'À Propos - Kemeted & Association | Notre Histoire et Mission',
    description: 'Découvrez l\'histoire de Kemeted & Association, créée le 14 juin 2025. Notre mission : créer des ponts durables entre les communautés africaines et européennes.',
    keywords: 'kemeted histoire, mission association, solidarité interculturelle, éducation formation, valorisation culturelle africaine',
    canonical: 'https://kemeted-association.lovable.app/about'
  },
  '/actions': {
    title: 'Nos Actions - Kemeted & Association | Projets Solidaires',
    description: 'Découvrez nos actions concrètes : relations internationales, programme Kemeted Prison, aide humanitaire et projets de développement culturel.',
    keywords: 'actions humanitaires, projets solidaires, kemeted prison, aide internationale, développement culturel, partenariats',
    canonical: 'https://kemeted-association.lovable.app/actions'
  },
  '/projects': {
    title: 'Nos Projets - Kemeted & Association | Initiatives de Développement',
    description: 'Explorez nos projets de développement durable, d\'éducation et de valorisation culturelle entre l\'Afrique et l\'Europe.',
    keywords: 'projets développement, initiatives culturelles, éducation afrique, partenariat international, développement durable',
    canonical: 'https://kemeted-association.lovable.app/projects'
  },
  '/contact': {
    title: 'Contact - Kemeted & Association | Nous Contacter',
    description: 'Contactez Kemeted & Association : 4 rue Xavier Marmier, kemeted.association@gmail.com, 07 58 71 52 76. Rejoignez notre mission solidaire.',
    keywords: 'contact kemeted, adresse association, téléphone kemeted, email association humanitaire',
    canonical: 'https://kemeted-association.lovable.app/contact'
  },
  '/boutique': {
    title: 'Boutique Solidaire - Kemeted & Association | Produits Culturels',
    description: 'Découvrez notre boutique solidaire proposant des produits culturels africains authentiques. Chaque achat soutient nos actions humanitaires.',
    keywords: 'boutique solidaire, produits africains, artisanat culturel, commerce équitable, soutien humanitaire',
    canonical: 'https://kemeted-association.lovable.app/boutique'
  },
  '/don': {
    title: 'Faire un Don - Kemeted & Association | Soutenir nos Actions',
    description: 'Soutenez Kemeted & Association par un don. Votre contribution finance nos projets de solidarité, d\'éducation et de valorisation culturelle.',
    keywords: 'faire un don, soutenir association, don humanitaire, financer projets, contribution solidaire',
    canonical: 'https://kemeted-association.lovable.app/don'
  }
};