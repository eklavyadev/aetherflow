// @ts-nocheck
import React, { useState, useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";

const StarBackground = (props: any) => {
  const refSaffron: any = useRef(null);
  const refMint: any = useRef(null);
  
  // Generate random points uniformly distributed inside a sphere for Deep Saffron stars
  const [saffronSphere] = useState(() => {
    const numPoints = 1200;
    const positions = new Float32Array(numPoints * 3);
    const radius = 1.3;
    
    for (let i = 0; i < numPoints; i++) {
      const u = Math.random();
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = radius * Math.cbrt(u);
      
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    return positions;
  });

  // Generate random points uniformly distributed inside a sphere for Mystic Mint stars
  const [mintSphere] = useState(() => {
    const numPoints = 1200;
    const positions = new Float32Array(numPoints * 3);
    const radius = 1.5;
    
    for (let i = 0; i < numPoints; i++) {
      const u = Math.random();
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = radius * Math.cbrt(u);
      
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    return positions;
  });

  useFrame((state, delta) => {
    if (refSaffron.current) {
      refSaffron.current.rotation.x -= delta / 14;
      refSaffron.current.rotation.y -= delta / 22;
    }
    if (refMint.current) {
      refMint.current.rotation.x += delta / 24;
      refMint.current.rotation.y += delta / 32;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      {/* Deep Saffron Layer */}
      <points ref={refSaffron}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={saffronSphere.length / 3}
            array={saffronSphere}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          transparent
          color="#FF9932"
          size={0.0055}
          sizeAttenuation={true}
          depthWrite={false}
          opacity={0.9}
        />
      </points>

      {/* Mystic Mint Layer */}
      <points ref={refMint}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={mintSphere.length / 3}
            array={mintSphere}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          transparent
          color="#D9E8E2"
          size={0.004}
          sizeAttenuation={true}
          depthWrite={false}
          opacity={0.8}
        />
      </points>
    </group>
  );
};

const StarsCanvas = () => (
  <div className="w-full h-full fixed inset-0 pointer-events-none z-0">
    <Canvas 
      camera={{ position: [0, 0, 1] }}
      style={{ pointerEvents: 'none' }}
      className="pointer-events-none"
    >
      <Suspense fallback={null}>
        <StarBackground />
      </Suspense>
    </Canvas>
  </div>
);

export default StarsCanvas;
export { StarBackground };
