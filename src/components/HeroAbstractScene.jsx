import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Detect software WebGL renderers (e.g. SwiftShader, llvmpipe) once so
 * rendering settings gracefully scale for CPU rasterizers.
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
 * Crisp 3D Silk Flag-Wave Shader
 * Real 3D vertex wave billowing + analytical wave normals for sharp, satin-lit folds
 * in Navy (#0A3161 / #13488A), Crisp White (#FFFFFF), and Crimson (#B31942).
 */
const RIBBON_VERTEX_SHADER = `
  uniform float uTime;
  uniform float uScroll;
  uniform float uPhase;
  uniform float uAmplitude;
  uniform float uArchBias;

  varying vec2 vUv;
  varying vec3 vNormalDir;
  varying float vCrest;

  float waveHeight(vec2 uv, float t, float scroll, float phase, float amp) {
    float w1 = sin(uv.x * 7.2 - t * 1.12 + phase + scroll * 2.4) * amp;
    float w2 = cos(uv.x * 3.6 + uv.y * 2.2 - t * 0.72 + phase * 0.5) * (amp * 0.42);
    return w1 + w2;
  }

  void main() {
    vUv = uv;
    vec3 pos = position;

    float h = waveHeight(uv, uTime, uScroll, uPhase, uAmplitude);
    float eps = 0.02;
    float hx = waveHeight(uv + vec2(eps, 0.0), uTime, uScroll, uPhase, uAmplitude);
    float hy = waveHeight(uv + vec2(0.0, eps), uTime, uScroll, uPhase, uAmplitude);

    // Sweeping architectural S-curve across the full hero width
    float sweepY = uArchBias + smoothstep(0.16, 0.86, uv.x) * 1.95 + sin(uv.x * 3.14159) * 0.28;
    pos.y += sweepY + h * 0.30;
    pos.z += h;

    vec3 tangentX = normalize(vec3(eps, (hx - h) * 0.30, hx - h));
    vec3 tangentY = normalize(vec3(0.0, eps, hy - h));
    vNormalDir = normalize(cross(tangentX, tangentY));
    vCrest = h;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const RIBBON_FRAGMENT_SHADER = `
  uniform vec3 uColor;
  uniform float uMaxAlpha;

  varying vec2 vUv;
  varying vec3 vNormalDir;
  varying float vCrest;

  void main() {
    // Crisp directional lighting across silk wave folds
    vec3 lightDir = normalize(vec3(0.35, 0.78, 0.95));
    float diff = max(dot(normalize(vNormalDir), lightDir), 0.0);
    float sheen = pow(diff, 4.0) * 0.26;
    float crestShade = clamp(0.86 + vCrest * 0.48 + sheen, 0.68, 1.15);

    vec3 litColor = uColor * crestShade + vec3(sheen * 0.42);

    // Sharp, crisp ribbon borders
    float vEdge = smoothstep(0.0, 0.032, vUv.y) * smoothstep(1.0, 0.968, vUv.y);
    float hEdge = smoothstep(0.0, 0.03, vUv.x) * smoothstep(1.0, 0.97, vUv.x);

    gl_FragColor = vec4(litColor, uMaxAlpha * vEdge * hEdge);
  }
`;

function SilkFlagRibbon({
  color,
  position,
  rotation = [0, 0, 0],
  phase = 0,
  amplitude = 0.42,
  maxAlpha = 0.92,
  height = 1.15,
  archBias = -0.82,
  scrollProgressRef,
}) {
  const materialRef = useRef(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uPhase: { value: phase },
      uAmplitude: { value: amplitude },
      uArchBias: { value: archBias },
      uColor: { value: new THREE.Color(color) },
      uMaxAlpha: { value: maxAlpha },
    }),
    [color, phase, amplitude, archBias, maxAlpha]
  );

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.getElapsedTime();
      materialRef.current.uniforms.uScroll.value = scrollProgressRef.current;
    }
  });

  return (
    <mesh position={position} rotation={rotation}>
      <planeGeometry args={[16.0, height, 96, 20]} />
      <shaderMaterial
        ref={materialRef}
        uniforms={uniforms}
        vertexShader={RIBBON_VERTEX_SHADER}
        fragmentShader={RIBBON_FRAGMENT_SHADER}
        transparent
        depthWrite={false}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

function FullHeroWaveRig({ isMobile, scrollProgressRef, pointerRef }) {
  const rigRef = useRef(null);
  const { camera } = useThree();

  useFrame((_, delta) => {
    const s = scrollProgressRef.current;
    const px = pointerRef.current.x;
    const py = pointerRef.current.y;

    camera.position.x = THREE.MathUtils.damp(camera.position.x, THREE.MathUtils.lerp(0, 0.4, s), 4, delta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, THREE.MathUtils.lerp(0, -0.22, s), 4, delta);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, THREE.MathUtils.lerp(6.3, 5.75, s), 4, delta);
    camera.lookAt(0, 0, 0);

    if (rigRef.current) {
      rigRef.current.rotation.y = THREE.MathUtils.damp(rigRef.current.rotation.y, px * 0.09, 5, delta);
      rigRef.current.rotation.x = THREE.MathUtils.damp(rigRef.current.rotation.x, -py * 0.06, 5, delta);
    }
  });

  return (
    <group ref={rigRef}>
      {/* Primary Crisp 3D Waving Flag Ribbons (Navy, White, Crimson) */}
      <SilkFlagRibbon
        color="#0A3161"
        position={[0, 0.35, -1.4]}
        rotation={[-0.1, 0.03, 0.04]}
        phase={0.0}
        amplitude={0.42}
        maxAlpha={0.9}
        height={1.12}
        archBias={-0.82}
        scrollProgressRef={scrollProgressRef}
      />
      <SilkFlagRibbon
        color="#FFFFFF"
        position={[0, -0.28, -1.0]}
        rotation={[-0.08, 0.02, 0.04]}
        phase={1.05}
        amplitude={0.44}
        maxAlpha={0.96}
        height={0.92}
        archBias={-0.82}
        scrollProgressRef={scrollProgressRef}
      />
      <SilkFlagRibbon
        color="#B31942"
        position={[0, -0.94, -0.65]}
        rotation={[-0.05, -0.02, 0.04]}
        phase={2.1}
        amplitude={0.44}
        maxAlpha={0.92}
        height={1.1}
        archBias={-0.82}
        scrollProgressRef={scrollProgressRef}
      />

      {/* Secondary high crimson accent wave on desktop */}
      {!isMobile && (
        <SilkFlagRibbon
          color="#B31942"
          position={[0.4, 1.15, -1.9]}
          rotation={[-0.12, 0.04, 0.03]}
          phase={3.05}
          amplitude={0.34}
          maxAlpha={0.62}
          height={0.68}
          archBias={-0.82}
          scrollProgressRef={scrollProgressRef}
        />
      )}
    </group>
  );
}

export default function HeroAbstractScene({
  isMobile,
  scrollProgressRef,
  pointerRef,
}) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 6.3], fov: 40 }}
      gl={{
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      }}
      style={{ background: 'transparent' }}
      aria-hidden="true"
    >
      <FullHeroWaveRig
        isMobile={isMobile}
        scrollProgressRef={scrollProgressRef}
        pointerRef={pointerRef}
      />
    </Canvas>
  );
}
