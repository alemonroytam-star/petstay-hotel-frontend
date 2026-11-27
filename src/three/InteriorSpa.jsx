
import { useState, useRef, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import {
  OrbitControls,
  RoundedBox,
  Text,
  Billboard
} from '@react-three/drei';
import { Link } from 'react-router-dom';
import PersonajesSpa from './PersonajesSpa';

const colores = {
  verde: '#24594d',
  menta: '#a8d5c4',
  naranja: '#ef8525',
  crema: '#f4ead8',
  madera: '#b88d60',
  blanco: '#fafaf7',
  oscuro: '#344640',
  metal: '#aebfc1',
  agua: '#82d1e1'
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

function Cilindro({
  position,
  superior,
  inferior,
  altura,
  color,
  rotation = [0, 0, 0]
}) {
  return (
    <mesh position={position} rotation={rotation} castShadow>
      <cylinderGeometry
        args={[superior, inferior, altura, 24]}
      />
      <meshStandardMaterial color={color} />
    </mesh>
  );
}

function Etiqueta({ texto, position, activa }) {
  return (
    <Billboard position={position} follow>
      <mesh renderOrder={10}>
        <planeGeometry args={[2.5, 0.48]} />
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

function Zona({
  nombre,
  seleccionar,
  area,
  children
}) {
  return (
    <group
      onClick={(event) => {
        event.stopPropagation();

        if (event.delta <= 5) {
          seleccionar(nombre);
        }
      }}
    >
      {children}

      {area === nombre && (
        <pointLight
          position={[0, 2.3, 0]}
          color="#ffc58b"
          intensity={4}
          distance={4}
        />
      )}
    </group>
  );
}

function Botella({
  position,
  color = '#a8d5c4',
  escala = 1
}) {
  return (
    <group position={position} scale={escala}>
      <Caja
        size={[0.18, 0.3, 0.15]}
        position={[0, 0.15, 0]}
        color={color}
        radio={0.04}
      />

      <Cilindro
        position={[0, 0.34, 0]}
        superior={0.055}
        inferior={0.055}
        altura={0.08}
        color="#ffffff"
      />

      <Caja
        size={[0.13, 0.13, 0.012]}
        position={[0, 0.15, 0.082]}
        color="#ffffff"
        radio={0.005}
      />
    </group>
  );
}

function Toallas({ position }) {
  return (
    <group position={position}>
      {['#ffffff', '#a8d5c4', '#f2bd83'].map(
        (color, i) => (
          <Caja
            key={i}
            size={[0.58, 0.13, 0.42]}
            position={[0, 0.07 + i * 0.13, 0]}
            color={color}
            radio={0.05}
          />
        )
      )}
    </group>
  );
}

function Planta({ position }) {
  return (
    <group position={position}>
      <Cilindro
        position={[0, 0.22, 0]}
        superior={0.28}
        inferior={0.21}
        altura={0.44}
        color="#c68c58"
      />

      {Array.from({ length: 7 }, (_, i) => {
        const angulo = i * Math.PI * 2 / 7;

        return (
          <mesh
            key={i}
            position={[
              Math.cos(angulo) * 0.19,
              0.75 + (i % 3) * 0.13,
              Math.sin(angulo) * 0.19
            ]}
            scale={[0.18, 0.38, 0.14]}
            rotation={[0, angulo, 0.4]}
            castShadow
          >
            <sphereGeometry args={[1, 12, 12]} />
            <meshStandardMaterial
              color={i % 2 ? '#286346' : '#438b59'}
            />
          </mesh>
        );
      })}
    </group>
  );
}

function Banera({ seleccionar, area }) {
  return (
    <group position={[-3.35, 0, -1.9]}>
      <Zona
        nombre="Baño"
        seleccionar={seleccionar}
        area={area}
      >
        {/* Base de la bañera */}
        <Caja
          size={[2.65, 0.78, 1.65]}
          position={[0, 0.43, 0]}
          color={colores.menta}
          radio={0.12}
        />

        {/* Fondo */}
        <Caja
          size={[2.55, 0.15, 1.55]}
          position={[0, 0.86, 0]}
          color="#ffffff"
          radio={0.06}
        />

        {/* Agua */}
        <Caja
          size={[2.3, 0.055, 1.3]}
          position={[0, 0.96, 0]}
          color={colores.agua}
          radio={0.035}
        />

        {/* Bordes */}
        {[-1.22, 1.22].map((x) => (
          <Caja
            key={x}
            size={[0.16, 0.38, 1.6]}
            position={[x, 1.06, 0]}
            color="#ffffff"
            radio={0.06}
          />
        ))}

        {[-0.72, 0.72].map((z) => (
          <Caja
            key={z}
            size={[2.5, 0.38, 0.16]}
            position={[0, 1.06, z]}
            color="#ffffff"
            radio={0.06}
          />
        ))}

        {/* Grifo */}
        <Cilindro
          position={[0.85, 1.5, -0.65]}
          superior={0.065}
          inferior={0.065}
          altura={0.55}
          color={colores.metal}
        />

        <Cilindro
          position={[0.85, 1.77, -0.42]}
          superior={0.065}
          inferior={0.065}
          altura={0.5}
          rotation={[Math.PI / 2, 0, 0]}
          color={colores.metal}
        />

        <Cilindro
          position={[0.85, 1.68, -0.17]}
          superior={0.065}
          inferior={0.085}
          altura={0.18}
          color={colores.metal}
        />

        {/* Escalones */}
        {[0, 1, 2].map((i) => (
          <Caja
            key={i}
            size={[0.85, 0.23 * (i + 1), 0.36]}
            position={[
              0,
              0.115 * (i + 1),
              1.72 - i * 0.36
            ]}
            color={colores.madera}
          />
        ))}

        {/* Espuma */}
        {Array.from({ length: 12 }, (_, i) => (
          <mesh
            key={i}
            position={[
              Math.sin(i * 2.4) * 0.95,
              1.03,
              Math.cos(i * 1.8) * 0.48
            ]}
            scale={[0.17, 0.09, 0.17]}
          >
            <sphereGeometry args={[1, 12, 12]} />
            <meshStandardMaterial color="#ffffff" />
          </mesh>
        ))}

        <Etiqueta
          texto="Baño y limpieza"
          position={[0, 2.85, 0]}
          activa={area === 'Baño'}
        />
      </Zona>
    </group>
  );
}

function MesaPeluqueria({ seleccionar, area }) {
  return (
    <group position={[0, 0, -0.45]}>
      <Zona
        nombre="Peluquería"
        seleccionar={seleccionar}
        area={area}
      >
        {/* Tapete de seguridad */}
        <Caja
          size={[2.6, 0.035, 2.5]}
          position={[0, 0.06, 0]}
          color="#b8d6c7"
        />

        {/* Base hidráulica */}
        <Caja
          size={[1.4, 0.15, 0.85]}
          position={[0, 0.12, 0]}
          color={colores.oscuro}
        />

        <Cilindro
          position={[0, 0.55, 0]}
          superior={0.17}
          inferior={0.24}
          altura={0.8}
          color={colores.metal}
        />

        {/* Mesa */}
        <Caja
          size={[1.95, 0.16, 1.05]}
          position={[0, 1, 0]}
          color={colores.verde}
          radio={0.09}
        />

        {/* Brazo de soporte */}
        <Cilindro
          position={[0.9, 1.65, -0.35]}
          superior={0.035}
          inferior={0.035}
          altura={1.2}
          color={colores.metal}
        />

        <Cilindro
          position={[0.48, 2.25, -0.35]}
          superior={0.035}
          inferior={0.035}
          altura={0.85}
          rotation={[0, 0, Math.PI / 2]}
          color={colores.metal}
        />

        {/* Carrito de herramientas */}
        <group position={[1.45, 0, 0.5]}>
          <Caja
            size={[0.65, 0.8, 0.6]}
            position={[0, 0.48, 0]}
            color={colores.blanco}
          />

          {[0.25, 0.48, 0.71].map((y) => (
            <group key={y}>
              <Caja
                size={[0.57, 0.18, 0.04]}
                position={[0, y, 0.32]}
                color={colores.menta}
              />

              <Caja
                size={[0.2, 0.035, 0.055]}
                position={[0, y, 0.36]}
                color={colores.metal}
              />
            </group>
          ))}

          <Caja
            size={[0.72, 0.08, 0.67]}
            position={[0, 0.92, 0]}
            color={colores.verde}
          />

          {/* Cepillos */}
          {[-0.18, 0.18].map((x) => (
            <Caja
              key={x}
              size={[0.13, 0.06, 0.35]}
              position={[x, 1, 0]}
              color={colores.naranja}
              radio={0.025}
            />
          ))}
        </group>

        <Etiqueta
          texto="Peluquería canina"
          position={[0, 3, 0]}
          activa={area === 'Peluquería'}
        />
      </Zona>
    </group>
  );
}

function Secador({ seleccionar, area }) {
  return (
    <group position={[3.4, 0, 1.2]}>
      <Zona
        nombre="Secado"
        seleccionar={seleccionar}
        area={area}
      >
        <Caja
          size={[2.7, 0.045, 2.5]}
          position={[0, 0.065, 0]}
          color="#b5d5c8"
          radio={0.1}
        />

        {/* Máquina de secado */}
        <group position={[0.8, 0, -0.65]}>
          <Caja
            size={[0.8, 0.9, 0.75]}
            position={[0, 0.52, 0]}
            color={colores.verde}
            radio={0.12}
          />

          <Caja
            size={[0.53, 0.2, 0.04]}
            position={[0, 0.78, 0.4]}
            color="#26302d"
          />

          <Text
            position={[0, 0.78, 0.43]}
            fontSize={0.085}
            color="#b7edca"
          >
            28 °C
          </Text>

          {[-0.18, 0, 0.18].map((x) => (
            <Cilindro
              key={x}
              position={[x, 0.5, 0.4]}
              superior={0.045}
              inferior={0.045}
              altura={0.06}
              rotation={[Math.PI / 2, 0, 0]}
              color={colores.naranja}
            />
          ))}

          <Cilindro
            position={[0, 1.35, 0]}
            superior={0.065}
            inferior={0.065}
            altura={0.9}
            color={colores.metal}
          />

          <Cilindro
            position={[-0.4, 1.78, 0]}
            superior={0.065}
            inferior={0.065}
            altura={0.85}
            rotation={[0, 0, Math.PI / 2]}
            color={colores.metal}
          />

          <Cilindro
            position={[-0.85, 1.65, 0.1]}
            superior={0.16}
            inferior={0.09}
            altura={0.3}
            rotation={[0.4, 0, -0.5]}
            color={colores.oscuro}
          />
        </group>

        {/* Cesta de toallas */}
        <Caja
          size={[0.65, 0.4, 0.6]}
          position={[-0.8, 0.23, -0.7]}
          color={colores.madera}
          radio={0.06}
        />

        <Toallas position={[-0.8, 0.45, -0.7]} />

        <Etiqueta
          texto="Secado y bienestar"
          position={[0, 2.65, 0]}
          activa={area === 'Secado'}
        />
      </Zona>
    </group>
  );
}

function Estanteria({ seleccionar, area }) {
  return (
    <group position={[3.45, 0, -3.35]}>
      <Zona
        nombre="Productos"
        seleccionar={seleccionar}
        area={area}
      >
        <Caja
          size={[2.65, 2.6, 0.12]}
          position={[0, 1.3, -0.3]}
          color={colores.verde}
        />

        {[-1.28, 1.28].map((x) => (
          <Caja
            key={x}
            size={[0.12, 2.6, 0.75]}
            position={[x, 1.3, 0]}
            color={colores.madera}
          />
        ))}

        {[0.2, 0.95, 1.7, 2.55].map((y) => (
          <Caja
            key={y}
            size={[2.65, 0.12, 0.75]}
            position={[0, y, 0]}
            color={colores.madera}
          />
        ))}

        {[0.27, 1.02, 1.77].map((y, fila) => (
          <group key={fila}>
            {Array.from({ length: 5 }, (_, i) => (
              <Botella
                key={i}
                position={[-1 + i * 0.38, y, 0.12]}
                color={[
                  '#ef8525',
                  '#a8d5c4',
                  '#e3d1a9',
                  '#82bfd1',
                  '#ffffff'
                ][(i + fila) % 5]}
                escala={0.9 + (i % 2) * 0.2}
              />
            ))}
          </group>
        ))}

        <Toallas position={[0.85, 1.77, 0.1]} />

        <Etiqueta
          texto="Productos de higiene"
          position={[0, 3.05, 0]}
          activa={area === 'Productos'}
        />
      </Zona>
    </group>
  );
}

function Ventana({ position }) {
  return (
    <group position={position}>
      <Caja
        size={[2.15, 1.75, 0.15]}
        position={[0, 0, 0]}
        color={colores.oscuro}
      />

      <Caja
        size={[1.98, 1.58, 0.08]}
        position={[0, 0, 0.1]}
        color="#91c7d8"
      />

      <Caja
        size={[0.065, 1.6, 0.1]}
        position={[0, 0, 0.16]}
        color="#ffffff"
      />

      <Caja
        size={[2, 0.065, 0.1]}
        position={[0, 0, 0.16]}
        color="#ffffff"
      />
    </group>
  );
}

function Lampara({ position }) {
  return (
    <group position={position}>
      <Cilindro
        position={[0, -0.2, 0]}
        superior={0.025}
        inferior={0.025}
        altura={0.4}
        color={colores.oscuro}
      />

      <Cilindro
        position={[0, -0.5, 0]}
        superior={0.16}
        inferior={0.35}
        altura={0.3}
        color={colores.naranja}
      />

      <mesh position={[0, -0.65, 0]}>
        <sphereGeometry args={[0.12, 12, 12]} />
        <meshStandardMaterial
          color="#fff3c9"
          emissive="#ffe2a0"
          emissiveIntensity={1.5}
        />
      </mesh>

      <pointLight
        position={[0, -0.7, 0]}
        color="#ffe5bc"
        intensity={3}
        distance={5}
      />
    </group>
  );
}

function Escenario({ seleccionar, area, salir }) {
  return (
    <group>
      {/* Base */}
      <Caja
        size={[11, 0.35, 9]}
        position={[0, -0.2, 0]}
        color={colores.verde}
        radio={0.08}
      />

      {/* Piso */}
      <Caja
        size={[10.8, 0.08, 8.8]}
        position={[0, -0.015, 0]}
        color="#e7ece6"
      />

      {/* Baldosas */}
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
                (x + z) % 2 === 0
                  ? '#f2f3ed'
                  : '#e0e8df'
              }
            />
          </mesh>
        ))
      )}

      {/* Pared posterior */}
      <Caja
        size={[10.8, 3.3, 0.2]}
        position={[0, 1.65, -4.3]}
        color={colores.blanco}
      />

      {/* Revestimiento inferior */}
      <Caja
        size={[10.8, 1.15, 0.06]}
        position={[0, 0.58, -4.16]}
        color={colores.menta}
      />

      {/* Paredes laterales */}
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
            color={colores.verde}
          />
        </group>
      ))}

      <Ventana position={[-3.65, 2.05, -4.15]} />

      {/* Identidad del spa */}
      <Caja
        size={[3.6, 1.3, 0.1]}
        position={[0, 2.35, -4.12]}
        color={colores.verde}
        radio={0.06}
      />

      <Text
        position={[0, 2.62, -4.04]}
        fontSize={0.35}
        color="#ffffff"
      >
        PetStay
      </Text>

      <Text
        position={[0, 2.17, -4.04]}
        fontSize={0.2}
        color="#f5bc7b"
      >
        SPA & GROOMING
      </Text>

      {/* Espejo decorativo */}
      <Caja
        size={[2.3, 1.25, 0.12]}
        position={[0, 1.35, -4.08]}
        color={colores.madera}
      />

      <mesh position={[0, 1.35, -4]}>
        <planeGeometry args={[2.1, 1.05]} />
        <meshStandardMaterial
          color="#c7dfe4"
          metalness={0.55}
          roughness={0.12}
        />
      </mesh>

      {/* Instalaciones */}
      <Banera seleccionar={seleccionar} area={area} />

      <MesaPeluqueria
        seleccionar={seleccionar}
        area={area}
      />

      <Secador seleccionar={seleccionar} area={area} />

      <Estanteria
        seleccionar={seleccionar}
        area={area}
      />

      {/* Mueble auxiliar */}
      <group position={[-3.5, 0, 2.75]}>
        <Caja
          size={[1.65, 0.85, 0.65]}
          position={[0, 0.45, 0]}
          color={colores.menta}
        />

        <Caja
          size={[1.8, 0.1, 0.75]}
          position={[0, 0.93, 0]}
          color={colores.madera}
        />

        <Toallas position={[-0.45, 1, 0]} />

        <Botella
          position={[0.3, 1, 0]}
          color="#ef8525"
        />

        <Botella
          position={[0.58, 1, 0]}
          color="#82bfd1"
        />
      </group>

      {/* Decoración */}
      <Planta position={[-4.65, 0.05, 3.55]} />
      <Planta position={[4.65, 0.05, 3.55]} />

      {/* Iluminación */}
      <Caja
        size={[8.2, 0.12, 0.16]}
        position={[0, 3.65, -1.9]}
        color={colores.oscuro}
      />

      <Lampara position={[-3.3, 3.6, -1.9]} />
      <Lampara position={[0, 3.6, -1.9]} />
      <Lampara position={[3.3, 3.6, -1.9]} />

      {/* Tapete de entrada */}
      <Caja
        size={[2.7, 0.04, 1.2]}
        position={[0, 0.075, 3.5]}
        color={colores.verde}
      />

      <Text
        position={[0, 0.1, 3.5]}
        rotation={[-Math.PI / 2, 0, 0]}
        fontSize={0.26}
        color="#ffffff"
      >
        PETSTAY SPA
      </Text>

      {/* Entrada */}
      <group position={[0, 0, 4.15]}>
        {[-1.55, 1.55].map((x) => (
          <Caja
            key={x}
            size={[0.12, 2.7, 0.18]}
            position={[x, 1.35, 0]}
            color={colores.oscuro}
          />
        ))}

        <Caja
          size={[3.2, 0.15, 0.18]}
          position={[0, 2.7, 0]}
          color={colores.oscuro}
        />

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
            position={[0, 3.1, 0]}
            activa={false}
          />
        </group>
      </group>

      {/* Mascotas y personal */}
      <PersonajesSpa />
    </group>
  );
}

const informacion = {
  'Baño': {
    titulo: 'Baño y limpieza',
    descripcion:
      'Espacio destinado al baño, limpieza del pelaje y cuidado de la piel de nuestras mascotas.'
  },
  'Peluquería': {
    titulo: 'Peluquería canina',
    descripcion:
      'Área equipada para el cepillado, corte de pelo y cuidado estético de nuestros huéspedes.'
  },
  'Secado': {
    titulo: 'Secado y bienestar',
    descripcion:
      'Espacio acondicionado para el secado supervisado y el descanso después del baño.'
  },
  'Productos': {
    titulo: 'Productos de higiene',
    descripcion:
      'Almacenamiento organizado de champús, acondicionadores, toallas y herramientas de cuidado.'
  }
};

export default function InteriorSpa({ salir }) {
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
            Spa y peluquería
          </h2>

          <p style={{ margin: 0, color: '#c9e2d7' }}>
            Una experiencia de cuidado, higiene y bienestar.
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
          justifyContent: 'center',
          flexWrap: 'wrap',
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
          position: 'relative',
          isolation: 'isolate'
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

          <ambientLight intensity={1.1} />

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
            intensity={0.6}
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
              to="/servicios"
              style={{
                ...boton,
                display: 'inline-block',
                background: '#ef8525',
                color: '#ffffff',
                textDecoration: 'none'
              }}
            >
              Consultar servicios →
            </Link>
          </>
        ) : (
          <>
            <h3 style={{ marginTop: 0 }}>
              Bienvenido a PetStay Spa
            </h3>

            <p style={{ color: '#dcebe3' }}>
              Explora nuestras instalaciones de baño,
              peluquería y cuidado de mascotas.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
