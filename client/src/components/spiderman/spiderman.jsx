import { Suspense, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { useGLTF, OrbitControls, Environment } from '@react-three/drei';

function SpiderModelMesh({onLoad}) {
  const { scene } = useGLTF('/spiderman.glb');

    useEffect(() => {
    if (scene) onLoad?.(); 
  }, [scene, onLoad]);

  return (
    <primitive
      object={scene}
      scale={2.2}
      position={[0, -1.8, 0]}
    />
  );
}

function Loader() {
  return (
    <mesh>
      <sphereGeometry args={[0.4, 16, 16]} />
      <meshStandardMaterial color="#e23636" wireframe />
    </mesh>
  );
}

export default function SpiderModel({onLoad}) {
  return (
    <div className="spider3d-wrap">
      <Canvas
        camera={{ position: [0, 0.5, 70], fov: 45 }}
        style={{ width: '700px', height: '700px', display: 'block' }}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={0.4} />
        <directionalLight position={[-3, 4, 3]}  intensity={2.5} color="#ff4444" />
        <directionalLight position={[4, 2, -2]}   intensity={1.2} color="#6699ff" />
        <directionalLight position={[0, -2, -4]}  intensity={0.8} color="#ff2222" />
        <pointLight       position={[0, -2, 2]}   intensity={1.5} color="#e23636" />

        <Environment preset="night" />

        <Suspense fallback={<Loader />}>
          <SpiderModelMesh onLoad={onLoad} />
        </Suspense>

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          minPolarAngle={Math.PI / 4}
          maxPolarAngle={Math.PI / 1.5}
        />
      </Canvas>
      <div className="spider3d-glow" />
    </div>
  );
}