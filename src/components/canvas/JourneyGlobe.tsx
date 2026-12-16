import {
  Component,
  type MutableRefObject,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
  type RefObject,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import {
  GLOBE_ARCS,
  GLOBE_LOCATIONS,
  type GlobeLocation,
  type GlobeLocationId,
  TRAJECTORY_LOCATIONS,
  type TrajectoryLocationId,
} from '../../data/portfolio';

export interface JourneyGlobeProps {
  activeLocation: GlobeLocationId;
  onSelectLocation?: (id: TrajectoryLocationId) => void;
  is3DEnabled: boolean;
  mode: 'hero' | 'journey';
  className?: string;
}

const GLOBE_RADIUS = 1.52;

function latLonToVector3(
  latDeg: number,
  lonDeg: number,
  radius: number,
): THREE.Vector3 {
  const lat = THREE.MathUtils.degToRad(latDeg);
  const lon = THREE.MathUtils.degToRad(lonDeg);
  const cosLat = Math.cos(lat);
  return new THREE.Vector3(
    radius * cosLat * Math.sin(lon),
    radius * Math.sin(lat),
    radius * cosLat * Math.cos(lon),
  );
}

// Lightweight geographic continent outlines [lon, lat] for dotted landmass distribution
const CONTINENT_POLYGONS: Array<Array<[number, number]>> = [
  // North & Central America
  [
    [-168, 65], [-160, 71], [-135, 70], [-95, 74], [-78, 64], [-55, 52],
    [-66, 44], [-80, 26], [-90, 21], [-83, 10], [-78, 8], [-92, 14],
    [-105, 20], [-115, 31], [-125, 42], [-138, 58], [-156, 56],
  ],
  // Greenland
  [
    [-55, 60], [-42, 60], [-22, 70], [-18, 81], [-50, 82], [-68, 76],
  ],
  // South America
  [
    [-78, 10], [-70, 12], [-60, 8], [-50, 1], [-35, -6], [-39, -18],
    [-46, -24], [-53, -33], [-64, -42], [-68, -54], [-74, -52], [-73, -38],
    [-71, -18], [-81, -5],
  ],
  // Europe
  [
    [-10, 36], [-9, 43], [-2, 43], [3, 43], [8, 44], [15, 38], [24, 38],
    [29, 41], [40, 45], [58, 54], [60, 68], [28, 71], [15, 69], [5, 61],
    [8, 54], [-4, 50], [-6, 58], [-10, 52],
  ],
  // Africa
  [
    [-17, 15], [-13, 28], [-6, 36], [10, 37], [25, 32], [33, 31], [43, 12],
    [51, 11], [41, -2], [40, -15], [35, -26], [20, -35], [15, -26],
    [12, -12], [9, 4], [2, 6], [-8, 5], [-16, 11],
  ],
  // Madagascar
  [
    [44, -25], [47, -25], [50, -13], [47, -14],
  ],
  // Asia Mainland
  [
    [27, 41], [36, 36], [35, 30], [44, 13], [59, 22], [67, 25], [77, 8],
    [81, 16], [89, 22], [98, 16], [103, 2], [105, 10], [109, 14], [108, 22],
    [120, 24], [122, 32], [120, 39], [129, 36], [132, 43], [142, 54],
    [162, 60], [178, 66], [160, 70], [115, 74], [75, 73], [60, 68], [58, 54],
    [45, 44], [38, 45],
  ],
  // Japan
  [
    [130, 31], [136, 34], [141, 36], [145, 44], [141, 45], [139, 39],
    [135, 36], [130, 34],
  ],
  // Taiwan
  [
    [120, 22], [122, 22], [122, 25], [120, 25],
  ],
  // Indonesia / Borneo / New Guinea
  [
    [96, 5], [105, -6], [118, -8], [118, 5], [109, 2],
  ],
  [
    [132, -2], [145, -5], [150, -10], [138, -8],
  ],
  // Australia
  [
    [114, -22], [122, -17], [131, -12], [137, -12], [142, -11], [150, -21],
    [153, -28], [150, -37], [140, -38], [134, -34], [124, -34], [115, -34],
    [113, -26],
  ],
  // New Zealand
  [
    [167, -46], [173, -42], [178, -37], [174, -35], [171, -41],
  ],
];

function pointInPolygon(lon: number, lat: number, poly: Array<[number, number]>): boolean {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    const intersect =
      yi > lat !== yj > lat &&
      lon < ((xj - xi) * (lat - yi)) / (yj - yi + 1e-9) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

function isLand(lon: number, lat: number): boolean {
  for (const poly of CONTINENT_POLYGONS) {
    if (pointInPolygon(lon, lat, poly)) return true;
  }
  return false;
}

function buildDottedLandmassGeometry(radius: number): THREE.BufferGeometry {
  const totalSamples = 4200;
  const landCoords: number[] = [];
  const goldenRatio = (1 + Math.sqrt(5)) / 2;

  for (let i = 0; i < totalSamples; i++) {
    const theta = (2 * Math.PI * i) / goldenRatio;
    const phi = Math.acos(1 - (2 * (i + 0.5)) / totalSamples);

    const x = Math.sin(phi) * Math.cos(theta);
    const y = Math.cos(phi);
    const z = Math.sin(phi) * Math.sin(theta);

    const lat = THREE.MathUtils.radToDeg(Math.asin(y));
    const lon = THREE.MathUtils.radToDeg(Math.atan2(x, z));

    if (isLand(lon, lat)) {
      landCoords.push(x * radius, y * radius, z * radius);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(landCoords, 3));
  return geometry;
}

function buildGraticuleGeometry(radius: number): THREE.BufferGeometry {
  const vertices: number[] = [];
  const segments = 64;

  for (let lat = -60; lat <= 60; lat += 30) {
    for (let i = 0; i < segments; i++) {
      const lon1 = -180 + (360 * i) / segments;
      const lon2 = -180 + (360 * (i + 1)) / segments;
      const p1 = latLonToVector3(lat, lon1, radius);
      const p2 = latLonToVector3(lat, lon2, radius);
      vertices.push(p1.x, p1.y, p1.z, p2.x, p2.y, p2.z);
    }
  }

  for (let lon = -180; lon < 180; lon += 30) {
    for (let i = 0; i < segments; i++) {
      const lat1 = -90 + (180 * i) / segments;
      const lat2 = -90 + (180 * (i + 1)) / segments;
      const p1 = latLonToVector3(lat1, lon, radius);
      const p2 = latLonToVector3(lat2, lon, radius);
      vertices.push(p1.x, p1.y, p1.z, p2.x, p2.y, p2.z);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  return geometry;
}

function createJourneyArcCurve(
  from: GlobeLocation,
  to: GlobeLocation,
  radius: number,
): THREE.QuadraticBezierCurve3 {
  const start = latLonToVector3(from.lat, from.lon, radius);
  const end = latLonToVector3(to.lat, to.lon, radius);
  const chordDist = start.distanceTo(end);
  const mid = start.clone().add(end).multiplyScalar(0.5);
  const arcAltitude = radius + Math.min(1.05, chordDist * 0.35);
  mid.normalize().multiplyScalar(arcAltitude);
  return new THREE.QuadraticBezierCurve3(start, mid, end);
}

class GlobeErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function isWebGLAvailable(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl')),
    );
  } catch {
    return false;
  }
}

interface GlobeRigProps {
  activeLocation: GlobeLocationId;
  onSelectLocation?: (id: TrajectoryLocationId) => void;
  is3DEnabled: boolean;
  mode: 'hero' | 'journey';
  pointerRef: MutableRefObject<{ x: number; y: number }>;
  overlayRef: RefObject<HTMLDivElement | null>;
  overlayReady: boolean;
}

function GlobeRig({
  activeLocation,
  onSelectLocation,
  is3DEnabled,
  mode,
  pointerRef,
  overlayRef,
  overlayReady,
}: GlobeRigProps) {
  const globeGroupRef = useRef<THREE.Group>(null);
  const pulseMeshRefs = useRef<Array<THREE.Mesh | null>>([]);
  const beaconRingRefs = useRef<Array<THREE.Mesh | null>>([]);
  const [hoveredId, setHoveredId] = useState<GlobeLocationId | null>(null);

  useEffect(() => {
    return () => {
      document.body.style.cursor = '';
    };
  }, []);

  const locationMap = useMemo(() => {
    const map = new Map<GlobeLocationId, GlobeLocation>();
    for (const loc of GLOBE_LOCATIONS) {
      map.set(loc.id, loc);
    }
    return map;
  }, []);

  const {
    landGeometry,
    landMaterial,
    graticuleGeometry,
    graticuleMaterial,
    atmosphereGeometry,
    atmosphereMaterial,
    arcItems,
    pinTransforms,
  } = useMemo(() => {
    const landGeo = buildDottedLandmassGeometry(GLOBE_RADIUS + 0.011);
    const landMat = new THREE.PointsMaterial({
      color: '#38BDF8',
      size: 0.03,
      transparent: true,
      opacity: 0.32,
      sizeAttenuation: true,
      depthWrite: false,
    });

    const gratGeo = buildGraticuleGeometry(GLOBE_RADIUS + 0.004);
    const gratMat = new THREE.LineBasicMaterial({
      color: '#38BDF8',
      transparent: true,
      opacity: 0.16,
      depthWrite: false,
    });

    const atmoGeo = new THREE.SphereGeometry(GLOBE_RADIUS + 0.18, 48, 48);
    const atmoMat = new THREE.ShaderMaterial({
      uniforms: {
        uColor: { value: new THREE.Color('#38BDF8') },
      },
      vertexShader: /* glsl */ `
        varying vec3 vNormal;
        varying vec3 vViewDir;
        void main() {
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          vNormal = normalize(normalMatrix * normal);
          vViewDir = normalize(-mvPosition.xyz);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uColor;
        varying vec3 vNormal;
        varying vec3 vViewDir;
        void main() {
          float rim = pow(0.60 - dot(vNormal, vViewDir), 3.3);
          float alpha = clamp(rim, 0.0, 0.58);
          gl_FragColor = vec4(uColor, alpha);
        }
      `,
      side: THREE.BackSide,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const arcs = GLOBE_ARCS.map((arc, index) => {
      const fromLoc = locationMap.get(arc.from)!;
      const toLoc = locationMap.get(arc.to)!;
      const curve = createJourneyArcCurve(fromLoc, toLoc, GLOBE_RADIUS + 0.014);
      const isPrimary = Boolean(arc.primary);
      const tubeGeo = new THREE.TubeGeometry(
        curve,
        56,
        isPrimary ? 0.011 : 0.007,
        8,
        false,
      );
      const tubeMat = new THREE.MeshBasicMaterial({
        color: arc.color,
        transparent: true,
        opacity: mode === 'journey' ? (isPrimary ? 0.62 : 0.2) : 0.28,
        depthWrite: false,
      });
      return {
        ...arc,
        curve,
        tubeGeo,
        tubeMat,
        offset: index * 0.17,
      };
    });

    const up = new THREE.Vector3(0, 0, 1);
    const pins = GLOBE_LOCATIONS.map((loc) => {
      const pos = latLonToVector3(loc.lat, loc.lon, GLOBE_RADIUS + 0.016);
      const normal = pos.clone().normalize();
      const quat = new THREE.Quaternion().setFromUnitVectors(up, normal);
      const labelPos = normal.clone().multiplyScalar(GLOBE_RADIUS + 0.24);
      return {
        loc,
        pos,
        normal,
        quat,
        labelPos,
      };
    });

    return {
      landGeometry: landGeo,
      landMaterial: landMat,
      graticuleGeometry: gratGeo,
      graticuleMaterial: gratMat,
      atmosphereGeometry: atmoGeo,
      atmosphereMaterial: atmoMat,
      arcItems: arcs,
      pinTransforms: pins,
    };
  }, [locationMap, mode]);

  useEffect(() => {
    return () => {
      landGeometry.dispose();
      landMaterial.dispose();
      graticuleGeometry.dispose();
      graticuleMaterial.dispose();
      atmosphereGeometry.dispose();
      atmosphereMaterial.dispose();
      for (const arc of arcItems) {
        arc.tubeGeo.dispose();
        arc.tubeMat.dispose();
      }
    };
  }, [
    landGeometry,
    landMaterial,
    graticuleGeometry,
    graticuleMaterial,
    atmosphereGeometry,
    atmosphereMaterial,
    arcItems,
  ]);

  useFrame((state, rawDelta) => {
    const group = globeGroupRef.current;
    if (!group) return;

    const delta = Math.min(rawDelta, 0.05);
    const damp = 1 - Math.exp(-(mode === 'hero' ? 2.2 : 4.2) * delta);
    const elapsed = state.clock.elapsedTime;

    // In Hero mode: gently alternate camera focus across all 7 visited locations
    const focusLocation =
      mode === 'hero' && is3DEnabled
        ? GLOBE_LOCATIONS[Math.floor(elapsed / 4.5) % GLOBE_LOCATIONS.length]
        : locationMap.get(activeLocation) ?? GLOBE_LOCATIONS[0];

    const baseRx = THREE.MathUtils.degToRad(focusLocation.lat) * 0.85;
    const baseRy = -THREE.MathUtils.degToRad(focusLocation.lon);

    const px = is3DEnabled ? pointerRef.current.x : 0;
    const py = is3DEnabled ? pointerRef.current.y : 0;

    const targetRx = baseRx - py * 0.16;
    const targetRy = baseRy + px * 0.22 + (mode === 'hero' && is3DEnabled ? Math.sin(elapsed * 0.25) * 0.14 : 0);

    group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, targetRx, damp);
    const shortestDeltaY = Math.atan2(
      Math.sin(targetRy - group.rotation.y),
      Math.cos(targetRy - group.rotation.y),
    );
    group.rotation.y += shortestDeltaY * damp;

    if (is3DEnabled) {
      arcItems.forEach((arc, i) => {
        const pulse = pulseMeshRefs.current[i];
        if (!pulse) return;
        const t = (elapsed * 0.2 + arc.offset) % 1;
        arc.curve.getPointAt(t, pulse.position);
      });

      beaconRingRefs.current.forEach((ring, i) => {
        if (!ring) return;
        const pinLoc = pinTransforms[i]?.loc;
        const isActive =
          mode === 'journey'
            ? pinLoc?.id === activeLocation
            : pinLoc?.id === focusLocation.id;
        const scale = (isActive ? 1.2 : 0.9) + Math.sin(elapsed * 3 + i) * 0.16;
        ring.scale.setScalar(scale);
      });
    }
  });

  return (
    <group ref={globeGroupRef}>
      {/* Minimalist Dark Core Sphere */}
      <mesh>
        <sphereGeometry args={[GLOBE_RADIUS, 48, 48]} />
        <meshStandardMaterial
          color="#0D121D"
          roughness={0.86}
          metalness={0.18}
        />
      </mesh>

      {/* Atmospheric Fresnel Rim */}
      <mesh geometry={atmosphereGeometry} material={atmosphereMaterial} />

      {/* Low-Opacity Wireframe Latitude/Longitude Graticule */}
      <lineSegments geometry={graticuleGeometry} material={graticuleMaterial} />

      {/* Dotted Landmass Surface Points */}
      <points geometry={landGeometry} material={landMaterial} />

      {/* Quadratic Bézier Flight Arcs + Animated Pulses */}
      {arcItems.map((arc, i) => (
        <group key={arc.id}>
          <mesh geometry={arc.tubeGeo} material={arc.tubeMat} />
          <mesh
            ref={(el) => {
              pulseMeshRefs.current[i] = el;
            }}
          >
            <sphereGeometry args={[arc.primary ? 0.032 : 0.022, 10, 10]} />
            <meshBasicMaterial color={arc.color} />
          </mesh>
        </group>
      ))}

      {/* 7 Visited Location Beacons */}
      {pinTransforms.map((pin, i) => {
        const isTrajectoryPin = pin.loc.id === 'br' || pin.loc.id === 'au';
        const isActive =
          mode === 'journey' && pin.loc.id === activeLocation;
        const isHovered = hoveredId === pin.loc.id;

        return (
          <group key={pin.loc.id}>
            <group position={pin.pos} quaternion={pin.quat}>
              {/* Core Glowing Beacon Dot */}
              <mesh scale={isActive || isHovered ? 1.35 : 0.95}>
                <sphereGeometry args={[0.046, 14, 14]} />
                <meshBasicMaterial color={pin.loc.color} />
              </mesh>

              {/* Tangent Pulsing Halo Ring */}
              <mesh
                ref={(el) => {
                  beaconRingRefs.current[i] = el;
                }}
              >
                <ringGeometry args={[0.075, 0.105, 24]} />
                <meshBasicMaterial
                  color={pin.loc.color}
                  transparent
                  opacity={isActive || isHovered ? 0.85 : 0.4}
                  side={THREE.DoubleSide}
                />
              </mesh>

              {/* Hover / Click Hitbox */}
              <mesh
                onClick={(e) => {
                  if (mode === 'journey' && isTrajectoryPin && onSelectLocation) {
                    e.stopPropagation();
                    onSelectLocation(pin.loc.id as TrajectoryLocationId);
                  }
                }}
                onPointerOver={(e) => {
                  e.stopPropagation();
                  setHoveredId(pin.loc.id);
                  if (mode === 'journey' && isTrajectoryPin) {
                    document.body.style.cursor = 'pointer';
                  }
                }}
                onPointerOut={() => {
                  setHoveredId((prev) => (prev === pin.loc.id ? null : prev));
                  document.body.style.cursor = '';
                }}
              >
                <sphereGeometry args={[0.18, 10, 10]} />
                <meshBasicMaterial transparent opacity={0} depthWrite={false} />
              </mesh>
            </group>

            {/* Minimal Hover-Only Pin Label */}
            {isHovered && overlayReady && overlayRef.current && (
              <Html
                portal={overlayRef as RefObject<HTMLElement>}
                position={pin.labelPos}
                center
                distanceFactor={6.5}
              >
                <div
                  className="pointer-events-none font-mono text-[10px] tracking-wider whitespace-nowrap px-2.5 py-1 rounded-full border bg-[#090B10]/90 text-[#F4F6FB] backdrop-blur-md shadow-[0_0_16px_rgba(0,0,0,0.65)]"
                  style={{ borderColor: pin.loc.color }}
                >
                  <span
                    className="inline-block w-1.5 h-1.5 rounded-full mr-1.5 align-middle"
                    style={{ backgroundColor: pin.loc.color }}
                  />
                  {pin.loc.label}
                </div>
              </Html>
            )}
          </group>
        );
      })}
    </group>
  );
}

const FALLBACK_COORDS: Record<GlobeLocationId, { cx: number; cy: number }> = {
  br: { cx: 108, cy: 190 },
  au: { cx: 224, cy: 202 },
  jp: { cx: 218, cy: 104 },
  tw: { cx: 204, cy: 118 },
  ae: { cx: 174, cy: 120 },
  za: { cx: 158, cy: 198 },
  it: { cx: 154, cy: 96 },
};

function StaticGlobeFallback({
  activeLocation,
  onSelectLocation,
  mode,
}: Pick<JourneyGlobeProps, 'activeLocation' | 'onSelectLocation' | 'mode'>) {
  return (
    <div className="relative w-full h-full flex items-center justify-center select-none">
      <svg
        viewBox="0 0 320 320"
        className="w-full h-full max-w-[300px] max-h-[300px]"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="globeCore" cx="42%" cy="38%" r="60%">
            <stop offset="0%" stopColor="#162033" />
            <stop offset="70%" stopColor="#0D121D" />
            <stop offset="100%" stopColor="#090B10" />
          </radialGradient>
          <radialGradient id="globeGlow" cx="50%" cy="50%" r="50%">
            <stop offset="68%" stopColor="#38BDF8" stopOpacity="0" />
            <stop offset="90%" stopColor="#38BDF8" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="160" cy="160" r="134" fill="url(#globeGlow)" />
        <circle
          cx="160"
          cy="160"
          r="108"
          fill="url(#globeCore)"
          stroke="#38BDF8"
          strokeOpacity="0.24"
          strokeWidth="1"
        />
        <ellipse
          cx="160"
          cy="160"
          rx="108"
          ry="42"
          fill="none"
          stroke="#38BDF8"
          strokeOpacity="0.14"
        />
        <ellipse
          cx="160"
          cy="160"
          rx="46"
          ry="108"
          fill="none"
          stroke="#38BDF8"
          strokeOpacity="0.14"
        />
        <path
          d="M 108 190 Q 160 242 224 202"
          fill="none"
          stroke="#38BDF8"
          strokeOpacity="0.65"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
        {GLOBE_LOCATIONS.map((loc) => {
          const pt = FALLBACK_COORDS[loc.id];
          return (
            <circle
              key={loc.id}
              cx={pt.cx}
              cy={pt.cy}
              r={loc.id === activeLocation ? 5 : 3.5}
              fill={loc.color}
              opacity={loc.id === activeLocation ? 1 : 0.78}
            />
          );
        })}
      </svg>

      {mode === 'journey' && onSelectLocation && (
        <div className="absolute bottom-2 inset-x-2 flex justify-center gap-2">
          {TRAJECTORY_LOCATIONS.map((loc) => (
            <button
              key={loc.id}
              type="button"
              onClick={() => onSelectLocation(loc.id)}
              className={`font-mono text-[10px] px-2.5 py-1 rounded-full border cursor-pointer ${
                activeLocation === loc.id
                  ? 'bg-[#090B10]/90 text-[#F4F6FB] border-white/35'
                  : 'bg-[#090B10]/70 text-[#94A3B8] border-white/10'
              }`}
              style={{
                borderColor: activeLocation === loc.id ? loc.color : undefined,
              }}
            >
              {loc.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function JourneyGlobe({
  activeLocation,
  onSelectLocation,
  is3DEnabled,
  mode,
  className = '',
}: JourneyGlobeProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const [overlayReady, setOverlayReady] = useState(false);
  const pointerRef = useRef({ x: 0, y: 0 });
  const webglSupported = useMemo(() => isWebGLAvailable(), []);

  useEffect(() => {
    setOverlayReady(true);
  }, []);

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!is3DEnabled) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
    const ny = -(((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1);
    pointerRef.current.x = Math.max(-1, Math.min(1, nx));
    pointerRef.current.y = Math.max(-1, Math.min(1, ny));
  };

  const handlePointerLeave = () => {
    pointerRef.current.x = 0;
    pointerRef.current.y = 0;
  };

  if (!is3DEnabled || !webglSupported) {
    return (
      <div className={`relative w-full h-full ${className}`}>
        <StaticGlobeFallback
          activeLocation={activeLocation}
          onSelectLocation={onSelectLocation}
          mode={mode}
        />
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-full ${className}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <GlobeErrorBoundary
        fallback={
          <StaticGlobeFallback
            activeLocation={activeLocation}
            onSelectLocation={onSelectLocation}
            mode={mode}
          />
        }
      >
        <Canvas
          dpr={[1, 2]}
          camera={{ position: [0, 0, mode === 'hero' ? 6.2 : 5.75], fov: 42 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
          }}
        >
          <ambientLight intensity={0.65} />
          <directionalLight position={[4, 3, 5]} intensity={1.25} color="#F4F6FB" />
          <pointLight position={[-4, -2, 4]} intensity={5} color="#38BDF8" />
          <pointLight position={[3, -3, -2]} intensity={3} color="#FB7185" />

          <GlobeRig
            activeLocation={activeLocation}
            onSelectLocation={onSelectLocation}
            is3DEnabled={is3DEnabled}
            mode={mode}
            pointerRef={pointerRef}
            overlayRef={overlayRef}
            overlayReady={overlayReady}
          />
        </Canvas>
      </GlobeErrorBoundary>

      {/* Portal mount target for hover-only drei <Html> pin badge */}
      <div
        ref={overlayRef}
        className="absolute inset-0 pointer-events-none overflow-hidden"
      />
    </div>
  );
}
