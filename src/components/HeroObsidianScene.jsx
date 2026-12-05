import React, { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Detect software WebGL renderers (e.g. SwiftShader, llvmpipe) once so
 * rendering complexity and antialiasing gracefully adapt.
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
 * Procedural chamfered rectangular monolith geometry representing a dark ledger plate.
 */
function createMonolithGeometry(width, height, depth, radius = 0.06) {
  const w = width / 2;
  const h = height / 2;
  const r = Math.min(radius, w * 0.4, h * 0.4);
  const shape = new THREE.Shape();

  shape.moveTo(-w + r, -h);
  shape.lineTo(w - r, -h);
  shape.quadraticCurveTo(w, -h, w, -h + r);
  shape.lineTo(w, h - r);
  shape.quadraticCurveTo(w, h, w - r, h);
  shape.lineTo(-w + r, h);
  shape.quadraticCurveTo(-w, h, -w, h - r);
  shape.lineTo(-w, -h + r);
  shape.quadraticCurveTo(-w, -h, -w + r, -h);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelSegments: 3,
    steps: 1,
    bevelSize: 0.028,
    bevelThickness: 0.028,
  });
  geo.center();
  return geo;
}

/**
 * Precision Armillary Brass Gyroscope & Smoked Obsidian Glass Monoliths.
 * Zero globes, zero flags — pure architectural treasury sculpture.
 */
function ArmillaryGyroscopeRig({ isMobile, scrollProgressRef, pointerRef }) {
  const masterRef = useRef(null);
  const outerRingRef = useRef(null);
  const midRingRef = useRef(null);
  const innerRingRef = useRef(null);
  const centerSlabRef = useRef(null);
  const leftSlabRef = useRef(null);
  const rightSlabRef = useRef(null);
  const { camera } = useThree();

  const geometries = useMemo(() => {
    const segs = isMobile ? 64 : 112;
    return {
      outerTorus: new THREE.TorusGeometry(2.38, 0.042, 24, segs),
      midTorus: new THREE.TorusGeometry(1.88, 0.036, 20, segs),
      innerTorus: new THREE.TorusGeometry(1.36, 0.03, 18, segs),
      haloWire: new THREE.TorusGeometry(2.92, 0.008, 10, segs),
      gimbalPin: new THREE.CylinderGeometry(0.055, 0.055, 0.24, 16),
      centerSlab: createMonolithGeometry(1.05, 1.85, 0.16, 0.08),
      sideSlab: createMonolithGeometry(0.76, 1.42, 0.11, 0.06),
    };
  }, [isMobile]);

  useEffect(() => {
    return () => {
      Object.values(geometries).forEach((geo) => geo.dispose());
    };
  }, [geometries]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const scroll = scrollProgressRef.current;
    const px = pointerRef.current.x;
    const py = pointerRef.current.y;

    // Scroll-driven camera glide
    camera.position.x = THREE.MathUtils.damp(
      camera.position.x,
      THREE.MathUtils.lerp(0, 0.45, scroll),
      4,
      delta
    );
    camera.position.y = THREE.MathUtils.damp(
      camera.position.y,
      THREE.MathUtils.lerp(0.15, -0.35, scroll),
      4,
      delta
    );
    camera.position.z = THREE.MathUtils.damp(
      camera.position.z,
      THREE.MathUtils.lerp(7.1, 6.25, scroll),
      4,
      delta
    );
    camera.lookAt(0, 0, 0);

    // Subtle cursor damping on master assembly
    if (masterRef.current) {
      masterRef.current.rotation.y = THREE.MathUtils.damp(
        masterRef.current.rotation.y,
        px * 0.24 + scroll * 0.35,
        4.5,
        delta
      );
      masterRef.current.rotation.x = THREE.MathUtils.damp(
        masterRef.current.rotation.x,
        -py * 0.16 + 0.08,
        4.5,
        delta
      );
    }

    // Slow interlocking armillary ring counter-rotations
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z = t * 0.08 + scroll * 0.5;
      outerRingRef.current.rotation.x = 0.42 + Math.sin(t * 0.22) * 0.08;
    }
    if (midRingRef.current) {
      midRingRef.current.rotation.y = -t * 0.12 - scroll * 0.65;
      midRingRef.current.rotation.z = -0.38 + Math.cos(t * 0.18) * 0.06;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.x = t * 0.16 + 0.6;
      innerRingRef.current.rotation.y = t * 0.09 + scroll * 0.45;
    }

    // Gentle levitation of smoked obsidian glass slabs
    if (centerSlabRef.current) {
      centerSlabRef.current.position.y = Math.sin(t * 0.65) * 0.08;
      centerSlabRef.current.rotation.y = 0.26 + Math.sin(t * 0.32) * 0.06;
    }
    if (leftSlabRef.current) {
      leftSlabRef.current.position.y = -0.18 + Math.cos(t * 0.55) * 0.1;
      leftSlabRef.current.rotation.y = -0.32 + Math.sin(t * 0.28) * 0.05;
    }
    if (rightSlabRef.current) {
      rightSlabRef.current.position.y = 0.22 + Math.sin(t * 0.5 + 1.4) * 0.09;
      rightSlabRef.current.rotation.y = 0.38 + Math.cos(t * 0.25) * 0.05;
    }
  });

  return (
    <group ref={masterRef} position={[0, 0.05, 0]}>
      {/* Outer Brushed Champagne Brass Ring + Gimbal Pins */}
      <group ref={outerRingRef}>
        <mesh geometry={geometries.outerTorus}>
          <meshStandardMaterial
            color="#C59B5F"
            metalness={0.92}
            roughness={0.22}
          />
        </mesh>
        <mesh geometry={geometries.gimbalPin} position={[2.38, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <meshStandardMaterial color="#DFBE8B" metalness={0.95} roughness={0.18} />
        </mesh>
        <mesh geometry={geometries.gimbalPin} position={[-2.38, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <meshStandardMaterial color="#DFBE8B" metalness={0.95} roughness={0.18} />
        </mesh>
      </group>

      {/* Mid Equatorial Brass Ring */}
      <group ref={midRingRef}>
        <mesh geometry={geometries.midTorus} rotation={[0.55, 0.2, 0]}>
          <meshStandardMaterial
            color="#D3AC72"
            metalness={0.9}
            roughness={0.24}
          />
        </mesh>
      </group>

      {/* Inner Precision Brass Meridian Ring */}
      {!isMobile && (
        <group ref={innerRingRef}>
          <mesh geometry={geometries.innerTorus}>
            <meshStandardMaterial
              color="#9D7740"
              metalness={0.92}
              roughness={0.2}
            />
          </mesh>
          <mesh geometry={geometries.haloWire} rotation={[0.95, 0.4, 0]}>
            <meshStandardMaterial
              color="#C59B5F"
              metalness={0.85}
              roughness={0.3}
              transparent
              opacity={0.42}
            />
          </mesh>
        </group>
      )}

      {/* Center Smoked Obsidian Glass Monolith */}
      <mesh ref={centerSlabRef} geometry={geometries.centerSlab} position={[0, 0, 0.08]}>
        <meshPhysicalMaterial
          color="#131922"
          metalness={0.22}
          roughness={0.14}
          clearcoat={1}
          clearcoatRoughness={0.08}
          reflectivity={0.95}
          transparent
          opacity={0.88}
        />
      </mesh>

      {/* Flanking Obsidian Ledger Slabs (Desktop) */}
      {!isMobile && (
        <>
          <mesh
            ref={leftSlabRef}
            geometry={geometries.sideSlab}
            position={[-2.45, -0.18, -0.65]}
            rotation={[0.08, -0.32, -0.06]}
          >
            <meshPhysicalMaterial
              color="#10151E"
              metalness={0.2}
              roughness={0.16}
              clearcoat={0.95}
              clearcoatRoughness={0.1}
              reflectivity={0.9}
              transparent
              opacity={0.84}
            />
          </mesh>

          <mesh
            ref={rightSlabRef}
            geometry={geometries.sideSlab}
            position={[2.48, 0.22, -0.58]}
            rotation={[-0.06, 0.38, 0.05]}
          >
            <meshPhysicalMaterial
              color="#151C27"
              metalness={0.22}
              roughness={0.14}
              clearcoat={0.95}
              clearcoatRoughness={0.09}
              reflectivity={0.92}
              transparent
              opacity={0.84}
            />
          </mesh>
        </>
      )}
    </group>
  );
}

export default function HeroObsidianScene({
  isMobile,
  scrollProgressRef,
  pointerRef,
}) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0.15, 7.1], fov: 38 }}
      gl={{
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      }}
      style={{ background: 'transparent' }}
      aria-hidden="true"
    >
      {/* Procedural Studio Lightformers — zero external HDR network requests */}
      <Environment frames={1} resolution={isSoftwareGl ? 64 : 128}>
        <Lightformer
          form="rect"
          intensity={3.4}
          color="#F7DFB9"
          position={[4, 4, 4]}
          scale={[6, 2, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={2.2}
          color="#C59B5F"
          position={[-5, -2, 3]}
          scale={[5, 3, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="ring"
          intensity={1.6}
          color="#D8E2F0"
          position={[0, 5, -4]}
          scale={5}
          target={[0, 0, 0]}
        />
      </Environment>

      <ambientLight intensity={0.45} color="#EAD8BE" />
      <directionalLight position={[5, 6, 4]} intensity={1.8} color="#FFF1DB" />
      <directionalLight position={[-5, -3, 2]} intensity={0.9} color="#8BA4C7" />
      <pointLight position={[0, -2, 3]} intensity={0.85} color="#C59B5F" />

      <ArmillaryGyroscopeRig
        isMobile={isMobile}
        scrollProgressRef={scrollProgressRef}
        pointerRef={pointerRef}
      />
    </Canvas>
  );
}
