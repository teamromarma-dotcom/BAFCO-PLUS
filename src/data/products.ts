// Données produits mockées pour la marketplace BAFCO PLUS
// Gratuites, locales, sans backend externe requis

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  images: string[];
  category: string;
  subcategory: string;
  sellerId: string;
  sellerName: string;
  sellerAvatar?: string;
  location: string;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  isFeatured: boolean;
  isNew: boolean;
  tags: string[];
  createdAt: string;
}

export const categories = [
  { id: 'electronique', name: 'Électronique', icon: '📱', subcategories: ['Smartphones', 'Ordinateurs', 'Accessoires', 'Audio', 'Gaming'] },
  { id: 'mode', name: 'Mode & Vêtements', icon: '👕', subcategories: ['Homme', 'Femme', 'Enfant', 'Chaussures', 'Accessoires'] },
  { id: 'maison', name: 'Maison & Jardin', icon: '🏠', subcategories: ['Meubles', 'Déco', 'Électroménager', 'Jardin', 'Bricolage'] },
  { id: 'beaute', name: 'Beauté & Santé', icon: '💄', subcategories: ['Soins', 'Maquillage', 'Parfums', 'Cheveux', 'Santé'] },
  { id: 'sport', name: 'Sport & Loisirs', icon: '⚽', subcategories: ['Fitness', 'Équipement', 'Vêtements', 'Extérieur', 'Jeux'] },
  { id: 'auto', name: 'Auto & Moto', icon: '🚗', subcategories: ['Pièces', 'Accessoires', 'Entretien', 'Pneus', 'Électronique'] },
  { id: 'livres', name: 'Livres & Culture', icon: '📚', subcategories: ['Romans', 'BD', 'Jeunesse', 'Scolaire', 'Loisirs'] },
  { id: 'services', name: 'Services', icon: '🔧', subcategories: ['Réparation', 'Formation', 'Design', 'Marketing', 'Conseil'] },
];

export const products: Product[] = [
  {
    id: '1',
    name: 'iPhone 15 Pro Max 256Go Titane Naturel',
    description: 'Le smartphone le plus avancé d\'Apple avec puce A17 Pro, écran Super Retina XDR 6,7", appareil photo 48 MP, USB-C et autonomie exceptionnelle. État neuf, garantie 1 an.',
    price: 899000,
    originalPrice: 1100000,
    images: ['https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800', 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800'],
    category: 'electronique',
    subcategory: 'Smartphones',
    sellerId: 'seller1',
    sellerName: 'TechStore Bénin',
    sellerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=techstore',
    location: 'Cotonou, Bénin',
    rating: 4.9,
    reviewCount: 127,
    inStock: true,
    isFeatured: true,
    isNew: true,
    tags: ['Apple', 'Smartphone', 'Premium', 'Neuf'],
    createdAt: '2024-01-15',
  },
  {
    id: '2',
    name: 'MacBook Air M2 13" 8Go/256Go Minuit',
    description: 'Ordinateur portable ultra-fin avec puce Apple M2, écran Liquid Retina 13,6", 18h d\'autonomie, silencieux sans ventilateur. Parfait pour travail et études.',
    price: 749000,
    originalPrice: 899000,
    images: ['https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800', 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800'],
    category: 'electronique',
    subcategory: 'Ordinateurs',
    sellerId: 'seller1',
    sellerName: 'TechStore Bénin',
    sellerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=techstore',
    location: 'Cotonou, Bénin',
    rating: 4.8,
    reviewCount: 89,
    inStock: true,
    isFeatured: true,
    isNew: false,
    tags: ['Apple', 'MacBook', 'M2', 'Ultraportable'],
    createdAt: '2024-01-10',
  },
  {
    id: '3',
    name: 'Robe Africaine Wax Premium - Modèle "Abomey"',
    description: 'Robe longue en wax 100% coton, motifs traditionnels béninois revisités. Coupe évasée flatteuse, manches 3/4, ceinture assortie. Fabriquée au Bénin par des artisans locaux.',
    price: 25000,
    originalPrice: 35000,
    images: ['https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800', 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800'],
    category: 'mode',
    subcategory: 'Femme',
    sellerId: 'seller2',
    sellerName: 'AfroChic Mode',
    sellerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=afrochic',
    location: 'Porto-Novo, Bénin',
    rating: 4.7,
    reviewCount: 56,
    inStock: true,
    isFeatured: true,
    isNew: true,
    tags: ['Wax', 'Artisanal', 'Bénin', 'Coton', 'Éthique'],
    createdAt: '2024-01-20',
  },
  {
    id: '4',
    name: 'Canapé d\'Angle Convertible Velours Gris',
    description: 'Grand canapé d\'angle 5 places en velours doux, convertible en lit, coffre de rangement intégré. Structure bois massif, assise mousse haute densité. Livraison gratuite à Cotonou.',
    price: 285000,
    originalPrice: 350000,
    images: ['https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800', 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800'],
    category: 'maison',
    subcategory: 'Meubles',
    sellerId: 'seller3',
    sellerName: 'Mobilier Plus',
    sellerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=mobilier',
    location: 'Cotonou, Bénin',
    rating: 4.5,
    reviewCount: 34,
    inStock: true,
    isFeatured: false,
    isNew: true,
    tags: ['Canapé', 'Convertible', 'Velours', 'Rangement', 'Livraison gratuite'],
    createdAt: '2024-01-18',
  },
  {
    id: '5',
    name: 'Sérum Visage Vitamine C + Acide Hyaluronique 30ml',
    description: 'Sérum anti-âge puissant éclaircissant et hydratant. 20% Vitamine C stabilisée, acide hyaluronique multi-poids moléculaire. Convient peaux sensibles. Fabriqué en France.',
    price: 18500,
    originalPrice: 25000,
    images: ['https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800', 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=800'],
    category: 'beaute',
    subcategory: 'Soins',
    sellerId: 'seller4',
    sellerName: 'Beauté Naturelle',
    sellerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=beaute',
    location: 'Abidjan, Côte d\'Ivoire',
    rating: 4.6,
    reviewCount: 78,
    inStock: true,
    isFeatured: true,
    isNew: false,
    tags: ['Vitamine C', 'Anti-âge', 'Hydratant', 'Naturel', 'France'],
    createdAt: '2024-01-12',
  },
  {
    id: '6',
    name: 'Vélo Électrique Pliable 250W Autonomie 50km',
    description: 'Vélo à assistance électrique pliable, cadre aluminium, batterie 36V 10Ah, 3 modes d\'assistance, écran LCD, freins à disque. Idéal trajet domicile-travail. Garantie 2 ans.',
    price: 320000,
    originalPrice: 380000,
    images: ['https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=800', 'https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?w=800'],
    category: 'sport',
    subcategory: 'Équipement',
    sellerId: 'seller5',
    sellerName: 'EcoMobilité',
    sellerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ecomobilite',
    location: 'Lomé, Togo',
    rating: 4.4,
    reviewCount: 23,
    inStock: true,
    isFeatured: false,
    isNew: true,
    tags: ['Électrique', 'Pliable', 'Écologique', 'Urbain', 'Garantie 2 ans'],
    createdAt: '2024-01-22',
  },
  {
    id: '7',
    name: 'Formation Complète Développement Web Full-Stack',
    description: 'Cours vidéo 80h+ : HTML/CSS, JavaScript, React, Node.js, MongoDB, Git, Déploiement. Projets réels, certificat, support Discord, mises à jour à vie. Accès immédiat.',
    price: 45000,
    originalPrice: 75000,
    images: ['https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800', 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800'],
    category: 'services',
    subcategory: 'Formation',
    sellerId: 'seller6',
    sellerName: 'CodeAcademy Africa',
    sellerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=codeacademy',
    location: 'En ligne (Afrique)',
    rating: 4.9,
    reviewCount: 312,
    inStock: true,
    isFeatured: true,
    isNew: false,
    tags: ['Formation', 'Développement', 'Full-Stack', 'Certificat', 'À vie'],
    createdAt: '2024-01-08',
  },
  {
    id: '8',
    name: 'Samsung Galaxy S24 Ultra 512Go Titanium Gray',
    description: 'Flagship Android avec S Pen intégré, écran Dynamic AMOLED 2X 6,8", Snapdragon 8 Gen 3, appareil photo 200 MP, IA Galaxy AI, 7 ans mises à jour. Neuf sous blister.',
    price: 920000,
    originalPrice: 1050000,
    images: ['https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=800', 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800'],
    category: 'electronique',
    subcategory: 'Smartphones',
    sellerId: 'seller1',
    sellerName: 'TechStore Bénin',
    sellerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=techstore',
    location: 'Cotonou, Bénin',
    rating: 4.8,
    reviewCount: 94,
    inStock: true,
    isFeatured: true,
    isNew: true,
    tags: ['Samsung', 'Galaxy', 'S Pen', 'IA', 'Premium'],
    createdAt: '2024-01-16',
  },
  {
    id: '9',
    name: 'Bague Artisanale Argent 925 & Pierre de Lune',
    description: 'Bague faite main par artisans bijoutiers de Ouidah. Argent 925 rhodié, pierre de lune naturelle cabochon 8mm, motifs vodoun traditionnels. Pièce unique, livrée en écrin.',
    price: 42000,
    originalPrice: 55000,
    images: ['https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800', 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800'],
    category: 'mode',
    subcategory: 'Accessoires',
    sellerId: 'seller7',
    sellerName: 'Artisanat Ouidah',
    sellerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=artisanao',
    location: 'Ouidah, Bénin',
    rating: 4.9,
    reviewCount: 18,
    inStock: true,
    isFeatured: false,
    isNew: true,
    tags: ['Artisanal', 'Argent 925', 'Pierre de Lune', 'Ouidah', 'Unique'],
    createdAt: '2024-01-21',
  },
  {
    id: '10',
    name: 'Robot Aspirateur Laveur Laser Mapping',
    description: 'Aspirateur robot intelligent navigation laser LDS, aspiration 4000 Pa, serpillière vibrante, station auto-vidange 60 jours, application mobile, compatibilité Alexa/Google Home.',
    price: 185000,
    originalPrice: 249000,
    images: ['https://images.unsplash.com/photo-1558002038-1055907df827?w=800', 'https://images.unsplash.com/photo-1589656966872-3b511a0c4ac8?w=800'],
    category: 'maison',
    subcategory: 'Électroménager',
    sellerId: 'seller3',
    sellerName: 'Mobilier Plus',
    sellerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=mobilier',
    location: 'Cotonou, Bénin',
    rating: 4.6,
    reviewCount: 45,
    inStock: true,
    isFeatured: false,
    isNew: false,
    tags: ['Robot', 'Aspirateur', 'Laveur', 'Laser', 'Auto-vidange'],
    createdAt: '2024-01-09',
  },
];

// Fonctions utilitaires
export const getProductsByCategory = (categoryId: string) => {
  return products.filter(p => p.category === categoryId);
};

export const getProductsBySeller = (sellerId: string) => {
  return products.filter(p => p.sellerId === sellerId);
};

export const getFeaturedProducts = () => {
  return products.filter(p => p.isFeatured);
};

export const getNewProducts = () => {
  return products.filter(p => p.isNew);
};

export const searchProducts = (query: string) => {
  const lowerQuery = query.toLowerCase();
  return products.filter(p =>
    p.name.toLowerCase().includes(lowerQuery) ||
    p.description.toLowerCase().includes(lowerQuery) ||
    p.tags.some(t => t.toLowerCase().includes(lowerQuery)) ||
    p.category.toLowerCase().includes(lowerQuery)
  );
};

export const getProductById = (id: string) => {
  return products.find(p => p.id === id);
};

export const getRelatedProducts = (productId: string, category: string, limit = 4) => {
  return products
    .filter(p => p.id !== productId && p.category === category)
    .slice(0, limit);
};