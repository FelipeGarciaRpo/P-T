import { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF, OrbitControls, Environment } from '@react-three/drei';
import { useNavigate } from 'react-router-dom';
import * as THREE from 'three';
import './NotFound.css';

function FightMesh() {
  const { scene } = useGLTF('/spiderman-venom.glb');
  const ref = useRef();


  useFrame(() => {
    if (!ref.current) return;
    ref.current.rotation.y += 0.002;
  });

  return <primitive ref={ref} object={scene} />;
}

function FightLoader() {
  const ref = useRef();
  useFrame(() => { if (ref.current) ref.current.rotation.y += 0.02; });
  return (
    <mesh ref={ref}>
      <torusGeometry args={[1.2, 0.06, 16, 60]} />
      <meshStandardMaterial color="#e23636" wireframe />
    </mesh>
  );
}

export default function NotFound() {
  const navigate = useNavigate();
  const isAuth = localStorage.getItem('token'); 

  const handleBack = () => {
    if (isAuth) navigate('/dashboard');
    else navigate('/landing');
  };

  return (
    <div className="nf-root">
      <div className="nf-canvas-wrap">
        <Canvas
          camera={{ position: [0, -600, 55], fov: 90 }}
          style={{ width: '100%', height: '100%' }}
          gl={{ alpha: true, antialias: true }}
          onCreated={({ gl }) => { return () => gl.dispose(); }}
        >
          <ambientLight intensity={0.25} />
          <directionalLight position={[-4, 6, 4]} intensity={2.5} color="#ffffff" />
          <pointLight position={[-6, 4, 3]} intensity={5} color="#e23636" distance={20} />
          <pointLight position={[6, 4, 3]}  intensity={5} color="#9922cc" distance={20} />
          <Environment preset="night" />

          <Suspense fallback={<FightLoader />}>
            <FightMesh />
          </Suspense>

          <OrbitControls
            enableZoom={false}
            enablePan={false}
            minPolarAngle={Math.PI / 3}
            maxPolarAngle={Math.PI / 2}
          />
        </Canvas>
        <div className="nf-blur-layer" />
        <div className="nf-overlay" />
        {/* Scanlines */}
        <div className="nf-scanlines" />
      </div>

      <div className="nf-content">
        <div className="nf-logo-wrap">
          <span className="nf-logo">MARVEL</span>
        </div>

        <div className="nf-code-wrap">
          <span className="nf-code nf-glitch" data-text="4">4</span>
          <span className="nf-code nf-code--red nf-glitch" data-text="0">0</span>
          <span className="nf-code nf-glitch" data-text="4">4</span>
        </div>

        <div className="nf-divider" />
        <p className="nf-title">PÁGINA NO ENCONTRADA</p>
        <p className="nf-sub">
          Parece que esta página fue destruida en la batalla.<br />
          Mientras Spider-Man y Venom se pelean, tú vuelve al portal.
        </p>
        <button className="nf-btn" onClick={handleBack}>
          <span className="nf-btn-arrow">←</span>
          {isAuth ? 'Volver al portal' : 'Ir al inicio'}
        </button>
      </div>
    </div>
  );
}

useGLTF.preload('/spiderman-venom.glb');