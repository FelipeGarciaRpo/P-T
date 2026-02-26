import { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF, Environment, ContactShadows } from '@react-three/drei';

function ShieldMesh() {
  const { scene } = useGLTF('/shield.glb');
  const ref = useRef();

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y += 0.004;
    ref.current.position.y = Math.sin(state.clock.elapsedTime * 0.7) * 0.12;
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.4) * 0.08;
  });

  return (
    <primitive
      ref={ref}
      object={scene}
      scale={2.4}
      position={[0, 0, 0]}
    />
  );
}

function Loader() {
  const ref = useRef();
  useFrame(() => { if (ref.current) ref.current.rotation.y += 0.02; });
  return (
    <mesh ref={ref}>
      <torusGeometry args={[1, 0.08, 16, 60]} />
      <meshStandardMaterial color="#e23636" wireframe />
    </mesh>
  );
}

export default function ShieldModel() {
  return (
    <div className="shield3d-wrap">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 42 }}
        style={{ width: '100%', height: '100%', display: 'block' }}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={0.3} />
        <directionalLight position={[-4, 5, 4]}  intensity={3}   color="#ffffff" />
        <directionalLight position={[4, -2, -3]}  intensity={1.5} color="#4466ff" />
        <directionalLight position={[0, 3, -5]}   intensity={1}   color="#ff3333" />
        <pointLight       position={[0, 0, 4]}    intensity={2}   color="#e23636" distance={10} />

        <Environment preset="night" />

        <Suspense fallback={<Loader />}>
          <ShieldMesh />
          <ContactShadows
            position={[0, -2.2, 0]}
            opacity={0.4}
            scale={6}
            blur={2.5}
            color="#e23636"
          />
        </Suspense>
      </Canvas>
      <div className="shield3d-glow" />
      <div className="shield3d-ring shield3d-ring--1" />
      <div className="shield3d-ring shield3d-ring--2" />
      <div className="shield3d-ring shield3d-ring--3" />
    </div>
  );
}

useGLTF.preload('/shield.glb');