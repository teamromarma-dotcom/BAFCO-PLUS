import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  Search,
  ShoppingBag,
  Store,
  Compass,
  Play,
  Pause,
  Sparkles,
  ChevronRight,
  ShieldCheck,
  Truck,
  CreditCard,
  Layers,
} from 'lucide-react';
import { Logo } from '../ui/Logo';
import type { ProductData } from './hero3d/ProductGenerators';
import {
  PRODUCTS_CATALOG,
  createSmartphoneMesh,
  createLaptopMesh,
  createHeadphonesMesh,
  createWatchMesh,
  createSneakerMesh,
  createHandbagMesh,
  createPerfumeMesh,
  createSmartTVMesh,
  createChairMesh,
  createCoffeeMachineMesh,
} from './hero3d/ProductGenerators';
import { createAfricaNetworkGroup } from './hero3d/AfricaNetwork';

interface FloatingItem {
  data: ProductData;
  group: THREE.Group;
  basePos: THREE.Vector3;
  targetPos: THREE.Vector3;
  rotSpeed: { x: number; y: number; z: number };
  floatSpeed: number;
  floatAmp: number;
  phase: number;
  radius: number;
  angle: number;
  orbitSpeed: number;
}

export function Hero3D() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [selectedProduct, setSelectedProduct] = useState<ProductData | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const animationFrameId = useRef<number | null>(null);
  const isPlayingRef = useRef<boolean>(true);
  isPlayingRef.current = isPlaying;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Check prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setIsPlaying(false);
    }

    // 1. THREE.JS SCENE SETUP
    const width = container.clientWidth;
    const height = container.clientHeight;

    const scene = new THREE.Scene();
    // Deep royal navy / atmospheric background
    scene.background = new THREE.Color(0x060c1d);
    scene.fog = new THREE.FogExp2(0x060c1d, 0.045);

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 9.5);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
      alpha: false,
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;

    container.replaceChildren(renderer.domElement);

    // 2. LIGHTING SETUP
    // Deep ambient light
    const ambientLight = new THREE.AmbientLight(0x1e3a8a, 1.8);
    scene.add(ambientLight);

    // Main key spotlight from top right
    const dirLight1 = new THREE.DirectionalLight(0xffffff, 2.8);
    dirLight1.position.set(6, 8, 7);
    scene.add(dirLight1);

    // Vibrant Cyan rim light from bottom left
    const dirLight2 = new THREE.DirectionalLight(0x38bdf8, 2.2);
    dirLight2.position.set(-7, -5, 4);
    scene.add(dirLight2);

    // Pulsing Gold accent point light
    const goldPointLight = new THREE.PointLight(0xf59e0b, 3.0, 20);
    goldPointLight.position.set(0, 2, 4);
    scene.add(goldPointLight);

    // Royal Blue fill light
    const bluePointLight = new THREE.PointLight(0x1d4ed8, 4.0, 25);
    bluePointLight.position.set(4, -3, 2);
    scene.add(bluePointLight);

    // 3. BACKGROUND AFRICA CONSTELLATION & LOGISTICS NETWORK
    const { group: africaGroup, update: updateAfrica } = createAfricaNetworkGroup();
    scene.add(africaGroup);

    // Background floating dust particles
    const dustCount = 180;
    const dustPositions = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount * 3; i += 3) {
      dustPositions[i] = (Math.random() - 0.5) * 25;
      dustPositions[i + 1] = (Math.random() - 0.5) * 16;
      dustPositions[i + 2] = (Math.random() - 0.5) * 12 - 2;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
    const dustMat = new THREE.PointsMaterial({
      size: 0.05,
      color: 0x60a5fa,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending,
    });
    const dustParticles = new THREE.Points(dustGeo, dustMat);
    scene.add(dustParticles);

    // 4. FLOATING 3D COMMERCIAL PRODUCTS
    const floatingItems: FloatingItem[] = [];
    const productsGroup = new THREE.Group();
    scene.add(productsGroup);

    // Mapping mesh builders to catalog products
    const meshFactories = [
      createSmartphoneMesh,
      createLaptopMesh,
      createHeadphonesMesh,
      createWatchMesh,
      createSneakerMesh,
      createHandbagMesh,
      createPerfumeMesh,
      createSmartTVMesh,
      createChairMesh,
      createCoffeeMachineMesh,
    ];

    // Spatial layout positions in 3D around the center hero text
    // The items frame the center nicely without obscuring the main text
    const orbitPositions: [number, number, number][] = [
      [-3.8, 1.4, 0.4],   // Smartphone (Top-Left)
      [3.7, 1.2, 0.2],    // Laptop (Top-Right)
      [-4.0, -1.2, 0.8],  // Headphones (Mid-Left)
      [3.8, -1.0, 0.6],   // Watch (Mid-Right)
      [-2.6, -2.4, 1.4],  // Sneakers (Bottom-Left)
      [2.5, -2.3, 1.3],   // Handbag (Bottom-Right)
      [-1.8, 2.5, -0.6],  // Perfume (Top-Center-Left)
      [1.9, 2.4, -0.5],   // Smart TV (Top-Center-Right)
      [-4.6, 0.2, -1.2],  // Chair (Far Left)
      [4.6, 0.0, -1.1],   // Coffee Machine (Far Right)
    ];

    meshFactories.forEach((factory, i) => {
      const mesh = factory();
      const pos = orbitPositions[i];
      mesh.position.set(pos[0], pos[1], pos[2]);

      // Attach product metadata to mesh for raycasting
      mesh.userData = {
        productId: PRODUCTS_CATALOG[i].id,
        productData: PRODUCTS_CATALOG[i],
        initialScale: mesh.scale.clone(),
      };

      productsGroup.add(mesh);

      const angle = (i / meshFactories.length) * Math.PI * 2;
      const radius = Math.sqrt(pos[0] * pos[0] + pos[1] * pos[1]);

      floatingItems.push({
        data: PRODUCTS_CATALOG[i],
        group: mesh,
        basePos: new THREE.Vector3(pos[0], pos[1], pos[2]),
        targetPos: new THREE.Vector3(pos[0], pos[1], pos[2]),
        rotSpeed: {
          x: 0.15 + (i % 3) * 0.08,
          y: 0.25 + (i % 4) * 0.06,
          z: 0.1 + (i % 2) * 0.05,
        },
        floatSpeed: 0.8 + (i % 5) * 0.2,
        floatAmp: 0.2 + (i % 3) * 0.08,
        phase: i * 0.9,
        radius,
        angle,
        orbitSpeed: 0.04 + (i % 2) * 0.02,
      });
    });

    // 5. INTERACTION & MOUSE PARALLAX
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const raycaster = new THREE.Raycaster();
    const mouseRay = new THREE.Vector2();

    const onPointerMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const clientX = e.clientX - rect.left;
      const clientY = e.clientY - rect.top;

      mouse.targetX = (clientX / rect.width - 0.5) * 2;
      mouse.targetY = -(clientY / rect.height - 0.5) * 2;

      mouseRay.x = (clientX / rect.width) * 2 - 1;
      mouseRay.y = -(clientY / rect.height) * 2 + 1;
    };

    const onPointerClick = () => {
      raycaster.setFromCamera(mouseRay, camera);
      const intersects = raycaster.intersectObjects(productsGroup.children, true);

      if (intersects.length > 0) {
        // Find ancestor with userData productData
        let obj: THREE.Object3D | null = intersects[0].object;
        while (obj && !obj.userData?.productData && obj.parent !== productsGroup) {
          obj = obj.parent;
        }

        if (obj && obj.userData?.productData) {
          setSelectedProduct(obj.userData.productData);
        }
      }
    };

    window.addEventListener('mousemove', onPointerMove, { passive: true });
    container.addEventListener('click', onPointerClick);

    // 6. RESPONSIVE RESIZE
    const handleResize = () => {
      if (!container) return;
      const newWidth = container.clientWidth;
      const newHeight = container.clientHeight;

      camera.aspect = newWidth / newHeight;
      // Adjust camera distance for smaller mobile screens
      if (newWidth < 640) {
        camera.position.z = 12.5;
      } else if (newWidth < 1024) {
        camera.position.z = 10.5;
      } else {
        camera.position.z = 9.5;
      }
      camera.updateProjectionMatrix();

      renderer.setSize(newWidth, newHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    // 7. ANIMATION LOOP
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId.current = requestAnimationFrame(animate);

      const delta = clock.getDelta();
      const time = clock.getElapsedTime();

      // Smooth mouse damping (Lerp)
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      // Camera parallax tilt
      camera.position.x = mouse.x * 0.65;
      camera.position.y = mouse.y * 0.45;
      camera.lookAt(0, 0, 0);

      // Animate background Africa network
      if (isPlayingRef.current) {
        updateAfrica(time);

        // Slow rotate dust particles
        dustParticles.rotation.y = time * 0.015;
        dustParticles.rotation.x = time * 0.008;

        // Animate each 3D product
        floatingItems.forEach((item) => {
          // 3D Rotations
          item.group.rotation.x += item.rotSpeed.x * delta * 0.8;
          item.group.rotation.y += item.rotSpeed.y * delta * 1.0;
          item.group.rotation.z += item.rotSpeed.z * delta * 0.5;

          // Harmonic floating oscillation
          const floatY = Math.sin(time * item.floatSpeed + item.phase) * item.floatAmp;
          const floatX = Math.cos(time * item.floatSpeed * 0.7 + item.phase) * (item.floatAmp * 0.5);
          const floatZ = Math.sin(time * 0.5 + item.phase) * 0.3;

          item.group.position.x = item.basePos.x + floatX;
          item.group.position.y = item.basePos.y + floatY;
          item.group.position.z = item.basePos.z + floatZ;
        });

        // Orbit gold point light for moving reflections
        goldPointLight.position.x = Math.sin(time * 0.7) * 4.5;
        goldPointLight.position.z = Math.cos(time * 0.7) * 4.5;
        goldPointLight.position.y = Math.sin(time * 0.4) * 2.5;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('click', onPointerClick);
      renderer.dispose();
    };
  }, []);

  return (
    <div className="relative w-full min-h-[92vh] lg:min-h-[95vh] bg-[#060c1d] overflow-hidden flex flex-col justify-between">
      {/* 1. THREE.JS 3D WEBGL CANVAS BACKGROUND */}
      <div
        ref={mountRef}
        className="absolute inset-0 z-0 cursor-grab active:cursor-grabbing pointer-events-auto"
        aria-label="Animation 3D interactive des produits BAFCO PLUS"
      />

      {/* 2. ATMOSPHERIC GRADIENTS & VIGNETTE (Keeps text ultra crisp & readable) */}
      <div className="absolute inset-0 z-1 pointer-events-none bg-gradient-to-b from-[#060c1d]/90 via-[#060c1d]/40 to-[#060c1d]/95" />
      <div className="absolute inset-0 z-1 pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(6,12,29,0.75)_80%)]" />

      {/* 3. HERO CONTENT OVERLAY (Z-Index 10) */}
      <div className="relative z-10 container-main pt-6 pb-8 md:pt-10 md:pb-12 flex-1 flex flex-col justify-center items-center text-center">
        {/* Panafrican Announcement Pill */}
        <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-blue-900/40 border border-blue-500/30 backdrop-blur-md text-blue-200 text-xs sm:text-sm font-medium mb-6 shadow-lg shadow-blue-950/50 animate-fade-in">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
          <span className="font-semibold text-white">Hub Cotonou :</span>
          <span>Le Grand Marché Numérique du Bénin & d'Afrique</span>
          <ChevronRight className="w-4 h-4 text-blue-400 hidden sm:inline" />
        </div>

        {/* Official Brand Logo Presentation */}
        <div className="mb-4">
          <Logo size="lg" light />
        </div>

        {/* Main Hero Headline */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight max-w-4xl leading-[1.15] mb-5">
          Vendez & Achetez{' '}
          <span className="bg-gradient-to-r from-blue-400 via-sky-300 to-emerald-400 bg-clip-text text-transparent">
            sans frontières
          </span>{' '}
          sur la marketplace de référence
        </h1>

        {/* Subtitle */}
        <p className="text-base sm:text-lg lg:text-xl text-slate-300 max-w-2xl mb-8 leading-relaxed font-normal">
          Explorez des milliers de produits de qualité certifiée :{' '}
          <span className="text-white font-medium">Smartphones</span>,{' '}
          <span className="text-white font-medium">Mode & Wax</span>,{' '}
          <span className="text-white font-medium">Électroménager</span>,{' '}
          <span className="text-white font-medium">Cosmétiques</span> et{' '}
          <span className="text-white font-medium">Mobilier</span>. Livraison rapide dans tout le Bénin et en Afrique.
        </p>

        {/* 4. INTERACTIVE SEARCH BAR (Glassmorphism) */}
        <div className="w-full max-w-2xl bg-white/10 backdrop-blur-xl border border-white/20 p-2 sm:p-2.5 rounded-2xl shadow-2xl shadow-blue-950/80 mb-6 transition-all focus-within:border-blue-400 focus-within:ring-2 focus-within:ring-blue-400/20">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (searchQuery.trim()) {
                window.location.href = `/recherche?q=${encodeURIComponent(searchQuery)}`;
              }
            }}
            className="flex flex-col sm:flex-row items-center gap-2"
          >
            {/* Category selector */}
            <div className="w-full sm:w-auto flex-shrink-0">
              <select
                aria-label="Sélectionner une catégorie"
                className="w-full sm:w-auto bg-slate-900/80 text-slate-200 text-xs sm:text-sm font-medium py-2.5 px-3 rounded-xl border border-slate-700/50 focus:outline-none focus:border-blue-500"
                value={activeCategory}
                onChange={(e) => setActiveCategory(e.target.value)}
              >
                <option value="all">Toutes catégories</option>
                <option value="tech">High-Tech & Téléphones</option>
                <option value="fashion">Mode & Chaussures</option>
                <option value="home">Électroménager & Déco</option>
                <option value="beauty">Beauté & Parfums</option>
                <option value="services">Formations & Services</option>
              </select>
            </div>

            {/* Input */}
            <div className="relative flex-1 w-full">
              <Search className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher un iPhone, montre, pagne wax, TV 4K..."
                className="w-full bg-transparent pl-10 pr-4 py-2.5 text-white placeholder-slate-400 text-sm focus:outline-none"
              />
            </div>

            {/* Submit CTA */}
            <button
              type="submit"
              className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-600 text-white font-semibold text-sm shadow-md shadow-blue-600/30 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Rechercher</span>
            </button>
          </form>

          {/* Fast suggestion chips */}
          <div className="hidden sm:flex items-center gap-2 pt-2 px-2 border-t border-white/10 mt-2 text-xs text-slate-300">
            <span className="text-slate-400 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Tendance :
            </span>
            {['Smartphone 5G', 'Montre Prestige', 'Sneakers', 'Parfum', 'Smart TV'].map((item) => (
              <button
                key={item}
                onClick={() => setSearchQuery(item)}
                className="px-2.5 py-0.5 rounded-full bg-white/5 hover:bg-white/15 text-slate-300 hover:text-white transition-colors cursor-pointer"
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* 5. PRIMARY ACTION BUTTONS */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-8">
          <a
            href="/boutiques"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm sm:text-base shadow-xl shadow-blue-600/30 transition-all hover:scale-105 active:scale-95"
          >
            <ShoppingBag className="w-5 h-5" />
            <span>Explorer les Boutiques</span>
          </a>

          <a
            href="/devenir-vendeur"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm sm:text-base shadow-xl shadow-emerald-600/20 transition-all hover:scale-105 active:scale-95"
          >
            <Store className="w-5 h-5" />
            <span>Ouvrir ma Boutique (0 FCFA)</span>
          </a>

          <a
            href="/decouvrir"
            className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 text-slate-200 border border-slate-700 font-semibold text-sm backdrop-blur-md transition-all hover:text-white"
          >
            <Compass className="w-4 h-4 text-sky-400" />
            <span className="hidden sm:inline">Réseau Panafricain</span>
            <span className="sm:hidden">Réseau</span>
          </a>
        </div>

        {/* 6. FLOATING 3D PRODUCT CARD MODAL (When an item is clicked in 3D) */}
        {selectedProduct && (
          <div className="fixed inset-x-4 bottom-8 sm:bottom-12 max-w-md mx-auto z-50 bg-slate-900/95 border-2 border-blue-500/50 backdrop-blur-2xl rounded-2xl p-5 shadow-2xl shadow-blue-900/80 animate-fade-in">
            <div className="flex items-start justify-between gap-4 mb-3">
              <div>
                <span className="inline-block px-2.5 py-0.5 rounded-md bg-blue-600/30 border border-blue-500/40 text-blue-300 text-xs font-semibold mb-1">
                  {selectedProduct.badge}
                </span>
                <h3 className="text-lg font-bold text-white">{selectedProduct.name}</h3>
                <p className="text-xs text-slate-400">{selectedProduct.category} • {selectedProduct.origin}</p>
              </div>
              <button
                onClick={() => setSelectedProduct(null)}
                className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 text-sm font-bold"
              >
                ✕
              </button>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-slate-800">
              <div>
                <span className="text-[10px] uppercase tracking-wider text-slate-400 block">Prix spécial BAFCO</span>
                <span className="text-xl font-black text-emerald-400">{selectedProduct.price}</span>
              </div>
              <a
                href={`/recherche?q=${encodeURIComponent(selectedProduct.name)}`}
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs shadow-md transition-all"
              >
                Voir l'offre complète
              </a>
            </div>
          </div>
        )}
      </div>

      {/* 7. CONTROLS FLOATING BAR (Pause/Play 3D, Info badge) */}
      <div className="relative z-10 container-main pb-4 flex items-center justify-between text-xs text-slate-400">
        <div className="flex items-center gap-2 bg-slate-900/70 border border-slate-800/80 backdrop-blur-md px-3 py-1.5 rounded-full">
          <Layers className="w-3.5 h-3.5 text-blue-400" />
          <span className="hidden sm:inline">Scène 3D Interactive : Cliquez sur un produit pour voir les détails</span>
          <span className="sm:hidden">Touchez les objets 3D</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            aria-label={isPlaying ? 'Mettre en pause l\'animation' : 'Démarrer l\'animation'}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/70 border border-slate-800/80 backdrop-blur-md text-slate-300 hover:text-white hover:bg-slate-800 transition-all cursor-pointer"
          >
            {isPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5 text-amber-400" />
                <span className="hidden sm:inline">Pause</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 text-emerald-400" />
                <span className="hidden sm:inline">Animer</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* 8. BOTTOM TRUST & STATS BANNER */}
      <div className="relative z-10 w-full bg-slate-950/80 border-t border-slate-800/80 backdrop-blur-md py-4">
        <div className="container-main grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div className="flex items-center justify-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div className="text-left">
              <div className="text-sm font-bold text-white">10 000+ Produits</div>
              <div className="text-xs text-slate-400">Catalogue diversifié</div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <Truck className="w-5 h-5" />
            </div>
            <div className="text-left">
              <div className="text-sm font-bold text-white">Livraison 77 Communes</div>
              <div className="text-xs text-slate-400">Tout le Bénin & Afrique</div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
              <CreditCard className="w-5 h-5" />
            </div>
            <div className="text-left">
              <div className="text-sm font-bold text-white">Paiement Mobile Money</div>
              <div className="text-xs text-slate-400">MTN, Moov, Celtiis</div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div className="text-left">
              <div className="text-sm font-bold text-white">Garantie & Sécurité</div>
              <div className="text-xs text-slate-400">Vendeurs certifiés</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
