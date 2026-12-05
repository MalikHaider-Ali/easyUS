import React, { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Detect software WebGL renderers once so rendering cost scales gracefully on CPU rasterizers.
 */
const isSoftwareGl = (() => {
  if (typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return false;
  }
})();

/**
 * Luminous Federal Cobalt & Crimson Architectural Drafting Grid Shader
 * Designed to shimmer cleanly over the deep Navy (#061830) & Crimson (#B31942) treasury hall.
 */
const GRID_VERTEX_SHADER = `
  uniform float uTime;
  uniform float uScroll;

  varying vec2 vUv;
  varying float vElevation;

  void main() {
    vUv = uv;
    vec3 pos = position;

    float waveA = sin(pos.x * 0.55 + uTime * 0.45 + uScroll * 3.14159) * 0.17;
    float waveB = cos(pos.y * 0.72 - uTime * 0.36 + uScroll * 2.1) * 0.13;
    pos.z += waveA + waveB;
    vElevation = waveA + waveB;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const GRID_FRAGMENT_SHADER = `
  uniform vec3 uCobalt;
  uniform vec3 uCrimson;
  uniform float uScroll;

  varying vec2 vUv;
  varying float vElevation;

  void main() {
    vec2 scaled = vUv * vec2(22.0, 14.0);
    vec2 grid = abs(fract(scaled - 0.5) - 0.5) / fwidth(scaled);
    float minorLine = 1.0 - min(min(grid.x, grid.y), 1.0);

    vec2 majorScaled = vUv * vec2(5.5, 3.5);
    vec2 majorGrid = abs(fract(majorScaled - 0.5) - 0.5) / fwidth(majorScaled);
    float majorLine = 1.0 - min(min(majorGrid.x, majorGrid.y), 1.0);

    // Sweeping crimson highlight band tracking filing stage scroll progress
    float scanBand = exp(-pow((vUv.x - (0.25 + uScroll * 0.55)) * 4.0, 2.0));

    vec3 lineColor = mix(uCobalt, uCrimson, clamp(majorLine * 0.55 + scanBand * 0.5, 0.0, 1.0));

    float edgeX = smoothstep(0.0, 0.14, vUv.x) * smoothstep(1.0, 0.86, vUv.x);
    float edgeY = smoothstep(0.0, 0.16, vUv.y) * smoothstep(1.0, 0.84, vUv.y);
    float rightBias = smoothstep(0.06, 0.56, vUv.x);

    float alpha = (minorLine * 0.16 + majorLine * 0.28 + scanBand * 0.06) * edgeX * edgeY * mix(0.35, 1.0, rightBias);
    alpha *= clamp(0.88 + vElevation * 0.5, 0.7, 1.15);

    gl_FragColor = vec4(lineColor, clamp(alpha, 0.0, 0.48));
  }
`;

function DraftingFloorPlane({ scrollProgressRef }) {
  const matRef = useRef(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uCobalt: { value: new THREE.Color('#6EB2FF') },
      uCrimson: { value: new THREE.Color('#FF4D79') },
    }),
    []
  );

  useFrame((state) => {
    if (matRef.current) {
      matRef.current.uniforms.uTime.value = state.clock.getElapsedTime();
      matRef.current.uniforms.uScroll.value = scrollProgressRef.current;
    }
  });

  return (
    <mesh position={[0.45, -1.35, -1.5]} rotation={[-1.08, 0, 0.12]}>
      <planeGeometry args={[18, 11, 56, 36]} />
      <shaderMaterial
        ref={matRef}
        uniforms={uniforms}
        vertexShader={GRID_VERTEX_SHADER}
        fragmentShader={GRID_FRAGMENT_SHADER}
        transparent
        depthWrite={false}
        side={THREE.DoubleSide}
        extensions={{ derivatives: true }}
      />
    </mesh>
  );
}

/**
 * Composite 5-part Precision Meridian Astrolabe & Glass Ledger Discs
 * Gleams in brushed silver-ice, cobalt blue, and crimson enamel over the navy architectural hall.
 */
function MeridianAstrolabeRig({ isMobile, scrollProgressRef, pointerRef }) {
  const groupRef = useRef(null);
  const outerRingRef = useRef(null);
  const midRingRef = useRef(null);
  const crimsonRingRef = useRef(null);
  const arcSlabRef = useRef(null);
  const { camera } = useThree();

  const geos = useMemo(() => {
    const outer = new THREE.TorusGeometry(2.65, 0.02, 16, 120);
    const mid = new THREE.TorusGeometry(2.12, 0.015, 16, 110);
    const inner = new THREE.TorusGeometry(1.58, 0.024, 16, 96);
    const disc = new THREE.RingGeometry(1.62, 2.08, 72);
    const tick = new THREE.TorusGeometry(2.92, 0.009, 12, 120, Math.PI * 1.15);
    return { outer, mid, inner, disc, tick };
  }, []);

  useEffect(() => {
    return () => {
      Object.values(geos).forEach((g) => g.dispose());
    };
  }, [geos]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const s = scrollProgressRef.current;
    const px = pointerRef.current.x;
    const py = pointerRef.current.y;

    camera.position.x = THREE.MathUtils.damp(
      camera.position.x,
      THREE.MathUtils.lerp(-0.2, 0.25, s) + px * 0.18,
      4,
      delta
    );
    camera.position.y = THREE.MathUtils.damp(
      camera.position.y,
      THREE.MathUtils.lerp(0.1, -0.18, s) + py * 0.12,
      4,
      delta
    );
    camera.lookAt(0.4, 0, -1.2);

    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.damp(
        groupRef.current.rotation.y,
        -0.32 + s * 0.45 + px * 0.08,
        4.5,
        delta
      );
      groupRef.current.rotation.x = THREE.MathUtils.damp(
        groupRef.current.rotation.x,
        0.24 - s * 0.18 - py * 0.06,
        4.5,
        delta
      );
    }

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z = t * 0.08 + s * Math.PI * 0.65;
    }
    if (midRingRef.current) {
      midRingRef.current.rotation.y = 0.55 + t * 0.11 + s * Math.PI * 0.85;
      midRingRef.current.rotation.x = 0.42 + Math.sin(t * 0.28) * 0.08;
    }
    if (crimsonRingRef.current) {
      crimsonRingRef.current.rotation.x = -0.58 + t * 0.14 - s * Math.PI * 0.9;
      crimsonRingRef.current.rotation.y = 0.35 + s * 0.5;
    }
    if (arcSlabRef.current) {
      arcSlabRef.current.rotation.z = -t * 0.06 - s * 0.7;
    }
  });

  return (
    <>
      <ambientLight intensity={1.0} color="#dcebff" />
      <directionalLight position={[4, 6, 5]} intensity={1.35} color="#ffffff" />
      <directionalLight position={[-5, -2, 3]} intensity={0.85} color="#ff4d79" />

      <DraftingFloorPlane scrollProgressRef={scrollProgressRef} />

      <group
        ref={groupRef}
        position={[isMobile ? 0.45 : 1.75, isMobile ? 0.35 : 0.15, -2.2]}
        scale={isMobile ? 0.78 : 1.0}
      >
        {/* Part 1: Outer Brushed Silver-Cobalt Meridian */}
        <mesh ref={outerRingRef} geometry={geos.outer}>
          <meshStandardMaterial
            color="#CFE2FF"
            roughness={0.28}
            metalness={0.65}
            transparent
            opacity={0.44}
          />
        </mesh>

        {/* Part 2: Mid Tilted Cobalt Jurisdiction Ring */}
        <mesh ref={midRingRef} geometry={geos.mid}>
          <meshStandardMaterial
            color="#5BA4FF"
            roughness={0.24}
            metalness={0.7}
            transparent
            opacity={0.42}
          />
        </mesh>

        {/* Part 3: Inner Crimson Precision Calibration Ring */}
        <mesh ref={crimsonRingRef} geometry={geos.inner}>
          <meshStandardMaterial
            color="#F03260"
            roughness={0.26}
            metalness={0.55}
            transparent
            opacity={0.58}
          />
        </mesh>

        {/* Part 4: Smoked Cobalt Translucent Ledger Arc */}
        <mesh ref={arcSlabRef} geometry={geos.disc} rotation={[0.25, -0.2, 0]}>
          <meshStandardMaterial
            color="#295CA3"
            roughness={0.2}
            metalness={0.3}
            transparent
            opacity={0.22}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>

        {/* Part 5: Outer Partial Crimson Caliper Arc */}
        {!isMobile && (
          <mesh geometry={geos.tick} rotation={[0.18, 0.3, -0.4]}>
            <meshStandardMaterial
              color="#FF5C82"
              roughness={0.3}
              metalness={0.5}
              transparent
              opacity={0.42}
            />
          </mesh>
        )}
      </group>
    </>
  );
}

export default function MethodologyBackgroundScene({
  isMobile = false,
  inView = true,
  scrollProgressRef,
  pointerRef,
}) {
  return (
    <Canvas
      frameloop={inView ? 'always' : 'demand'}
      dpr={[1, 1.5]}
      camera={{ position: [0, 0.1, 6.4], fov: 38 }}
      gl={{
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      }}
      style={{ background: 'transparent' }}
      aria-hidden="true"
    >
      <MeridianAstrolabeRig
        isMobile={isMobile}
        scrollProgressRef={scrollProgressRef}
        pointerRef={pointerRef}
      />
    </Canvas>
  );
}
