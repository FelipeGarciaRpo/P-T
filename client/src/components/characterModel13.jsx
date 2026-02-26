// characterModel1.jsx
import { Suspense, useEffect, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF, OrbitControls, Environment } from '@react-three/drei';
import * as THREE from 'three';

function Mesh({ onLoad }) {
  const { scene } = useGLTF('/characters/13.glb');
  const ref = useRef();
  const groupRef = useRef();

  useEffect(() => {
    if (!scene || !groupRef.current) return;
    scene.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(scene);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const scale = 44 / Math.max(size.x, size.y, size.z); 
    groupRef.current.scale.setScalar(scale);
    groupRef.current.position.set(-center.x * scale, -box.min.y * scale, -center.z * scale);
    onLoad?.();
  }, [scene, onLoad]);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.position.y = Math.sin(state.clock.elapsedTime * 0.7) * 0.08;
    ref.current.rotation.y += 0.003;
  });

  return (
    <group ref={ref}>
      <group ref={groupRef}>
        <primitive object={scene} />
      </group>
    </group>
  );
}

export default function CharacterModel1({ onLoad }) {
  return (
    <div className="char-model-wrap">
      <Canvas camera={{ position: [0, 175, 70], fov: 30 }} style={{ width: '100%', height: '100%' }} gl={{ alpha: true, antialias: true }}>
        <ambientLight intensity={0.3} />
        <directionalLight position={[-3, 5, 3]} intensity={2} color="#ffffff" />
        <directionalLight position={[3, -2, -2]} intensity={1} color="#ff4444" />
        <pointLight position={[0, 3, 3]} intensity={2} color="#e23636" distance={10} />
        <Environment preset="night" />
        <Suspense fallback={null}>
          <Mesh onLoad={onLoad} />
        </Suspense>
        <OrbitControls enableZoom={false} enablePan={false} minPolarAngle={Math.PI / 4} maxPolarAngle={Math.PI / 1.6} />
      </Canvas>
      <div className="char-model-glow" />
    </div>
  );
}