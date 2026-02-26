import { Suspense, useEffect, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF, OrbitControls, Environment, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

function CharacterMesh({ path, onLoad, targetSize = 20 }) {
  const { scene } = useGLTF(path);
  const ref = useRef();
  const groupRef = useRef();

useEffect(() => {
  if (!scene || !groupRef.current) return;

  scene.scale.set(1, 1, 1);
  scene.position.set(0, 0, 0);
  scene.rotation.set(0, 0, 0);

  scene.updateMatrixWorld(true);

  const box = new THREE.Box3();
  let anyMesh = false;
  scene.traverse((obj) => {
    if (obj.isMesh) {
      anyMesh = true;
      const geom = obj.geometry;
      if (geom) {
        if (!geom.boundingBox) geom.computeBoundingBox();
        const geomBox = geom.boundingBox.clone();
        geomBox.applyMatrix4(obj.matrixWorld);
        box.union(geomBox);
      }
    }
  });

  if (!anyMesh) {
    box.setFromObject(scene);
  }
  const size = box.getSize(new THREE.Vector3());
  const center = box.getCenter(new THREE.Vector3());

  const maxAxis = Math.max(size.x, size.y, size.z) || 1;
  const scale = targetSize / maxAxis;

  groupRef.current.scale.setScalar(scale);

  groupRef.current.position.set(
    -center.x * scale,
    -box.min.y * scale, 
    -center.z * scale
  );

  scene.position.set(0, 0, 0);
  scene.rotation.set(0, 0, 0);
  scene.scale.set(1, 1, 1);

  onLoad?.();
}, [scene, onLoad, targetSize]);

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

function FallbackSphere({ color = '#e23636' }) {
  const ref = useRef();
  useFrame(() => { if (ref.current) ref.current.rotation.y += 0.01; });
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.4, 16, 16]} />
      <meshStandardMaterial color={color} wireframe />
    </mesh>
  );
}

export default function CharacterModel({ characterId, onLoad }) {
  const path = `/characters/${characterId}.glb`;

  return (
    <div className="char-model-wrap">
      <Canvas
        camera={{ position:[0, 175, 70], fov: 30  }}
        style={{ width: '100%', height: '100%' }}
        gl={{ alpha: true, antialias: true }}
        onCreated={({ gl }) => { return () => gl.dispose(); }}
      >
        <ambientLight intensity={0.3} />
        <directionalLight position={[-3, 5, 3]} intensity={2} color="#ffffff" />
        <directionalLight position={[3, -2, -2]} intensity={1} color="#ff4444" />
        <pointLight position={[0, 3, 3]} intensity={2} color="#e23636" distance={10} />

        <Environment preset="night" />

        <Suspense fallback={<FallbackSphere />}>
          <CharacterMesh path={path} onLoad={onLoad} />
        </Suspense>

        <OrbitControls
          enableZoom={true}
          enablePan={false}
          minPolarAngle={Math.PI / 4}
          maxPolarAngle={Math.PI / 1.6}
          minDistance={5}        
          maxDistance={500}
        />
      </Canvas>
      <div className="char-model-glow" />
    </div>
  );
}