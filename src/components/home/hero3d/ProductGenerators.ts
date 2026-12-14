import * as THREE from 'three';

export interface ProductData {
  id: string;
  name: string;
  category: string;
  price: string;
  rating: number;
  badge: string;
  origin: string;
}

export const PRODUCTS_CATALOG: ProductData[] = [
  {
    id: 'prod-phone',
    name: 'Smartphone Pro 5G Ultra',
    category: 'High-Tech & Téléphonie',
    price: '249 000 FCFA',
    rating: 4.9,
    badge: 'Best-Seller',
    origin: 'Cotonou Express',
  },
  {
    id: 'prod-laptop',
    name: 'Ultrabook Pro 16" M-Chip',
    category: 'Informatique & Bureau',
    price: '580 000 FCFA',
    rating: 4.95,
    badge: 'Garanti 2 ans',
    origin: 'Boutique Tech Bénin',
  },
  {
    id: 'prod-headphones',
    name: 'Casque Audio Studio Sans Fil',
    category: 'Audio & Accessoires',
    price: '48 500 FCFA',
    rating: 4.8,
    badge: 'Son Hi-Res',
    origin: 'Lomé - Cotonou',
  },
  {
    id: 'prod-watch',
    name: 'Montre Chronographe Automatique',
    category: 'Horlogerie & Luxe',
    price: '95 000 FCFA',
    rating: 4.85,
    badge: 'Édition Royale',
    origin: 'Porto-Novo',
  },
  {
    id: 'prod-sneaker',
    name: 'Sneakers Running Aéro-Pulse',
    category: 'Mode & Chaussures',
    price: '36 000 FCFA',
    rating: 4.75,
    badge: 'Tendance 2026',
    origin: 'Abidjan Mode',
  },
  {
    id: 'prod-bag',
    name: 'Sac à Main Cuir Prestige',
    category: 'Maroquinerie & Mode',
    price: '64 000 FCFA',
    rating: 4.9,
    badge: 'Cuir Véritable',
    origin: 'Artisans Dakar & Bénin',
  },
  {
    id: 'prod-perfume',
    name: 'Parfum Sublime "Ébène & Ambre"',
    category: 'Beauté & Cosmétiques',
    price: '42 000 FCFA',
    rating: 4.92,
    badge: 'Fragrance Unique',
    origin: 'Cotonou Cosmétique',
  },
  {
    id: 'prod-tv',
    name: 'Smart TV 4K Ultra Slim 55"',
    category: 'Électroménager & TV',
    price: '315 000 FCFA',
    rating: 4.88,
    badge: 'Livraison Gratuite',
    origin: 'Dépôt Central Calavi',
  },
  {
    id: 'prod-chair',
    name: 'Fauteuil Salon Design Contemporain',
    category: 'Maison & Décoration',
    price: '110 000 FCFA',
    rating: 4.8,
    badge: 'Fait Main',
    origin: 'Atelier Bohicon',
  },
  {
    id: 'prod-coffee',
    name: 'Machine Espresso Barista Pro',
    category: 'Petit Électroménager',
    price: '78 000 FCFA',
    rating: 4.7,
    badge: 'Café Bio Bénin',
    origin: 'Cotonou',
  },
];

/**
 * Creates high-res canvas textures for realistic display screens and product faces
 */
function createScreenTexture(title: string, subtitle: string, price: string, accentColor: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Background gradient
    const grad = ctx.createLinearGradient(0, 0, 512, 1024);
    grad.addColorStop(0, '#0F172A');
    grad.addColorStop(0.5, '#1E293B');
    grad.addColorStop(1, '#0B132B');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 1024);

    // Glowing subtle aura
    const aura = ctx.createRadialGradient(256, 350, 10, 256, 350, 300);
    aura.addColorStop(0, accentColor + '66');
    aura.addColorStop(1, 'transparent');
    ctx.fillStyle = aura;
    ctx.fillRect(0, 0, 512, 1024);

    // Status bar
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText('09:41', 40, 60);
    ctx.fillStyle = '#94A3B8';
    ctx.font = '20px sans-serif';
    ctx.fillText('5G  100%', 380, 60);

    // Top Brand Pill
    ctx.fillStyle = 'rgba(37, 99, 235, 0.4)';
    ctx.beginPath();
    ctx.roundRect(40, 100, 432, 60, 16);
    ctx.fill();
    ctx.strokeStyle = '#3B82F6';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#60A5FA';
    ctx.font = 'bold 22px sans-serif';
    ctx.fillText('BAFCO PLUS • Bénin & Afrique', 60, 138);

    // Dynamic product display card
    ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.beginPath();
    ctx.roundRect(40, 190, 432, 520, 24);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Graphic icon circle
    ctx.fillStyle = accentColor;
    ctx.beginPath();
    ctx.arc(256, 350, 90, 0, Math.PI * 2);
    ctx.fill();

    // Graphic logo inside circle
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 64px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('B+', 256, 372);

    // Product Title
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 32px sans-serif';
    ctx.fillText(title, 256, 520);

    // Subtitle
    ctx.fillStyle = '#94A3B8';
    ctx.font = '22px sans-serif';
    ctx.fillText(subtitle, 256, 560);

    // Price Pill
    ctx.fillStyle = '#10B981';
    ctx.beginPath();
    ctx.roundRect(100, 600, 312, 64, 32);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 30px sans-serif';
    ctx.fillText(price, 256, 644);

    // Bottom Navigation Bar
    ctx.fillStyle = 'rgba(15, 23, 42, 0.8)';
    ctx.fillRect(0, 920, 512, 104);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.strokeRect(0, 920, 512, 1);

    // Action button
    ctx.fillStyle = '#2563EB';
    ctx.beginPath();
    ctx.roundRect(40, 750, 432, 70, 18);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 26px sans-serif';
    ctx.fillText('Commander en 1 Clic', 256, 794);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/**
 * Creates Watch dial face texture
 */
function createWatchDialTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#0B132B';
    ctx.beginPath();
    ctx.arc(256, 256, 250, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = 8;
    ctx.strokeStyle = '#D4AF37'; // Gold bezel ring
    ctx.stroke();

    // Hour ticks
    ctx.save();
    ctx.translate(256, 256);
    for (let i = 0; i < 12; i++) {
      ctx.rotate((Math.PI * 2) / 12);
      ctx.fillStyle = i % 3 === 0 ? '#F59E0B' : '#E2E8F0';
      ctx.fillRect(-3, -230, 6, i % 3 === 0 ? 28 : 16);
    }
    ctx.restore();

    // Logo
    ctx.fillStyle = '#38BDF8';
    ctx.font = 'bold 24px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('BAFCO PLUS', 256, 170);

    ctx.fillStyle = '#94A3B8';
    ctx.font = '16px sans-serif';
    ctx.fillText('CHRONOMETRE', 256, 195);
    ctx.fillText('COTONOU', 256, 340);

    // Sub-dials
    ctx.strokeStyle = 'rgba(212, 175, 55, 0.5)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(180, 270, 35, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(332, 270, 35, 0, Math.PI * 2);
    ctx.stroke();

    // Hands
    ctx.save();
    ctx.translate(256, 256);
    // Hour hand
    ctx.rotate(0.8);
    ctx.fillStyle = '#F8FAFC';
    ctx.fillRect(-4, -120, 8, 120);
    // Minute hand
    ctx.rotate(1.2);
    ctx.fillStyle = '#94A3B8';
    ctx.fillRect(-3, -170, 6, 170);
    // Seconds hand (gold)
    ctx.rotate(1.5);
    ctx.fillStyle = '#EF4444';
    ctx.fillRect(-1.5, -200, 3, 230);
    // Center cap
    ctx.fillStyle = '#D4AF37';
    ctx.beginPath();
    ctx.arc(0, 0, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/**
 * Creates Laptop Display Texture
 */
function createLaptopScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 640;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Dark sleek gradient
    const grad = ctx.createLinearGradient(0, 0, 1024, 640);
    grad.addColorStop(0, '#0F172A');
    grad.addColorStop(1, '#1E293B');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1024, 640);

    // Sidebar
    ctx.fillStyle = '#0B132B';
    ctx.fillRect(0, 0, 220, 640);
    ctx.fillStyle = '#3B82F6';
    ctx.font = 'bold 28px sans-serif';
    ctx.fillText('BAFCO +', 30, 60);

    ctx.fillStyle = '#94A3B8';
    ctx.font = '18px sans-serif';
    ctx.fillText('Tableau de Bord', 30, 130);
    ctx.fillText('Mes Produits', 30, 180);
    ctx.fillText('Commandes', 30, 230);
    ctx.fillText('Statistiques', 30, 280);
    ctx.fillText('Paiements MoMo', 30, 330);

    // Top Header
    ctx.fillStyle = '#1E293B';
    ctx.fillRect(220, 0, 804, 80);
    ctx.fillStyle = '#F8FAFC';
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText('Espace Vendeur Pro - Cotonou Hub', 260, 50);

    // Stats Cards
    const colors = ['#2563EB', '#10B981', '#8B5CF6'];
    const titles = ['Ventes du Jour', 'Commandes Livrées', 'Solde Disponible'];
    const values = ['428 500 FCFA', '34 Colis', '1 890 000 FCFA'];

    for (let i = 0; i < 3; i++) {
      const x = 260 + i * 250;
      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.roundRect(x, 110, 230, 130, 14);
      ctx.fill();
      ctx.strokeStyle = colors[i];
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = '#94A3B8';
      ctx.font = '16px sans-serif';
      ctx.fillText(titles[i], x + 20, 145);

      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 22px sans-serif';
      ctx.fillText(values[i], x + 20, 195);
    }

    // Chart representation
    ctx.fillStyle = '#0F172A';
    ctx.beginPath();
    ctx.roundRect(260, 270, 730, 330, 16);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.stroke();

    ctx.fillStyle = '#F8FAFC';
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText('Évolution des commandes au Bénin & Afrique de l\'Ouest', 290, 310);

    // Dynamic wave chart
    ctx.beginPath();
    ctx.moveTo(290, 520);
    ctx.bezierCurveTo(400, 420, 550, 480, 680, 390);
    ctx.bezierCurveTo(780, 340, 880, 410, 950, 360);
    ctx.strokeStyle = '#38BDF8';
    ctx.lineWidth = 4;
    ctx.stroke();

    // Points on chart
    const pts = [
      [290, 520],
      [420, 440],
      [580, 460],
      [680, 390],
      [800, 350],
      [950, 360],
    ];
    pts.forEach(([px, py]) => {
      ctx.fillStyle = '#F59E0B';
      ctx.beginPath();
      ctx.arc(px, py, 6, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

// ==========================================
// 3D PRODUCT BUILDERS
// ==========================================

export function createSmartphoneMesh(): THREE.Group {
  const group = new THREE.Group();

  // Phone body (chassis)
  const bodyGeo = new THREE.BoxGeometry(1.6, 3.2, 0.16);
  const bodyMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    metalness: 0.85,
    roughness: 0.2,
  });
  const body = new THREE.Mesh(bodyGeo, bodyMat);
  group.add(body);

  // Metallic rim / edge border
  const rimGeo = new THREE.BoxGeometry(1.64, 3.24, 0.14);
  const rimMat = new THREE.MeshStandardMaterial({
    color: 0x3b82f6,
    metalness: 0.95,
    roughness: 0.1,
    emissive: 0x1d4ed8,
    emissiveIntensity: 0.25,
  });
  const rim = new THREE.Mesh(rimGeo, rimMat);
  group.add(rim);

  // Front Screen with crisp texture
  const screenGeo = new THREE.PlaneGeometry(1.5, 3.08);
  const screenTex = createScreenTexture('Smartphone 5G', 'Pro Dual SIM', '249 000 F', '#3B82F6');
  const screenMat = new THREE.MeshBasicMaterial({
    map: screenTex,
  });
  const screen = new THREE.Mesh(screenGeo, screenMat);
  screen.position.z = 0.085;
  group.add(screen);

  // Camera Island on back
  const camBumpGeo = new THREE.BoxGeometry(0.65, 0.65, 0.08);
  const camBumpMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    metalness: 0.9,
    roughness: 0.2,
  });
  const camBump = new THREE.Mesh(camBumpGeo, camBumpMat);
  camBump.position.set(-0.35, 1.05, -0.11);
  group.add(camBump);

  // Triple Camera Lenses
  const lensGeo = new THREE.CylinderGeometry(0.1, 0.1, 0.06, 16);
  lensGeo.rotateX(Math.PI / 2);
  const lensMat = new THREE.MeshStandardMaterial({
    color: 0x0284c7,
    metalness: 0.9,
    roughness: 0.1,
  });

  const lens1 = new THREE.Mesh(lensGeo, lensMat);
  lens1.position.set(-0.45, 1.15, -0.15);
  const lens2 = new THREE.Mesh(lensGeo, lensMat);
  lens2.position.set(-0.25, 1.15, -0.15);
  const lens3 = new THREE.Mesh(lensGeo, lensMat);
  lens3.position.set(-0.35, 0.95, -0.15);

  group.add(lens1, lens2, lens3);

  return group;
}

export function createLaptopMesh(): THREE.Group {
  const group = new THREE.Group();

  // Bottom Base
  const baseGeo = new THREE.BoxGeometry(3.0, 0.1, 2.0);
  const alumMat = new THREE.MeshStandardMaterial({
    color: 0x94a3b8,
    metalness: 0.8,
    roughness: 0.25,
  });
  const base = new THREE.Mesh(baseGeo, alumMat);
  group.add(base);

  // Keyboard deck
  const kbGeo = new THREE.BoxGeometry(2.6, 0.02, 1.1);
  const kbMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    metalness: 0.4,
    roughness: 0.6,
  });
  const kb = new THREE.Mesh(kbGeo, kbMat);
  kb.position.set(0, 0.06, -0.25);
  group.add(kb);

  // Trackpad
  const tpGeo = new THREE.BoxGeometry(1.0, 0.015, 0.6);
  const tpMat = new THREE.MeshStandardMaterial({
    color: 0xcbd5e1,
    metalness: 0.6,
    roughness: 0.3,
  });
  const tp = new THREE.Mesh(tpGeo, tpMat);
  tp.position.set(0, 0.06, 0.6);
  group.add(tp);

  // Screen Lid (Angled at 115 degrees)
  const screenGroup = new THREE.Group();
  screenGroup.position.set(0, 0.05, -1.0);
  screenGroup.rotation.x = -Math.PI * 0.28; // tilted open

  // Screen Back Lid
  const lidGeo = new THREE.BoxGeometry(3.0, 2.0, 0.08);
  const lid = new THREE.Mesh(lidGeo, alumMat);
  lid.position.set(0, 1.0, 0);
  screenGroup.add(lid);

  // Screen display front
  const screenGeo = new THREE.PlaneGeometry(2.84, 1.84);
  const screenTex = createLaptopScreenTexture();
  const screenMat = new THREE.MeshBasicMaterial({ map: screenTex });
  const display = new THREE.Mesh(screenGeo, screenMat);
  display.position.set(0, 1.0, 0.045);
  screenGroup.add(display);

  group.add(screenGroup);
  group.scale.set(0.85, 0.85, 0.85);
  return group;
}

export function createHeadphonesMesh(): THREE.Group {
  const group = new THREE.Group();

  // Headband (Curved Torus Arc)
  const arcGeo = new THREE.TorusGeometry(1.2, 0.1, 16, 40, Math.PI);
  const bandMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    metalness: 0.8,
    roughness: 0.3,
  });
  const band = new THREE.Mesh(arcGeo, bandMat);
  band.rotation.z = Math.PI;
  band.position.y = 0.3;
  group.add(band);

  // Metallic cushion padding top
  const padGeo = new THREE.TorusGeometry(1.18, 0.08, 16, 24, Math.PI * 0.7);
  const padMat = new THREE.MeshStandardMaterial({
    color: 0x2563eb,
    roughness: 0.8,
  });
  const pad = new THREE.Mesh(padGeo, padMat);
  pad.rotation.z = Math.PI * 1.15;
  pad.position.y = 0.32;
  group.add(pad);

  // Earcups (Left & Right)
  const cupGeo = new THREE.CylinderGeometry(0.48, 0.48, 0.3, 32);
  cupGeo.rotateZ(Math.PI / 2);

  const cushionGeo = new THREE.CylinderGeometry(0.52, 0.52, 0.18, 32);
  cushionGeo.rotateZ(Math.PI / 2);

  const ringGeo = new THREE.TorusGeometry(0.46, 0.03, 16, 32);
  ringGeo.rotateY(Math.PI / 2);
  const ringMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.8,
  });

  [-1.2, 1.2].forEach((xPos, idx) => {
    // Cup
    const cup = new THREE.Mesh(cupGeo, bandMat);
    cup.position.set(xPos, 0.25, 0);
    // Foam Cushion
    const cushion = new THREE.Mesh(cushionGeo, padMat);
    cushion.position.set(xPos + (idx === 0 ? 0.15 : -0.15), 0.25, 0);
    // Glowing LED Ring
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.position.set(xPos + (idx === 0 ? -0.14 : 0.14), 0.25, 0);

    group.add(cup, cushion, ring);
  });

  return group;
}

export function createWatchMesh(): THREE.Group {
  const group = new THREE.Group();

  // Watch Casing
  const caseGeo = new THREE.CylinderGeometry(0.9, 0.9, 0.22, 32);
  const caseMat = new THREE.MeshStandardMaterial({
    color: 0xd4af37, // Gold
    metalness: 0.9,
    roughness: 0.15,
  });
  const casing = new THREE.Mesh(caseGeo, caseMat);
  casing.rotation.x = Math.PI / 2;
  group.add(casing);

  // Dial Face Front
  const dialGeo = new THREE.CircleGeometry(0.82, 32);
  const dialTex = createWatchDialTexture();
  const dialMat = new THREE.MeshBasicMaterial({ map: dialTex });
  const dial = new THREE.Mesh(dialGeo, dialMat);
  dial.position.z = 0.12;
  group.add(dial);

  // Side Crown button
  const crownGeo = new THREE.CylinderGeometry(0.12, 0.12, 0.15, 16);
  crownGeo.rotateZ(Math.PI / 2);
  const crown = new THREE.Mesh(crownGeo, caseMat);
  crown.position.set(0.96, 0, 0);
  group.add(crown);

  // Watch Straps (Top and Bottom)
  const strapMat = new THREE.MeshStandardMaterial({
    color: 0x1e3a8a, // Navy Blue Leather
    roughness: 0.7,
  });
  const topStrapGeo = new THREE.BoxGeometry(0.65, 1.2, 0.1);
  const topStrap = new THREE.Mesh(topStrapGeo, strapMat);
  topStrap.position.set(0, 1.25, 0);

  const btmStrapGeo = new THREE.BoxGeometry(0.65, 1.2, 0.1);
  const btmStrap = new THREE.Mesh(btmStrapGeo, strapMat);
  btmStrap.position.set(0, -1.25, 0);

  group.add(topStrap, btmStrap);
  return group;
}

export function createSneakerMesh(): THREE.Group {
  const group = new THREE.Group();

  // White rubber Sole
  const soleGeo = new THREE.BoxGeometry(1.1, 0.35, 2.6);
  const soleMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.4,
  });
  const sole = new THREE.Mesh(soleGeo, soleMat);
  sole.position.y = -0.4;
  group.add(sole);

  // Upper Body
  const upperGeo = new THREE.BoxGeometry(1.05, 0.75, 2.2);
  const upperMat = new THREE.MeshStandardMaterial({
    color: 0x2563eb, // Royal Blue
    roughness: 0.3,
  });
  const upper = new THREE.Mesh(upperGeo, upperMat);
  upper.position.set(0, 0.05, -0.15);
  group.add(upper);

  // Ankle collar
  const collarGeo = new THREE.CylinderGeometry(0.48, 0.52, 0.6, 24);
  collarGeo.rotateX(0.2);
  const collarMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    roughness: 0.6,
  });
  const collar = new THREE.Mesh(collarGeo, collarMat);
  collar.position.set(0, 0.55, -0.55);
  group.add(collar);

  // Dynamic Nike/African swoop stripe
  const stripeGeo = new THREE.BoxGeometry(1.12, 0.15, 1.6);
  const stripeMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b, // Amber Gold
    metalness: 0.6,
    roughness: 0.2,
  });
  const stripe = new THREE.Mesh(stripeGeo, stripeMat);
  stripe.position.set(0, 0.05, -0.1);
  stripe.rotation.x = -0.15;
  group.add(stripe);

  group.scale.set(0.9, 0.9, 0.9);
  return group;
}

export function createHandbagMesh(): THREE.Group {
  const group = new THREE.Group();

  // Main Bag Body (Trapezoidal rounded box)
  const bagGeo = new THREE.BoxGeometry(2.0, 1.6, 0.9);
  const leatherMat = new THREE.MeshStandardMaterial({
    color: 0x854d0e, // Rich Caramel Leather
    roughness: 0.45,
    metalness: 0.1,
  });
  const bag = new THREE.Mesh(bagGeo, leatherMat);
  group.add(bag);

  // Gold Clasp Hardware
  const claspGeo = new THREE.BoxGeometry(0.35, 0.25, 0.95);
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xd4af37,
    metalness: 0.95,
    roughness: 0.1,
  });
  const clasp = new THREE.Mesh(claspGeo, goldMat);
  clasp.position.set(0, 0.2, 0);
  group.add(clasp);

  // Curved Handle
  const handleGeo = new THREE.TorusGeometry(0.65, 0.08, 16, 32, Math.PI);
  const handle = new THREE.Mesh(handleGeo, leatherMat);
  handle.position.set(0, 1.05, 0);
  group.add(handle);

  return group;
}

export function createPerfumeMesh(): THREE.Group {
  const group = new THREE.Group();

  // Crystal Flacon Body (Glass bottle)
  const bottleGeo = new THREE.CylinderGeometry(0.65, 0.75, 1.5, 8);
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0x93c5fd,
    transmission: 0.9,
    opacity: 1,
    transparent: true,
    roughness: 0.05,
    ior: 1.5,
    reflectivity: 0.9,
  });
  const bottle = new THREE.Mesh(bottleGeo, glassMat);
  group.add(bottle);

  // Inner golden fragrance liquid
  const liquidGeo = new THREE.CylinderGeometry(0.55, 0.65, 1.2, 8);
  const liquidMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    roughness: 0.2,
    metalness: 0.3,
  });
  const liquid = new THREE.Mesh(liquidGeo, liquidMat);
  liquid.position.y = -0.1;
  group.add(liquid);

  // Golden Collar & Atomizer Cap
  const neckGeo = new THREE.CylinderGeometry(0.25, 0.25, 0.25, 16);
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xd4af37,
    metalness: 0.95,
    roughness: 0.1,
  });
  const neck = new THREE.Mesh(neckGeo, goldMat);
  neck.position.y = 0.88;

  const capGeo = new THREE.BoxGeometry(0.5, 0.55, 0.5);
  const cap = new THREE.Mesh(capGeo, goldMat);
  cap.position.y = 1.25;

  group.add(neck, cap);
  return group;
}

export function createSmartTVMesh(): THREE.Group {
  const group = new THREE.Group();

  // TV Screen Frame
  const tvFrameGeo = new THREE.BoxGeometry(3.6, 2.2, 0.08);
  const tvMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    metalness: 0.8,
    roughness: 0.2,
  });
  const tvFrame = new THREE.Mesh(tvFrameGeo, tvMat);
  group.add(tvFrame);

  // Screen with 4K vibrant banner
  const screenGeo = new THREE.PlaneGeometry(3.48, 2.08);
  const screenTex = createScreenTexture('Smart TV 4K', 'Cinéma Panafricain', '315 000 F', '#10B981');
  const screenMat = new THREE.MeshBasicMaterial({ map: screenTex });
  const screen = new THREE.Mesh(screenGeo, screenMat);
  screen.position.z = 0.045;
  group.add(screen);

  // Slim metallic base stand
  const standPoleGeo = new THREE.CylinderGeometry(0.08, 0.08, 0.5, 16);
  const standBaseGeo = new THREE.BoxGeometry(1.6, 0.05, 0.7);
  const standMat = new THREE.MeshStandardMaterial({
    color: 0x94a3b8,
    metalness: 0.9,
    roughness: 0.1,
  });
  const pole = new THREE.Mesh(standPoleGeo, standMat);
  pole.position.set(0, -1.25, 0);
  const standBase = new THREE.Mesh(standBaseGeo, standMat);
  standBase.position.set(0, -1.5, 0);

  group.add(pole, standBase);
  group.scale.set(0.8, 0.8, 0.8);
  return group;
}

export function createChairMesh(): THREE.Group {
  const group = new THREE.Group();

  // Chair Cushion Seat
  const seatGeo = new THREE.CylinderGeometry(0.9, 0.85, 0.25, 24);
  const fabricMat = new THREE.MeshStandardMaterial({
    color: 0x0284c7, // Vibrant Cyan-Blue Fabric
    roughness: 0.85,
  });
  const seat = new THREE.Mesh(seatGeo, fabricMat);
  group.add(seat);

  // Curved Backrest
  const backGeo = new THREE.TorusGeometry(0.85, 0.2, 16, 24, Math.PI);
  const back = new THREE.Mesh(backGeo, fabricMat);
  back.rotation.x = Math.PI / 2;
  back.position.set(0, 0.6, -0.2);
  group.add(back);

  // Wooden Tapered Legs
  const legGeo = new THREE.CylinderGeometry(0.05, 0.03, 1.2, 16);
  const woodMat = new THREE.MeshStandardMaterial({
    color: 0x78350f, // Warm Teak Wood
    roughness: 0.6,
  });

  const angles = [
    [0.55, -0.6, 0.5],
    [-0.55, -0.6, 0.5],
    [0.55, -0.6, -0.5],
    [-0.55, -0.6, -0.5],
  ];

  angles.forEach(([x, y, z]) => {
    const leg = new THREE.Mesh(legGeo, woodMat);
    leg.position.set(x, y, z);
    leg.rotation.z = x > 0 ? -0.15 : 0.15;
    leg.rotation.x = z > 0 ? 0.15 : -0.15;
    group.add(leg);
  });

  return group;
}

export function createCoffeeMachineMesh(): THREE.Group {
  const group = new THREE.Group();

  // Main Machine Block
  const bodyGeo = new THREE.BoxGeometry(1.4, 2.0, 1.4);
  const bodyMat = new THREE.MeshStandardMaterial({
    color: 0x334155,
    metalness: 0.8,
    roughness: 0.25,
  });
  const body = new THREE.Mesh(bodyGeo, bodyMat);
  group.add(body);

  // Chrome Faceplate & Drip Tray
  const chromeMat = new THREE.MeshStandardMaterial({
    color: 0xf1f5f9,
    metalness: 0.95,
    roughness: 0.1,
  });
  const trayGeo = new THREE.BoxGeometry(1.2, 0.15, 0.8);
  const tray = new THREE.Mesh(trayGeo, chromeMat);
  tray.position.set(0, -0.85, 0.7);
  group.add(tray);

  // Portafilter Handle
  const filterGeo = new THREE.CylinderGeometry(0.3, 0.3, 0.2, 16);
  const filter = new THREE.Mesh(filterGeo, chromeMat);
  filter.position.set(0, 0.1, 0.75);

  const handleGeo = new THREE.CylinderGeometry(0.07, 0.07, 0.9, 16);
  handleGeo.rotateX(Math.PI / 2);
  const handleMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.5 });
  const handle = new THREE.Mesh(handleGeo, handleMat);
  handle.position.set(0, 0.1, 1.2);

  // Pressure Gauge dial
  const gaugeGeo = new THREE.CircleGeometry(0.2, 16);
  const gaugeMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc });
  const gauge = new THREE.Mesh(gaugeGeo, gaugeMat);
  gauge.position.set(0, 0.65, 0.71);

  group.add(filter, handle, gauge);
  return group;
}
