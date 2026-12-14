import * as THREE from 'three';

export interface AfricaHub {
  name: string;
  country: string;
  x: number;
  y: number;
  isMain?: boolean;
}

export const AFRICA_HUBS: AfricaHub[] = [
  { name: 'Cotonou', country: 'Bénin (Hub Central)', x: -0.2, y: 0.1, isMain: true },
  { name: 'Porto-Novo', country: 'Bénin', x: -0.15, y: 0.12 },
  { name: 'Lomé', country: 'Togo', x: -0.32, y: 0.1 },
  { name: 'Lagos', country: 'Nigeria', x: -0.05, y: 0.1 },
  { name: 'Accra', country: 'Ghana', x: -0.5, y: 0.05 },
  { name: 'Abidjan', country: 'Côte d\'Ivoire', x: -0.85, y: 0.0 },
  { name: 'Dakar', country: 'Sénégal', x: -1.75, y: 0.65 },
  { name: 'Douala', country: 'Cameroun', x: 0.25, y: -0.15 },
  { name: 'Libreville', country: 'Gabon', x: 0.22, y: -0.35 },
  { name: 'Kinshasa', country: 'RDC', x: 0.6, y: -0.75 },
  { name: 'Nairobi', country: 'Kenya', x: 1.55, y: -0.3 },
  { name: 'Kigali', country: 'Rwanda', x: 1.15, y: -0.45 },
  { name: 'Addis-Abeba', country: 'Éthiopie', x: 1.65, y: 0.4 },
  { name: 'Johannesburg', country: 'Afrique du Sud', x: 1.05, y: -1.9 },
  { name: 'Casablanca', country: 'Maroc', x: -1.2, y: 1.6 },
  { name: 'Alger', country: 'Algérie', x: -0.45, y: 1.7 },
  { name: 'Le Caire', country: 'Égypte', x: 1.25, y: 1.5 },
  { name: 'Paris', country: 'Europe Hub', x: -0.6, y: 2.5 },
  { name: 'Dubai', country: 'Moyen-Orient', x: 2.2, y: 1.2 },
];

/**
 * Creates 3D Africa continent constellation, glowing trade nodes, and animated delivery flight arcs
 */
export function createAfricaNetworkGroup(): {
  group: THREE.Group;
  update: (time: number) => void;
} {
  const group = new THREE.Group();
  group.position.set(0, 0, -4.5); // Placed elegantly in the background depth

  // 1. AFRICA CONTINENT SILHOUETTE POINT CLOUD
  // Key boundary coordinates defining Africa shape scaled to 3D space
  const boundaryPoints: [number, number][] = [
    // North Africa Coast
    [-1.5, 1.4], [-1.2, 1.65], [-0.8, 1.6], [-0.4, 1.75], [0.2, 1.6], [0.8, 1.4], [1.3, 1.45], [1.5, 1.3],
    // Horn of Africa & East
    [1.7, 0.8], [2.1, 0.55], [1.9, 0.2], [1.6, -0.2], [1.5, -0.6], [1.3, -1.0], [1.2, -1.5],
    // South Africa Coast
    [1.1, -1.9], [0.9, -2.15], [0.5, -2.1],
    // Atlantic West Coast (South to North)
    [0.3, -1.8], [0.2, -1.4], [0.4, -0.9], [0.2, -0.4], [0.1, -0.1],
    // Gulf of Guinea (Benin, Togo, Ghana, CI)
    [-0.1, 0.1], [-0.4, 0.08], [-0.8, 0.0], [-1.2, -0.1],
    // West Africa Bulge (Liberia, Sierra Leone, Senegal)
    [-1.6, 0.2], [-1.8, 0.6], [-1.85, 0.9], [-1.6, 1.1], [-1.5, 1.4],
  ];

  // Generate dense constellation points within Africa silhouette
  const particlePositions: number[] = [];
  const particleColors: number[] = [];

  // Add boundary particles
  for (let i = 0; i < boundaryPoints.length; i++) {
    const p1 = boundaryPoints[i];
    const p2 = boundaryPoints[(i + 1) % boundaryPoints.length];
    // Interpolate between boundary vertices
    const steps = 6;
    for (let s = 0; s < steps; s++) {
      const t = s / steps;
      const x = p1[0] + (p2[0] - p1[0]) * t;
      const y = p1[1] + (p2[1] - p1[1]) * t;
      const z = (Math.random() - 0.5) * 0.2;
      particlePositions.push(x * 2.2, y * 2.2, z);

      // Gradient color (Cyan to Royal Blue)
      const isWest = x < 0;
      particleColors.push(isWest ? 0.2 : 0.1, isWest ? 0.6 : 0.4, 0.95);
    }
  }

  // Add internal grid particles to fill the continent body
  for (let gx = -1.8; gx <= 1.8; gx += 0.16) {
    for (let gy = -2.1; gy <= 1.7; gy += 0.16) {
      // Simple approximate polygon test for Africa shape
      const inAfrica =
        (gy > 0.0 && gx > -1.8 && gx < 1.7) ||
        (gy <= 0.0 && gy > -1.0 && gx > -0.2 && gx < 1.7) ||
        (gy <= -1.0 && gx > 0.2 && gx < 1.2);

      if (inAfrica && Math.random() > 0.45) {
        const jitterX = (Math.random() - 0.5) * 0.08;
        const jitterY = (Math.random() - 0.5) * 0.08;
        const jitterZ = (Math.random() - 0.5) * 0.25;

        particlePositions.push((gx + jitterX) * 2.2, (gy + jitterY) * 2.2, jitterZ);
        particleColors.push(0.08, 0.35, 0.85);
      }
    }
  }

  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute('position', new THREE.Float32BufferAttribute(particlePositions, 3));
  particleGeo.setAttribute('color', new THREE.Float32BufferAttribute(particleColors, 3));

  const particleMat = new THREE.PointsMaterial({
    size: 0.08,
    vertexColors: true,
    transparent: true,
    opacity: 0.55,
    blending: THREE.AdditiveBlending,
  });

  const particleMesh = new THREE.Points(particleGeo, particleMat);
  group.add(particleMesh);

  // 2. COMMERCIAL HUBS (BEACONS & RINGS)
  const pulseRings: THREE.Mesh[] = [];
  const cotonouPos = new THREE.Vector3(-0.2 * 2.2, 0.1 * 2.2, 0);

  AFRICA_HUBS.forEach((hub) => {
    const hubPos = new THREE.Vector3(hub.x * 2.2, hub.y * 2.2, 0);

    // Hub node sphere
    const sphereGeo = new THREE.SphereGeometry(hub.isMain ? 0.12 : 0.06, 16, 16);
    const sphereMat = new THREE.MeshBasicMaterial({
      color: hub.isMain ? 0xf59e0b : 0x38bdf8,
    });
    const sphere = new THREE.Mesh(sphereGeo, sphereMat);
    sphere.position.copy(hubPos);
    group.add(sphere);

    // Glowing aura ring around Cotonou and major hubs
    if (hub.isMain || hub.name === 'Lagos' || hub.name === 'Abidjan' || hub.name === 'Dakar' || hub.name === 'Nairobi') {
      const ringGeo = new THREE.RingGeometry(0.12, 0.18, 32);
      const ringMat = new THREE.MeshBasicMaterial({
        color: hub.isMain ? 0xfbbf24 : 0x0284c7,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.8,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.position.copy(hubPos);
      ring.userData = { initialScale: 1, isMain: hub.isMain };
      pulseRings.push(ring);
      group.add(ring);
    }
  });

  // 3. LOGISTICS TRADE ARCS (Curved Bezier Paths radiating from Cotonou)
  interface TradeArc {
    curve: THREE.QuadraticBezierCurve3;
    pulseMesh: THREE.Mesh;
    speed: number;
    progress: number;
  }

  const tradeArcs: TradeArc[] = [];
  const arcMat = new THREE.LineBasicMaterial({
    color: 0x2563eb,
    transparent: true,
    opacity: 0.35,
    blending: THREE.AdditiveBlending,
  });

  const pulseSphereGeo = new THREE.SphereGeometry(0.06, 12, 12);

  AFRICA_HUBS.filter((h) => !h.isMain).forEach((targetHub, index) => {
    const targetPos = new THREE.Vector3(targetHub.x * 2.2, targetHub.y * 2.2, 0);

    // Calculate midpoint arching outwards towards camera (Z axis)
    const midX = (cotonouPos.x + targetPos.x) / 2;
    const midY = (cotonouPos.y + targetPos.y) / 2;
    const dist = cotonouPos.distanceTo(targetPos);
    const midZ = Math.min(dist * 0.35, 1.4); // arch height proportional to distance

    const controlPoint = new THREE.Vector3(midX, midY, midZ);
    const curve = new THREE.QuadraticBezierCurve3(cotonouPos, controlPoint, targetPos);

    // Curve Line Geometry
    const points = curve.getPoints(36);
    const lineGeo = new THREE.BufferGeometry().setFromPoints(points);
    const line = new THREE.Line(lineGeo, arcMat);
    group.add(line);

    // Traveling light pulse (package in transit)
    const pulseMat = new THREE.MeshBasicMaterial({
      color: index % 2 === 0 ? 0xf59e0b : 0x38bdf8,
      blending: THREE.AdditiveBlending,
    });
    const pulseMesh = new THREE.Mesh(pulseSphereGeo, pulseMat);
    group.add(pulseMesh);

    tradeArcs.push({
      curve,
      pulseMesh,
      speed: 0.2 + (index % 4) * 0.08,
      progress: (index * 0.15) % 1.0,
    });
  });

  // Animation Update function
  const update = (time: number) => {
    // Subtle gentle floating of the Africa map
    group.rotation.y = Math.sin(time * 0.2) * 0.06;
    group.rotation.x = Math.cos(time * 0.25) * 0.03;

    // Pulse rings expansion animation
    pulseRings.forEach((ring, idx) => {
      const freq = ring.userData.isMain ? 2.5 : 1.8;
      const s = 1.0 + ((time * freq + idx * 0.5) % 1.0) * 1.5;
      ring.scale.set(s, s, s);
      const mat = ring.material as THREE.MeshBasicMaterial;
      mat.opacity = Math.max(0, 0.8 - ((s - 1.0) / 1.5) * 0.8);
    });

    // Animate logistics trade pulses along curves
    tradeArcs.forEach((arc) => {
      arc.progress = (arc.progress + arc.speed * 0.012) % 1.0;
      const pos = arc.curve.getPoint(arc.progress);
      arc.pulseMesh.position.copy(pos);

      // Scale pulse up at center of flight path
      const scaleFactor = 1.0 + Math.sin(arc.progress * Math.PI) * 0.8;
      arc.pulseMesh.scale.set(scaleFactor, scaleFactor, scaleFactor);
    });
  };

  return { group, update };
}
