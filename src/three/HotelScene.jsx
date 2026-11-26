
import { Canvas } from '@react-three/fiber';
import { OrbitControls, RoundedBox } from '@react-three/drei';

function Arbol({ position }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.4, 0]}>
        <cylinderGeometry args={[0.1, 0.15, 0.8, 12]} />
        <meshStandardMaterial color="#8b6045" />
      </mesh>

      <mesh position={[0, 1.1, 0]} castShadow>
        <sphereGeometry args={[0.55, 24, 24]} />
        <meshStandardMaterial color="#52966c" />
      </mesh>
    </group>
  );
}

function Cabana({ position }) {
  return (
    <group position={position}>
      <RoundedBox
        args={[1.5, 1.1, 1.4]}
        radius={0.06}
        position={[0, 0.55, 0]}
        castShadow
      >
        <meshStandardMaterial color="#e9d9bd" />
      </RoundedBox>

      <mesh
        position={[0, 1.4, 0]}
        rotation={[0, Math.PI / 4, 0]}
        castShadow
      >
        <coneGeometry args={[1.15, 0.7, 4]} />
        <meshStandardMaterial color="#24594d" />
      </mesh>

      <RoundedBox
        args={[0.45, 0.75, 0.08]}
        radius={0.04}
        position={[0, 0.38, 0.73]}
      >
        <meshStandardMaterial color="#87644d" />
      </RoundedBox>
    </group>
  );
}

function Resort() {
  return (
    <group>
      {/* Base del hotel */}
      <RoundedBox
        args={[7, 0.4, 6]}
        radius={0.2}
        position={[0, -0.2, 0]}
        receiveShadow
      >
        <meshStandardMaterial color="#8fbc83" />
      </RoundedBox>

      {/* Habitaciones */}
      <Cabana position={[-2, 0, -1.5]} />
      <Cabana position={[0, 0, -1.5]} />
      <Cabana position={[2, 0, -1.5]} />

      {/* Camino principal */}
      <RoundedBox
        args={[5.8, 0.05, 0.8]}
        radius={0.02}
        position={[0, 0.03, 0]}
      >
        <meshStandardMaterial color="#e8d9bd" />
      </RoundedBox>

      {/* Piscina */}
      <RoundedBox
        args={[2.3, 0.18, 1.6]}
        radius={0.08}
        position={[1.3, 0.09, 1.6]}
      >
        <meshStandardMaterial color="#e9e4d5" />
      </RoundedBox>

      <RoundedBox
        args={[2.05, 0.05, 1.35]}
        radius={0.02}
        position={[1.3, 0.2, 1.6]}
      >
        <meshStandardMaterial
          color="#63c9dc"
          roughness={0.15}
          metalness={0.2}
        />
      </RoundedBox>

      {/* Vegetación */}
      <Arbol position={[-3, 0, -2.3]} />
      <Arbol position={[3, 0, -2.3]} />
      <Arbol position={[-3, 0, 2]} />
      <Arbol position={[3, 0, 2.3]} />
      <Arbol position={[-1.6, 0, 2.3]} />

      {/* Zona de juegos */}
      <mesh position={[-1.7, 0.6, 1.3]} castShadow>
        <torusGeometry args={[0.5, 0.09, 16, 48]} />
        <meshStandardMaterial color="#dca75e" />
      </mesh>
    </group>
  );
}

export default function HotelScene() {
  return (
    <div style={{ width: '100%', height: '320px' }}>
      <Canvas
        shadows
        camera={{ position: [9, 7, 9], fov: 38 }}
        dpr={[1, 1.5]}
      >
        <ambientLight intensity={1.5} />

        <directionalLight
          position={[5, 10, 5]}
          intensity={2.5}
          castShadow
        />

        <Resort />

        <OrbitControls
          enablePan={false}
          enableZoom={true}
          autoRotate
          autoRotateSpeed={0.7}
          minDistance={7}
          maxDistance={20}
          maxPolarAngle={Math.PI / 2.2}
        />
      </Canvas>
    </div>
  );
}
