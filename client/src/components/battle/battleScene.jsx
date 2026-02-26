import { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF, Environment, ContactShadows, OrbitControls } from '@react-three/drei';
import './battle.css';

function Fighter({ path, position, scale, rotationY, floatSpeed = 1, floatAmplitude = 0.08, onLoad }) {
  const { scene } = useGLTF(path);
  const ref = useRef();

    useEffect(() => {
    if (scene) onLoad?.();
  }, [scene, onLoad]);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.position.y =
      position[1] + Math.sin(state.clock.elapsedTime * floatSpeed) * floatAmplitude;
    ref.current.rotation.z =
      Math.sin(state.clock.elapsedTime * floatSpeed * 0.5) * 0.03;
  });

  return (
    <primitive
      ref={ref}
      object={scene}
      position={position}
      scale={scale}
      rotation={[0, rotationY, 0]}
    />
  );
}

function Background() {
  const { scene } = useGLTF('/ring.glb');
  return (
    <primitive
      object={scene}
      position={[0, -11, -2]}  
      scale={4}                 
      rotation={[0, 0, 0]}
    />
  );
}

function ClashParticles() {
  const particles = Array.from({ length: 18 }, (_, i) => ({
    id: i,
    angle: (i / 18) * Math.PI * 2,
    radius: 0.3 + (i % 4) * 0.2,
    speed:  0.8 + (i % 3) * 0.4,
    color:  i % 2 === 0 ? '#44ff66' : '#aa44ff',
  }));

  return (
    <>
      {particles.map((p) => (
        <ParticleDot key={p.id} {...p} />
      ))}
    </>
  );
}

function ParticleDot({ angle, radius, speed, color }) {
  const ref = useRef();
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime * speed;
    ref.current.position.x = Math.cos(t + angle) * radius;
    ref.current.position.y = 1.5 + Math.sin(t * 1.3 + angle) * radius * 0.6;
    ref.current.position.z = Math.sin(t + angle) * radius * 0.3;
    const pulse = 0.6 + Math.abs(Math.sin(t * 2)) * 0.8;
    ref.current.scale.setScalar(pulse);
  });
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.035, 8, 8]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={3} />
    </mesh>
  );
}

function FighterLoader({ position, color }) {
  const ref = useRef();
  useFrame(() => { if (ref.current) ref.current.rotation.y += 0.03; });
  return (
    <mesh ref={ref} position={position}>
      <capsuleGeometry args={[0.4, 1.2, 8, 16]} />
      <meshStandardMaterial color={color} wireframe opacity={0.5} transparent />
    </mesh>
  );
}

function Scene({ onHulkLoad, onVenomLoad }) {
  return (
    <>
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        minPolarAngle={Math.PI / 4}
        maxPolarAngle={Math.PI / 1.6}
      />
      <pointLight position={[-4, 3, 2]} intensity={6} color="#22dd44" distance={12} />
      <pointLight position={[-5, 0, 1]} intensity={3} color="#115522" distance={8} />
      <pointLight position={[4, 3, 2]}  intensity={6}  color="#9922cc" distance={12} />
      <pointLight position={[5, 0, 1]}  intensity={3}  color="#440066" distance={8} />

      <ambientLight intensity={0.18} />
      <directionalLight position={[0, 8, 6]} intensity={1.2} color="#ffffff" />

      <pointLight position={[0, 1.5, 1.5]} intensity={8} color="#ffffff" distance={4} />

      <Environment preset="night" />

      <Suspense fallback={<FighterLoader position={[-2.8, 0, 0]} color="#22dd44" />}>
      <Background/>
        <Fighter
          path="/hulk.glb"
          position={[-2.8, -6.5, 3]}
          scale={0.03}
          rotationY={Math.PI * 1.5} 
          floatSpeed={0.9}
          floatAmplitude={0.1}
          onLoad={onHulkLoad}
        />
      </Suspense>

      <Suspense fallback={<FighterLoader position={[2.8, 0, 0]} color="#9922cc" />}>
        <Fighter
          path="/venom.glb"
          position={[2.8, 0.7, 0]}
          scale={1}
          rotationY={-Math.PI * -0.2}
          floatSpeed={1.1}
          floatAmplitude={0.12}
          onLoad={onVenomLoad} 
        />
      </Suspense>

      <ContactShadows
        position={[0, -10, 0]}
        opacity={0.55}
        scale={14}
        blur={3}
        color="#000000"
      />
    </>
  );
}

export default function BattleScene() {
  const [hulkLoaded, setHulkLoaded] = useState(false);
  const [venomLoaded, setVenomLoaded] = useState(false);
  const allLoaded = hulkLoaded && venomLoaded;
    
  return (
    <div className="battle-wrap">
       {!allLoaded && (
        <div style={{
          position: 'absolute', inset: 0, zIndex: 20,
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
          background: '#05050a', gap: '1rem'
        }}>
          <span style={{ fontFamily: 'Bebas Neue', fontSize: '1.4rem', background: '#e23636', color: '#fff', padding: '3px 14px 0', borderRadius: '3px', letterSpacing: '3px' }}>MARVEL</span>
          <div style={{ width: '200px', height: '3px', background: '#222', borderRadius: '2px', overflow: 'hidden' }}>
            <div style={{ height: '100%', background: '#e23636', animation: 'cd-fill 1.6s ease-in-out infinite' }} />
          </div>
          <span style={{ fontFamily: 'Barlow', fontSize: '0.72rem', letterSpacing: '4px', color: '#444', textTransform: 'uppercase' }}>Cargando batalla...</span>
        </div>
      )}

      <div className="battle-glow battle-glow--hulk"  />
      <div className="battle-glow battle-glow--venom" />


      <div className="battle-grid" />

      <Canvas
        camera={{ position: [0, 1.8, 11], fov: 50 }}
        style={{ width: '100%', height: '100%' }}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
        shadows
      >
        <Scene 
        onHulkLoad={() => setHulkLoaded(true)} 
        onVenomLoad={() => setVenomLoaded(true)} />
      </Canvas>

      <div className="battle-label battle-label--left">
        <span className="battle-label-name">HULK<span className="battle-label-red">BUSTER</span></span>
        <span className="battle-label-sub">Iron Man MK44</span>
      </div>
      <div className="battle-label battle-label--right">
        <span className="battle-label-name">VENOM</span>
        <span className="battle-label-sub">Simbionte</span>
      </div>
      <div className="battle-fade-bottom" />
    </div>
  );
}

useGLTF.preload('/ring.glb');
useGLTF.preload('/hulkbuster.glb');
useGLTF.preload('/venom.glb');