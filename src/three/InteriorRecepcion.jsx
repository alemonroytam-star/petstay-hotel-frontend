
import { useState, useRef, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import {
  OrbitControls,
  RoundedBox,
  Text,
  Billboard,
  useTexture
} from '@react-three/drei';
import { Link } from 'react-router-dom';
import PersonajesRecepcion from './PersonajesRecepcion';
import logoPetstay from '../assets/logo-petstay.png';

const colores = {
  verde: '#24594d',
  naranja: '#ef8525',
  crema: '#f4ead8',
  madera: '#a87c50',
  blanco: '#faf9f5',
  oscuro: '#263b35',
  vidrio: '#91c7d8'
};

function Caja({
  size,
  position,
  color,
  rotation = [0, 0, 0],
  radio = 0.025
}) {
  return (
    <RoundedBox
      args={size}
      position={position}
      rotation={rotation}
      radius={radio}
      smoothness={2}
      castShadow
      receiveShadow
    >
      <meshStandardMaterial color={color} />
    </RoundedBox>
  );
}

function Planta({ position, escala = 1 }) {
  return (
    <group position={position} scale={escala}>
      <mesh position={[0, 0.22, 0]} castShadow>
        <cylinderGeometry args={[0.28, 0.21, 0.44, 20]} />
        <meshStandardMaterial color="#c68c58" />
      </mesh>

      <mesh position={[0, 0.65, 0]}>
        <cylinderGeometry args={[0.035, 0.045, 0.6, 12]} />
        <meshStandardMaterial color="#745336" />
      </mesh>

      {Array.from({ length: 7 }, (_, i) => {
        const angulo = (i / 7) * Math.PI * 2;

        return (
          <mesh
            key={i}
            position={[
              Math.cos(angulo) * 0.22,
              0.95 + (i % 3) * 0.14,
              Math.sin(angulo) * 0.22
            ]}
            rotation={[0, angulo, 0.45]}
            scale={[0.19, 0.42, 0.14]}
            castShadow
          >
            <sphereGeometry args={[1, 12, 12]} />
            <meshStandardMaterial
              color={i % 2 === 0 ? '#438b59' : '#286346'}
            />
          </mesh>
        );
      })}
    </group>
  );
}

function LogoOficial() {
  const textura = useTexture(logoPetstay);

  const proporcion =
    (textura.image?.width || 1) /
    (textura.image?.height || 1);

  const ancho = Math.min(2.8, 1.15 * proporcion);
  const alto = ancho / proporcion;

  return (
    <mesh position={[0, 2.43, -3.98]}>
      <planeGeometry args={[ancho, alto]} />
      <meshBasicMaterial
        map={textura}
        transparent
        alphaTest={0.02}
        toneMapped={false}
      />
    </mesh>
  );
}

function Computador({ position }) {
  return (
    <group position={position} rotation={[0, Math.PI, 0]}>
      <Caja
        size={[0.65, 0.42, 0.07]}
        position={[0, 0.38, 0]}
        color="#263238"
      />

      <mesh position={[0, 0.38, 0.043]}>
        <planeGeometry args={[0.57, 0.34]} />
        <meshStandardMaterial
          color="#8bbdce"
          emissive="#75b5c9"
          emissiveIntensity={0.3}
        />
      </mesh>

      <Text
        position={[0, 0.44, 0.052]}
        fontSize={0.07}
        color="#173f36"
      >
        PETSTAY
      </Text>

      <Caja
        size={[0.08, 0.2, 0.08]}
        position={[0, 0.12, 0]}
        color="#39454b"
      />

      <Caja
        size={[0.32, 0.035, 0.23]}
        position={[0, 0.025, 0]}
        color="#39454b"
      />

      <Caja
        size={[0.48, 0.035, 0.19]}
        position={[0, 0.03, 0.38]}
        color="#30383d"
      />

      <Caja
        size={[0.1, 0.04, 0.16]}
        position={[0.36, 0.035, 0.38]}
        color="#30383d"
      />
    </group>
  );
}

function Sofa({ position }) {
  return (
    <group position={position} rotation={[0, Math.PI / 2, 0]}>
      <Caja
        size={[2.5, 0.25, 0.95]}
        position={[0, 0.22, 0]}
        color={colores.madera}
      />

      <Caja
        size={[2.5, 0.25, 0.95]}
        position={[0, 0.43, 0]}
        color="#c6d9ce"
        radio={0.09}
      />

      <Caja
        size={[2.5, 0.65, 0.22]}
        position={[0, 0.76, -0.38]}
        color="#779e8b"
        radio={0.08}
      />

      {[-1.12, 1.12].map((x) => (
        <Caja
          key={x}
          size={[0.25, 0.5, 0.95]}
          position={[x, 0.55, 0]}
          color="#779e8b"
          radio={0.08}
        />
      ))}

      {[-0.75, 0.75].map((x, i) => (
        <Caja
          key={x}
          size={[0.42, 0.42, 0.16]}
          position={[x, 0.78, -0.19]}
          color={i === 0 ? colores.naranja : colores.crema}
          radio={0.07}
        />
      ))}
    </group>
  );
}

function Etiqueta({ texto, position, activa }) {
  return (
    <Billboard position={position} follow>
      <mesh renderOrder={10}>
        <planeGeometry args={[2.65, 0.48]} />
        <meshBasicMaterial
          color={activa ? colores.naranja : colores.verde}
          depthTest={false}
          depthWrite={false}
        />
      </mesh>

      <Text
        position={[0, 0, 0.02]}
        fontSize={0.18}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
        renderOrder={11}
        material-depthTest={false}
        material-depthWrite={false}
      >
        {texto}
      </Text>
    </Billboard>
  );
}

function ZonaInteractiva({
  children,
  nombre,
  seleccionar,
  activa
}) {
  const [hover, setHover] = useState(false);

  return (
    <group
      onClick={(event) => {
        event.stopPropagation();

        if (event.delta <= 5) {
          seleccionar(nombre);
        }
      }}
      onPointerOver={(event) => {
        event.stopPropagation();
        setHover(true);
      }}
      onPointerOut={() => setHover(false)}
    >
      {children}

      {(hover || activa) && (
        <pointLight
          position={[0, 2.5, 0]}
          color="#ffc078"
          intensity={4}
          distance={5}
        />
      )}
    </group>
  );
}

function Mostrador({ seleccionar, area }) {
  return (
    <group position={[0, 0, -2.25]}>
      <ZonaInteractiva
        nombre="Recepción"
        seleccionar={seleccionar}
        activa={area === 'Recepción'}
      >
        <Caja
          size={[4.4, 1.05, 0.9]}
          position={[0, 0.55, 0]}
          color={colores.verde}
        />

        <Caja
          size={[4.6, 0.14, 1.05]}
          position={[0, 1.12, 0]}
          color={colores.madera}
        />

        {Array.from({ length: 15 }, (_, i) => (
          <Caja
            key={i}
            size={[0.12, 0.83, 0.05]}
            position={[-1.95 + i * 0.28, 0.55, 0.48]}
            color="#397362"
          />
        ))}

        <Caja
          size={[1.9, 0.4, 0.07]}
          position={[0, 0.62, 0.53]}
          color={colores.crema}
        />

        <Text
          position={[0, 0.62, 0.58]}
          fontSize={0.24}
          color={colores.verde}
        >
          PetStay
        </Text>

        <Computador position={[-1.25, 1.2, 0]} />
        <Computador position={[1.25, 1.2, 0]} />

        <Caja
          size={[0.35, 0.05, 0.28]}
          position={[0, 1.22, 0.2]}
          color="#ffffff"
        />

        <mesh position={[0, 0.12, 0.47]}>
          <boxGeometry args={[4.1, 0.035, 0.035]} />
          <meshStandardMaterial
            color="#ffdf9e"
            emissive="#ffc66b"
            emissiveIntensity={1.6}
          />
        </mesh>

        <Etiqueta
          texto="Registro de huéspedes"
          position={[0, 2.35, 0.7]}
          activa={area === 'Recepción'}
        />
      </ZonaInteractiva>
    </group>
  );
}

function SalaEspera({ seleccionar, area }) {
  return (
    <group position={[-3.05, 0, 1.25]}>
      <ZonaInteractiva
        nombre="Sala de espera"
        seleccionar={seleccionar}
        activa={area === 'Sala de espera'}
      >
        <Caja
          size={[3.1, 0.035, 3.2]}
          position={[0, 0.065, 0]}
          color="#d8c5a7"
        />

        <Sofa position={[-0.95, 0.05, 0]} />

        <mesh position={[0.35, 0.25, 0]} castShadow>
          <cylinderGeometry args={[0.12, 0.18, 0.5, 20]} />
          <meshStandardMaterial color={colores.madera} />
        </mesh>

        <mesh position={[0.35, 0.52, 0]} castShadow>
          <cylinderGeometry args={[0.65, 0.65, 0.1, 24]} />
          <meshStandardMaterial color={colores.madera} />
        </mesh>

        <Caja
          size={[0.35, 0.045, 0.25]}
          position={[0.35, 0.6, 0]}
          color={colores.verde}
        />

        <Planta
          position={[0.7, 0.58, -0.2]}
          escala={0.23}
        />

        <Etiqueta
          texto="Sala de espera"
          position={[0, 2.15, 0.3]}
          activa={area === 'Sala de espera'}
        />
      </ZonaInteractiva>
    </group>
  );
}

function ZonaInformacion({ seleccionar, area }) {
  return (
    <group position={[3.05, 0, 1.15]}>
      <ZonaInteractiva
        nombre="Información"
        seleccionar={seleccionar}
        activa={area === 'Información'}
      >
        <Caja
          size={[1.7, 0.85, 0.65]}
          position={[0, 0.45, 0]}
          color={colores.madera}
        />

        <Caja
          size={[1.8, 0.1, 0.75]}
          position={[0, 0.93, 0]}
          color={colores.crema}
        />

        <Caja
          size={[1.6, 0.95, 0.1]}
          position={[0, 1.65, -0.25]}
          color={colores.oscuro}
        />

        <mesh position={[0, 1.65, -0.18]}>
          <planeGeometry args={[1.48, 0.83]} />
          <meshStandardMaterial
            color="#e0eee6"
            emissive="#9fcdb4"
            emissiveIntensity={0.2}
          />
        </mesh>

        <Text
          position={[0, 1.86, -0.15]}
          fontSize={0.15}
          color={colores.verde}
        >
          BIENVENIDOS
        </Text>

        <Text
          position={[0, 1.58, -0.15]}
          fontSize={0.19}
          color={colores.verde}
        >
          PETSTAY
        </Text>

        <Text
          position={[0, 1.34, -0.15]}
          fontSize={0.1}
          color="#526d60"
        >
          HOTEL & RESORT
        </Text>

        {[-0.5, 0, 0.5].map((x, i) => (
          <Caja
            key={x}
            size={[0.32, 0.045, 0.4]}
            position={[x, 1.02, 0.1]}
            color={
              [colores.verde, colores.naranja, '#b4d3c4'][i]
            }
          />
        ))}

        <Etiqueta
          texto="Información y servicios"
          position={[0, 2.65, 0.1]}
          activa={area === 'Información'}
        />
      </ZonaInteractiva>
    </group>
  );
}

function PuertasVidrio({ salir }) {
  return (
    <group position={[0, 0, 4.15]}>
      <Caja
        size={[3.4, 0.15, 0.18]}
        position={[0, 2.75, 0]}
        color={colores.oscuro}
      />

      {[-1.65, 1.65].map((x) => (
        <Caja
          key={x}
          size={[0.12, 2.8, 0.18]}
          position={[x, 1.4, 0]}
          color={colores.oscuro}
        />
      ))}

      {[-1, 1].map((lado) => (
        <group
          key={lado}
          position={[lado * 1.55, 0, 0]}
          rotation={[0, lado * Math.PI / 3, 0]}
        >
          <group position={[-lado * 0.72, 0, 0]}>
            <mesh position={[0, 1.35, 0]}>
              <boxGeometry args={[1.38, 2.6, 0.045]} />
              <meshStandardMaterial
                color="#a9d7df"
                transparent
                opacity={0.2}
                roughness={0.15}
                depthWrite={false}
              />
            </mesh>

            {[-0.69, 0.69].map((x) => (
              <Caja
                key={x}
                size={[0.065, 2.65, 0.08]}
                position={[x, 1.35, 0]}
                color={colores.oscuro}
              />
            ))}

            {[0.05, 2.65].map((y) => (
              <Caja
                key={y}
                size={[1.4, 0.065, 0.08]}
                position={[0, y, 0]}
                color={colores.oscuro}
              />
            ))}

            <Caja
              size={[0.07, 0.38, 0.09]}
              position={[-lado * 0.48, 1.3, 0.08]}
              color="#c1c8c8"
            />
          </group>
        </group>
      ))}

      <group
        onClick={(event) => {
          event.stopPropagation();

          if (event.delta <= 5) {
            salir();
          }
        }}
      >
        <Etiqueta
          texto="Salir al resort"
          position={[0, 3.15, 0]}
          activa={false}
        />
      </group>
    </group>
  );
}

function ZonaMascotas() {
  return (
    <group position={[3.8, 0.05, 3]}>
      <Caja
        size={[1.65, 0.035, 0.95]}
        position={[0, 0.025, 0]}
        color="#a9cbb7"
      />

      {[-0.43, 0.43].map((x, i) => (
        <group key={x} position={[x, 0.08, 0]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.27, 0.2, 0.13, 24]} />
            <meshStandardMaterial color="#b7c1c1" />
          </mesh>

          <mesh position={[0, 0.07, 0]}>
            <cylinderGeometry args={[0.22, 0.22, 0.025, 24]} />
            <meshStandardMaterial
              color={i === 0 ? '#76b9dc' : '#a47642'}
            />
          </mesh>
        </group>
      ))}

      <Text
        position={[0, 0.055, 0.34]}
        rotation={[-Math.PI / 2, 0, 0]}
        fontSize={0.12}
        color={colores.verde}
      >
        PET FRIENDLY
      </Text>
    </group>
  );
}

function Lampara({ position }) {
  return (
    <group position={position}>
      <mesh position={[0, -0.2, 0]}>
        <cylinderGeometry args={[0.025, 0.025, 0.4, 12]} />
        <meshStandardMaterial color="#3c4540" />
      </mesh>

      <mesh position={[0, -0.5, 0]}>
        <cylinderGeometry args={[0.15, 0.36, 0.3, 24]} />
        <meshStandardMaterial color={colores.naranja} />
      </mesh>

      <mesh position={[0, -0.66, 0]}>
        <sphereGeometry args={[0.12, 12, 12]} />
        <meshStandardMaterial
          color="#fff2c6"
          emissive="#ffe0a0"
          emissiveIntensity={2}
        />
      </mesh>

      <pointLight
        position={[0, -0.75, 0]}
        color="#ffe3b0"
        intensity={5}
        distance={6}
      />
    </group>
  );
}

function Escenario({ seleccionar, area, salir }) {
  return (
    <group>
      <Caja
        size={[11, 0.35, 9]}
        position={[0, -0.2, 0]}
        color={colores.verde}
        radio={0.08}
      />

      <Caja
        size={[10.8, 0.08, 8.8]}
        position={[0, -0.015, 0]}
        color={colores.crema}
      />

      {/* Piso de baldosas */}
      {Array.from({ length: 10 }, (_, x) =>
        Array.from({ length: 8 }, (_, z) => (
          <mesh
            key={`${x}-${z}`}
            position={[
              -4.86 + x * 1.08,
              0.035,
              -3.85 + z * 1.1
            ]}
            receiveShadow
          >
            <boxGeometry args={[1.06, 0.025, 1.08]} />
            <meshStandardMaterial
              color={
                (x + z) % 2 === 0 ? '#f1e8d8' : '#e8ddcb'
              }
            />
          </mesh>
        ))
      )}

      <Caja
        size={[10.8, 3.3, 0.2]}
        position={[0, 1.65, -4.3]}
        color={colores.blanco}
      />

      {[-5.3, 5.3].map((x) => (
        <group key={x}>
          <Caja
            size={[0.2, 1.1, 8.6]}
            position={[x, 0.55, 0]}
            color={colores.blanco}
          />

          <Caja
            size={[0.24, 0.09, 8.6]}
            position={[x, 1.13, 0]}
            color={colores.madera}
          />
        </group>
      ))}

      <Caja
        size={[5.2, 2.9, 0.12]}
        position={[0, 1.55, -4.12]}
        color={colores.verde}
      />

      {/* Logo oficial */}
      <Caja
        size={[3.25, 1.38, 0.08]}
        position={[0, 2.43, -4.055]}
        color="#ffffff"
        radio={0.07}
      />

      <Suspense fallback={null}>
        <LogoOficial />
      </Suspense>

      <Text
        position={[0, 1.48, -4.03]}
        fontSize={0.15}
        color="#f4ead8"
      >
        Un segundo hogar para cada mascota
      </Text>

      {/* Ventanales */}
      {[-3.95, 3.95].map((x) => (
        <group key={x} position={[x, 1.85, -4.15]}>
          <Caja
            size={[2.15, 1.8, 0.15]}
            position={[0, 0, 0]}
            color={colores.oscuro}
          />

          <Caja
            size={[1.98, 1.62, 0.08]}
            position={[0, 0, 0.1]}
            color={colores.vidrio}
          />

          <Caja
            size={[0.065, 1.65, 0.12]}
            position={[0, 0, 0.16]}
            color="#ffffff"
          />

          <Caja
            size={[2, 0.065, 0.12]}
            position={[0, 0, 0.16]}
            color="#ffffff"
          />
        </group>
      ))}

      <Mostrador seleccionar={seleccionar} area={area} />
      <SalaEspera seleccionar={seleccionar} area={area} />
      <ZonaInformacion seleccionar={seleccionar} area={area} />

      <Planta position={[-4.6, 0.05, -3.3]} />
      <Planta position={[4.6, 0.05, -3.3]} />
      <Planta position={[-4.65, 0.05, 3.55]} />
      <Planta position={[4.65, 0.05, 3.55]} />

      {/* Camino central */}
      <Caja
        size={[1.9, 0.025, 3.2]}
        position={[0, 0.065, 0.5]}
        color="#c9d8c9"
      />

      <Caja
        size={[2.6, 0.035, 1.25]}
        position={[0, 0.075, 3.5]}
        color={colores.verde}
      />

      <Text
        position={[0, 0.1, 3.5]}
        rotation={[-Math.PI / 2, 0, 0]}
        fontSize={0.27}
        color="#ffffff"
      >
        BIENVENIDOS
      </Text>

      {/* Soporte de iluminación */}
      <Caja
        size={[4.5, 0.14, 0.2]}
        position={[0, 3.45, -2.2]}
        color={colores.oscuro}
      />

      {[-2.15, 2.15].map((x) => (
        <Caja
          key={x}
          size={[0.13, 0.14, 2.1]}
          position={[x, 3.45, -3.2]}
          color={colores.oscuro}
        />
      ))}

      <Lampara position={[-1.5, 3.4, -2.2]} />
      <Lampara position={[1.5, 3.4, -2.2]} />

      <PuertasVidrio salir={salir} />
      <ZonaMascotas />

      {/* Personajes animados */}
      <PersonajesRecepcion />
    </group>
  );
}

const informacion = {
  'Recepción': {
    titulo: 'Registro de huéspedes',
    descripcion:
      'Consulta las reservas y gestiona la llegada de las mascotas al hotel.',
    ruta: '/reservas',
    boton: 'Gestionar reservas'
  },
  'Sala de espera': {
    titulo: 'Sala de espera',
    descripcion:
      'Un espacio cómodo para los propietarios y sus mascotas.',
    ruta: '/mascotas',
    boton: 'Consultar mascotas'
  },
  'Información': {
    titulo: 'Información y servicios',
    descripcion:
      'Conoce los servicios disponibles en PetStay Hotel & Resort.',
    ruta: '/servicios',
    boton: 'Consultar servicios'
  }
};

export default function InteriorRecepcion({ salir }) {
  const [area, setArea] = useState(null);
  const controles = useRef();

  const boton = {
    padding: '12px 18px',
    border: 'none',
    borderRadius: '12px',
    cursor: 'pointer',
    fontWeight: 'bold'
  };

  function restablecerVista() {
    controles.current?.reset();
    setArea(null);
  }

  return (
    <div
      style={{
        width: '100%',
        background: '#173f36',
        borderRadius: '20px',
        overflow: 'hidden',
        color: '#ffffff'
      }}
    >
      <div
        style={{
          padding: '24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '15px'
        }}
      >
        <div>
          <span
            style={{
              color: '#f3b878',
              fontSize: '12px',
              letterSpacing: '1.5px'
            }}
          >
            PETSTAY HOTEL & RESORT
          </span>

          <h2 style={{ margin: '8px 0' }}>
            Recepción y bienvenida
          </h2>

          <p style={{ margin: 0, color: '#c9e2d7' }}>
            Explora el primer espacio de nuestros huéspedes.
          </p>
        </div>

        <button
          onClick={salir}
          style={{
            ...boton,
            background: '#ef8525',
            color: '#ffffff'
          }}
        >
          ← Volver al hotel
        </button>
      </div>

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '10px',
          padding: '12px'
        }}
      >
        {Object.keys(informacion).map((nombre) => (
          <button
            key={nombre}
            aria-pressed={area === nombre}
            onClick={() => setArea(nombre)}
            style={{
              ...boton,
              background:
                area === nombre ? '#ef8525' : '#dcebe3',
              color:
                area === nombre ? '#ffffff' : '#24594d'
            }}
          >
            {nombre}
          </button>
        ))}

        <button
          onClick={restablecerVista}
          style={{
            ...boton,
            background: '#397362',
            color: '#ffffff'
          }}
        >
          ↻ Restablecer vista
        </button>
      </div>

      <div
        style={{
          width: '100%',
          height: 'clamp(360px, 55vw, 560px)',
          position: 'relative'
        }}
      >
        <Canvas
          shadows
          dpr={[1, 1.5]}
          camera={{
            position: [11, 11, 15],
            fov: 42
          }}
        >
          <color attach="background" args={['#dce8df']} />

          <ambientLight intensity={1.05} />

          <hemisphereLight
            args={['#fff8ec', '#829d87', 0.8]}
          />

          <directionalLight
            position={[6, 12, 8]}
            intensity={2.3}
            color="#fff4df"
            castShadow
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
            shadow-camera-left={-8}
            shadow-camera-right={8}
            shadow-camera-top={8}
            shadow-camera-bottom={-8}
            shadow-normalBias={0.02}
          />

          <directionalLight
            position={[-6, 5, 3]}
            intensity={0.65}
            color="#d8edff"
          />

          <Suspense fallback={null}>
            <Escenario
              seleccionar={setArea}
              area={area}
              salir={salir}
            />
          </Suspense>

          <OrbitControls
            ref={controles}
            makeDefault
            enableDamping
            enableZoom
            enablePan
            minDistance={4}
            maxDistance={32}
            maxPolarAngle={Math.PI / 2.1}
            target={[0, 0.8, 0]}
          />
        </Canvas>
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          flexWrap: 'wrap',
          gap: '18px',
          padding: '14px',
          color: '#c9e2d7',
          fontSize: '13px'
        }}
      >
        <span>🖱️ Arrastra para girar</span>
        <span>🔍 Acerca para explorar</span>
        <span>🐾 Selecciona un espacio</span>
      </div>

      <div
        style={{
          padding: '24px',
          background: 'rgba(255,255,255,0.06)'
        }}
      >
        {area ? (
          <>
            <h3 style={{ marginTop: 0 }}>
              {informacion[area].titulo}
            </h3>

            <p style={{ color: '#dcebe3' }}>
              {informacion[area].descripcion}
            </p>

            <Link
              to={informacion[area].ruta}
              style={{
                ...boton,
                display: 'inline-block',
                background: '#ef8525',
                color: '#ffffff',
                textDecoration: 'none'
              }}
            >
              {informacion[area].boton} →
            </Link>
          </>
        ) : (
          <>
            <h3 style={{ marginTop: 0 }}>
              Bienvenido a PetStay
            </h3>

            <p style={{ color: '#dcebe3' }}>
              Selecciona un espacio de la recepción para
              conocer sus funciones.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
