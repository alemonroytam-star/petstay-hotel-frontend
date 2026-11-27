
import { useState, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Link } from 'react-router-dom';
import { OrbitControls, RoundedBox, Html } from '@react-three/drei';
import { Vector3 } from 'three';
import logoPetstay from '../assets/logo-petstay.png';

// Colores del resort
const colores = {
  verde: '#24594d',
  naranja: '#ef8525',
  madera: '#a87c50',
  vidrio: '#83bdcc',
  crema: '#f4ead8',
  blanco: '#f8faf7'
};

// Elementos básicos
function Caja({ size, position, color, rotation }) {
  return (
    <RoundedBox
      args={size}
      position={position}
      rotation={rotation}
      radius={0.025}
      castShadow
      receiveShadow
    >
      <meshStandardMaterial color={color} />
    </RoundedBox>
  );
}

function Forma({ position, scale, color }) {
  return (
    <mesh position={position} scale={scale} castShadow>
      <sphereGeometry args={[1, 16, 16]} />
      <meshStandardMaterial color={color} />
    </mesh>
  );
}

// Información de las instalaciones
const destinos = {
  'Recepción': {
    centro: [0, 0.8, 5],
    descripcion: 'Bienvenida y registro de nuestros huéspedes.',
    ruta: '/reservas',
    boton: 'Gestionar reservas'
  },
  'Zona canina': {
    centro: [-5, 0.8, -4],
    descripcion: 'Habitaciones y espacios de descanso para perros.',
    ruta: '/habitaciones',
    boton: 'Ver habitaciones'
  },
  'Zona felina': {
    centro: [0, 0.8, -4],
    descripcion: 'Espacios independientes para nuestros gatos.',
    ruta: '/habitaciones',
    boton: 'Ver habitaciones'
  },
  'Spa y peluquería': {
    centro: [5, 0.8, -4],
    descripcion: 'Servicios de higiene, belleza y bienestar.',
    ruta: '/servicios',
    boton: 'Ver servicios'
  },
  'Enfermería': {
    centro: [-5, 0.8, 0],
    descripcion: 'Cuidado y bienestar de las mascotas.',
    ruta: '/mascotas',
    boton: 'Consultar mascotas'
  },
  'Alimentación': {
    centro: [5, 0.8, 0],
    descripcion: 'Preparación y distribución de alimentos.',
    ruta: '/servicios',
    boton: 'Ver servicios'
  },
  'Zona recreativa': {
    centro: [-4.5, 0.5, 4.5],
    descripcion: 'Juegos, entretenimiento y actividad física.',
    ruta: '/servicios',
    boton: 'Ver actividades'
  },
  'Piscina': {
    centro: [4.5, 0.3, 4.5],
    descripcion: 'Diversión y actividades acuáticas.',
    ruta: '/servicios',
    boton: 'Ver actividades acuáticas'
  }
};

// Etiquetas
function Etiqueta({ nombre, position, activa }) {
  return (
    <Html
      position={position}
      center
      style={{ pointerEvents: 'none' }}
    >
      <div style={{
        background: activa ? '#ef8525' : '#ffffff',
        color: activa ? '#ffffff' : '#17483d',
        padding: '6px 10px',
        borderRadius: '8px',
        fontSize: '11px',
        fontWeight: 'bold',
        whiteSpace: 'nowrap',
        boxShadow: '0 3px 10px #00000025'
      }}>
        {nombre}
      </div>
    </Html>
  );
}

// Grupo interactivo
function Instalacion({
  nombre,
  position,
  seleccionar,
  area,
  altura = 2.7,
  children
}) {
  return (
    <group
      position={position}
      onClick={(event) => {
        event.stopPropagation();
        seleccionar(nombre);
      }}
    >
      {children}

      {(!area || area === nombre) && (
        <Etiqueta
          nombre={nombre}
          position={[0, altura, 0]}
          activa={area === nombre}
        />
      )}
    </group>
  );
}

// Árboles con vegetación detallada
function Arbol({ position, escala = 1 }) {
  return (
    <group position={position} scale={escala}>
      <mesh position={[0, 0.45, 0]} castShadow>
        <cylinderGeometry args={[0.09, 0.14, 0.9, 10]} />
        <meshStandardMaterial color="#79583e" />
      </mesh>

      <Forma
        position={[0, 1.2, 0]}
        scale={[0.55, 0.65, 0.55]}
        color="#488b53"
      />

      <Forma
        position={[-0.28, 1.05, 0.12]}
        scale={[0.36, 0.4, 0.35]}
        color="#69a96b"
      />

      <Forma
        position={[0.28, 1.15, -0.1]}
        scale={[0.35, 0.45, 0.35]}
        color="#397c49"
      />
    </group>
  );
}

// Jardineras
function Jardinera({ position }) {
  return (
    <group position={position}>
      <Caja
        size={[0.65, 0.25, 0.45]}
        position={[0, 0.125, 0]}
        color="#c3a27d"
      />

      {[-0.2, 0, 0.2].map((x, i) => (
        <group key={x}>
          <Forma
            position={[x, 0.33, 0]}
            scale={[0.16, 0.19, 0.16]}
            color="#4b9557"
          />

          <Forma
            position={[x, 0.51, 0]}
            scale={[0.09, 0.07, 0.09]}
            color={['#ffb94c', '#e98491', '#ffffff'][i]}
          />
        </group>
      ))}
    </group>
  );
}

// Farolas
function Farola({ position }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.65, 0]}>
        <cylinderGeometry args={[0.035, 0.06, 1.3, 8]} />
        <meshStandardMaterial color="#364740" />
      </mesh>

      <mesh position={[0, 1.35, 0]}>
        <sphereGeometry args={[0.13, 12, 12]} />
        <meshStandardMaterial
          color="#fff3ca"
          emissive="#ffe3a0"
          emissiveIntensity={0.4}
        />
      </mesh>
    </group>
  );
}

// Ventanales modernos
function Ventanal({ position, ancho = 1, alto = 1 }) {
  return (
    <group position={position}>
      <Caja
        size={[ancho + 0.08, alto + 0.08, 0.08]}
        position={[0, 0, 0]}
        color="#344a45"
      />

      <Caja
        size={[ancho, alto, 0.09]}
        position={[0, 0, 0.025]}
        color={colores.vidrio}
      />

      <Caja
        size={[0.035, alto, 0.12]}
        position={[0, 0, 0.04]}
        color="#e4eeea"
      />
    </group>
  );
}

// Recepción moderna
function Recepcion(props) {
  return (
    <Instalacion
      {...props}
      nombre="Recepción"
      altura={2.9}
    >
      <Caja
        size={[3.3, 0.15, 2.3]}
        position={[0, 0.075, 0]}
        color="#d9cbb5"
      />

      <Caja
        size={[2.9, 1.65, 1.9]}
        position={[0, 0.95, 0]}
        color={colores.crema}
      />

      <Caja
        size={[3.2, 0.2, 2.2]}
        position={[0, 1.85, 0]}
        color={colores.verde}
      />

      <Ventanal
        position={[-0.85, 0.95, 0.99]}
        ancho={0.9}
        alto={1.2}
      />

      <Ventanal
        position={[0.85, 0.95, 0.99]}
        ancho={0.9}
        alto={1.2}
      />

      <Ventanal
        position={[0, 0.8, 1]}
        ancho={0.6}
        alto={1.3}
      />

      {/* Marquesina de entrada */}
      <Caja
        size={[1.65, 0.15, 0.8]}
        position={[0, 1.6, 1.3]}
        color={colores.naranja}
      />

      {[-0.72, 0.72].map((x) => (
        <Caja
          key={x}
          size={[0.1, 1.5, 0.1]}
          position={[x, 0.75, 1.6]}
          color={colores.madera}
        />
      ))}

      {/* Logo oficial */}
      <Html
        position={[0, 2.12, 0.9]}
        transform
        distanceFactor={3}
        style={{ pointerEvents: 'none' }}
      >
        <div style={{
          background: '#ffffff',
          padding: '4px 12px',
          borderRadius: '8px'
        }}>
          <img
            src={logoPetstay}
            alt="PetStay Hotel"
            style={{
              width: '110px',
              height: '55px',
              objectFit: 'contain'
            }}
          />
        </div>
      </Html>

      <Jardinera position={[-1.2, 0, 1.5]} />
      <Jardinera position={[1.2, 0, 1.5]} />
    </Instalacion>
  );
}

// Zona canina: habitaciones individuales
function ZonaCanina(props) {
  return (
    <Instalacion
      {...props}
      nombre="Zona canina"
      altura={2.5}
    >
      <Caja
        size={[3.4, 0.12, 2.5]}
        position={[0, 0.06, 0]}
        color="#d7c4a6"
      />

      {[-1.05, 0, 1.05].map((x, i) => (
        <group key={x} position={[x, 0, -0.2]}>
          <Caja
            size={[0.95, 1.15, 1.6]}
            position={[0, 0.65, 0]}
            color="#e9d6b5"
          />

          <Caja
            size={[1.05, 0.15, 1.8]}
            position={[0, 1.3, 0]}
            color={i === 1 ? '#ef8525' : '#326c5b'}
          />

          <Caja
            size={[0.5, 0.8, 0.08]}
            position={[0, 0.5, 0.83]}
            color="#5d4939"
          />

          <Caja
            size={[0.65, 0.08, 0.55]}
            position={[0, 0.13, 1.02]}
            color="#b3cdb1"
          />
        </group>
      ))}

      <Caja
        size={[3.3, 0.12, 0.55]}
        position={[0, 1.45, 0.95]}
        color="#b88c5c"
      />

      {[-1.5, 0, 1.5].map((x) => (
        <Caja
          key={x}
          size={[0.08, 1.35, 0.08]}
          position={[x, 0.68, 1.15]}
          color="#9b714a"
        />
      ))}
    </Instalacion>
  );
}

// Zona felina: pabellón con ventanales
function ZonaFelina(props) {
  return (
    <Instalacion
      {...props}
      nombre="Zona felina"
      altura={2.9}
    >
      <Caja
        size={[2.8, 1.7, 1.9]}
        position={[0, 0.85, 0]}
        color="#e7d4b9"
      />

      <Caja
        size={[3, 0.16, 2.1]}
        position={[0, 1.78, 0]}
        color="#a17d54"
      />

      <Caja
        size={[1.5, 0.18, 1.3]}
        position={[0, 1.95, -0.15]}
        color="#d4b88d"
      />

      {[-0.85, 0, 0.85].map((x) => (
        <Ventanal
          key={x}
          position={[x, 0.95, 0.98]}
          ancho={0.7}
          alto={1.3}
        />
      ))}

      {/* Plataformas exteriores para gatos */}
      <Caja
        size={[0.75, 0.1, 0.55]}
        position={[0.8, 0.35, 1.2]}
        color="#ad895d"
      />

      <Caja
        size={[0.65, 0.1, 0.5]}
        position={[0.8, 0.75, 1.2]}
        color="#ad895d"
      />

      <Caja
        size={[0.08, 0.8, 0.08]}
        position={[0.8, 0.4, 1.2]}
        color="#805c43"
      />

      <Jardinera position={[-1, 0, 1.2]} />
    </Instalacion>
  );
}

// Spa y peluquería
function Spa(props) {
  return (
    <Instalacion
      {...props}
      nombre="Spa y peluquería"
      altura={2.8}
    >
      <Caja
        size={[2.8, 1.6, 1.9]}
        position={[0, 0.8, 0]}
        color="#d6e8df"
      />

      <Caja
        size={[3.1, 0.18, 2.15]}
        position={[0, 1.7, 0]}
        color="#438d7c"
      />

      <Caja
        size={[0.85, 1.9, 1.95]}
        position={[-0.95, 0.95, 0]}
        color="#80b6a3"
      />

      <Ventanal
        position={[0.35, 0.9, 0.98]}
        ancho={1.5}
        alto={1.2}
      />

      <Caja
        size={[1.65, 0.12, 0.5]}
        position={[0.35, 1.55, 1.15]}
        color="#ffffff"
      />

      <Jardinera position={[-1, 0, 1.2]} />
      <Jardinera position={[1.1, 0, 1.2]} />
    </Instalacion>
  );
}

// Enfermería veterinaria
function Enfermeria(props) {
  return (
    <Instalacion
      {...props}
      nombre="Enfermería"
      altura={2.8}
    >
      <Caja
        size={[2.8, 1.6, 1.8]}
        position={[0, 0.8, 0]}
        color="#f8faf7"
      />

      <Caja
        size={[3, 0.2, 2]}
        position={[0, 1.7, 0]}
        color="#d4e1df"
      />

      <Ventanal
        position={[-0.85, 0.95, 0.94]}
        ancho={0.65}
        alto={0.9}
      />

      <Ventanal
        position={[0.85, 0.95, 0.94]}
        ancho={0.65}
        alto={0.9}
      />

      <Caja
        size={[0.6, 1.2, 0.08]}
        position={[0, 0.6, 0.94]}
        color="#729b98"
      />

      {/* Símbolo médico */}
      <Caja
        size={[0.18, 0.65, 0.1]}
        position={[0, 2, 0.8]}
        color="#bd514b"
      />

      <Caja
        size={[0.65, 0.18, 0.1]}
        position={[0, 2, 0.8]}
        color="#bd514b"
      />

      <Jardinera position={[-1.1, 0, 1.2]} />
      <Jardinera position={[1.1, 0, 1.2]} />
    </Instalacion>
  );
}

// Restaurante y alimentación
function Alimentacion(props) {
  return (
    <Instalacion
      {...props}
      nombre="Alimentación"
      altura={2.8}
    >
      <Caja
        size={[2.8, 1.45, 1.7]}
        position={[0, 0.725, 0]}
        color="#f2dfbd"
      />

      <Caja
        size={[3, 0.18, 1.95]}
        position={[0, 1.55, 0]}
        color="#a76b42"
      />

      <Ventanal
        position={[0, 0.85, 0.89]}
        ancho={1.8}
        alto={0.8}
      />

      {/* Toldo de colores */}
      {Array.from({ length: 8 }, (_, i) => (
        <Caja
          key={i}
          size={[0.3, 0.09, 0.65]}
          position={[-1.05 + i * 0.3, 1.4, 1.15]}
          rotation={[0.15, 0, 0]}
          color={i % 2 ? '#ffffff' : '#ef8525'}
        />
      ))}

      <Caja
        size={[1.8, 0.12, 0.45]}
        position={[0, 0.65, 1.1]}
        color="#ad895d"
      />
    </Instalacion>
  );
}

// Tumbonas
function Tumbona({ position }) {
  return (
    <group position={position}>
      <Caja
        size={[0.42, 0.12, 0.85]}
        position={[0, 0.18, 0]}
        color="#e9d8bd"
      />

      <Caja
        size={[0.42, 0.12, 0.45]}
        position={[0, 0.32, -0.35]}
        rotation={[0.65, 0, 0]}
        color="#ffffff"
      />

      <Caja
        size={[0.32, 0.1, 0.55]}
        position={[0, 0.26, 0.05]}
        color="#8bbeb0"
      />
    </group>
  );
}

// Sombrillas
function Sombrilla({ position, color }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.65, 0]}>
        <cylinderGeometry args={[0.035, 0.04, 1.3, 8]} />
        <meshStandardMaterial color="#987554" />
      </mesh>

      <mesh position={[0, 1.3, 0]} castShadow>
        <coneGeometry args={[0.65, 0.3, 8]} />
        <meshStandardMaterial color={color} />
      </mesh>
    </group>
  );
}

// Piscina del resort
function Piscina(props) {
  return (
    <Instalacion
      {...props}
      nombre="Piscina"
      altura={1.9}
    >
      <Caja
        size={[3.8, 0.12, 3]}
        position={[0, 0.06, 0]}
        color="#e7d7bd"
      />

      <Caja
        size={[2.5, 0.18, 1.8]}
        position={[-0.3, 0.14, -0.25]}
        color="#ffffff"
      />

      <Caja
        size={[2.3, 0.04, 1.6]}
        position={[-0.3, 0.24, -0.25]}
        color="#54c6df"
      />

      {/* Reflejos del agua */}
      {[-0.7, -0.2, 0.3].map((z) => (
        <Caja
          key={z}
          size={[1.4, 0.008, 0.025]}
          position={[-0.3, 0.265, z]}
          color="#b4f1fa"
        />
      ))}

      <Tumbona position={[1.3, 0.12, -0.5]} />
      <Tumbona position={[1.3, 0.12, 0.65]} />

      <Sombrilla
        position={[1.3, 0.12, 0.05]}
        color="#ef8525"
      />
    </Instalacion>
  );
}

// Parque recreativo
function Parque(props) {
  return (
    <Instalacion
      {...props}
      nombre="Zona recreativa"
      altura={2}
    >
      <Caja
        size={[4, 0.12, 3]}
        position={[0, 0.06, 0]}
        color="#aad38d"
      />

      {/* Aros de entrenamiento */}
      {[-1.2, 0, 1.2].map((x, i) => (
        <mesh
          key={x}
          position={[x, 0.65, -0.5]}
          castShadow
        >
          <torusGeometry args={[0.5, 0.075, 12, 24]} />
          <meshStandardMaterial
            color={['#ef8525', '#e6bc55', '#438d7c'][i]}
          />
        </mesh>
      ))}

      {/* Rampa de entrenamiento */}
      <Caja
        size={[0.55, 0.12, 1]}
        position={[-1.15, 0.35, 0.65]}
        rotation={[-0.5, 0, 0]}
        color="#438d7c"
      />

      <Caja
        size={[0.55, 0.12, 1]}
        position={[-1.15, 0.35, 1.45]}
        rotation={[0.5, 0, 0]}
        color="#438d7c"
      />

      {/* Pelotas */}
      <Forma
        position={[0.2, 0.25, 0.8]}
        scale={[0.13, 0.13, 0.13]}
        color="#ef8525"
      />

      <Forma
        position={[0.65, 0.25, 0.6]}
        scale={[0.13, 0.13, 0.13]}
        color="#e4bd55"
      />

      {/* Banco */}
      <Caja
        size={[1, 0.1, 0.4]}
        position={[0.9, 0.4, 1.1]}
        color="#ad895d"
      />

      <Caja
        size={[1, 0.4, 0.08]}
        position={[0.9, 0.65, 1.27]}
        color="#ad895d"
      />

      {[0.55, 1.25].map((x) => (
        <Caja
          key={x}
          size={[0.1, 0.4, 0.3]}
          position={[x, 0.2, 1.1]}
          color="#79583e"
        />
      ))}
    </Instalacion>
  );
}

// Mascotas animadas
function Mascota({
  position,
  tipo = 'perro',
  color = '#b98450',
  escala = 1,
  fase = 0,
  ruta = []
}) {
  const cuerpo = useRef();
  const cola = useRef();
  const patas = useRef([]);

  const gato = tipo === 'gato';

  const paseo = useRef({
    indice: 0,
    espera: fase * 0.3
  });

  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime() + fase;
    const animal = cuerpo.current;
    const estado = paseo.current;

    if (!animal || ruta.length === 0) return;

    const dt = Math.min(delta, 0.05);
    let caminando = false;

    if (estado.espera > 0) {
      estado.espera -= dt;
    } else {
      const destino = ruta[estado.indice];

      const dx = destino[0] - animal.position.x;
      const dz = destino[1] - animal.position.z;
      const distancia = Math.hypot(dx, dz);

      if (distancia < 0.08) {
        estado.indice =
          (estado.indice + 1) % ruta.length;

        estado.espera = Math.random() * 1.5;
      } else {
        caminando = true;

        const velocidad = gato ? 0.85 : 1.2;
        const paso = Math.min(velocidad * dt, distancia);

        animal.position.x += (dx / distancia) * paso;
        animal.position.z += (dz / distancia) * paso;

        const angulo = Math.atan2(dx, dz);

        const diferencia = Math.atan2(
          Math.sin(angulo - animal.rotation.y),
          Math.cos(angulo - animal.rotation.y)
        );

        animal.rotation.y +=
          diferencia * Math.min(dt * 6, 1);
      }
    }

    animal.position.y =
      position[1] +
      (caminando ? Math.abs(Math.sin(t * 9)) * 0.025 : 0);

    if (cola.current) {
      cola.current.rotation.z = Math.sin(t * 5) * 0.4;
    }

    patas.current.forEach((pata, i) => {
      if (pata) {
        const desfase =
          i === 0 || i === 3 ? 0 : Math.PI;

        pata.rotation.x = caminando
          ? Math.sin(t * 9 + desfase) * 0.4
          : 0;
      }
    });
  });

  return (
    <group ref={cuerpo} position={position} scale={escala}>
      <Forma
        position={[0, 0.43, 0]}
        scale={[0.23, 0.25, 0.43]}
        color={color}
      />

      <Forma
        position={[0, 0.65, 0.39]}
        scale={[0.24, 0.24, 0.23]}
        color={color}
      />

      <Forma
        position={[0, 0.57, 0.58]}
        scale={[0.15, 0.12, 0.15]}
        color={gato ? color : '#e6c6a1'}
      />

      <Forma
        position={[0, 0.61, 0.71]}
        scale={[0.065, 0.045, 0.04]}
        color={gato ? '#d88c91' : '#242424'}
      />

      {[-0.11, 0.11].map((x) => (
        <Forma
          key={x}
          position={[x, 0.71, 0.58]}
          scale={[0.035, 0.045, 0.025]}
          color="#202020"
        />
      ))}

      {[-0.17, 0.17].map((x) => (
        <group key={x}>
          {gato ? (
            <mesh position={[x, 0.88, 0.38]} castShadow>
              <coneGeometry args={[0.115, 0.27, 4]} />
              <meshStandardMaterial color={color} />
            </mesh>
          ) : (
            <Forma
              position={[x * 1.35, 0.65, 0.35]}
              scale={[0.11, 0.23, 0.12]}
              color={color}
            />
          )}
        </group>
      ))}

      {[
        [-0.15, 0.25],
        [0.15, 0.25],
        [-0.15, -0.25],
        [0.15, -0.25]
      ].map(([x, z], i) => (
        <group
          key={i}
          position={[x, 0.34, z]}
          ref={(el) => {
            patas.current[i] = el;
          }}
        >
          <Forma
            position={[0, -0.15, 0]}
            scale={[0.08, 0.18, 0.09]}
            color={color}
          />

          <Forma
            position={[0, -0.27, 0.04]}
            scale={[0.1, 0.07, 0.13]}
            color={color}
          />
        </group>
      ))}

      <group ref={cola} position={[0, 0.48, -0.36]}>
        <mesh
          position={[0, 0.19, -0.12]}
          rotation={[-0.55, 0, 0]}
          castShadow
        >
          <capsuleGeometry
            args={[0.055, gato ? 0.48 : 0.3, 4, 8]}
          />
          <meshStandardMaterial color={color} />
        </mesh>
      </group>

      <mesh
        position={[0, 0.48, 0.29]}
        rotation={[Math.PI / 2, 0, 0]}
      >
        <torusGeometry args={[0.17, 0.035, 8, 24]} />
        <meshStandardMaterial
          color={gato ? '#db759c' : '#ef8525'}
        />
      </mesh>
    </group>
  );
}

// Distribución general
function DecoracionResort() {
  return (
    <group>
      {/* Cerramiento perimetral */}
      {[-7.85, 7.85].map(x => (
        <group key={x}>
          {[0.35, 0.85].map(y => (
            <Caja
              key={y}
              size={[0.09, 0.09, 14.6]}
              position={[x, y, 0]}
              color="#355b49"
            />
          ))}
          {Array.from({ length: 15 }, (_, i) => (
            <Caja
              key={i}
              size={[0.13, 1.15, 0.13]}
              position={[x, 0.575, -7 + i]}
              color="#345747"
            />
          ))}
        </group>
      ))}

      {[0.35, 0.85].map(y => (
        <Caja
          key={y}
          size={[15.7, 0.09, 0.09]}
          position={[0, y, -7.35]}
          color="#355b49"
        />
      ))}

      {Array.from({ length: 17 }, (_, i) => (
        <Caja
          key={i}
          size={[0.13, 1.15, 0.13]}
          position={[-7.8 + i * 0.975, 0.575, -7.35]}
          color="#345747"
        />
      ))}

      {/* Entrada principal */}
      <Caja
        size={[2.6, 0.06, 1.6]}
        position={[0, 0.04, 6.65]}
        color="#dfc9a8"
      />

      {[-1.5, 1.5].map(x => (
        <group key={x}>
          <Caja
            size={[0.42, 2.5, 0.42]}
            position={[x, 1.25, 7]}
            color="#f1e6d3"
          />
          <Caja
            size={[0.55, 0.15, 0.55]}
            position={[x, 2.5, 7]}
            color="#24594d"
          />
        </group>
      ))}

      <Caja
        size={[3.5, 0.65, 0.3]}
        position={[0, 2.75, 7]}
        color="#24594d"
      />

      <Html
        position={[0, 2.75, 7.17]}
        transform
        distanceFactor={3}
        style={{ pointerEvents: 'none' }}
      >
        <div style={{
          color: '#ffffff',
          fontSize: '20px',
          fontWeight: 'bold',
          whiteSpace: 'nowrap',
          letterSpacing: '2px'
        }}>
          PETSTAY RESORT
        </div>
      </Html>

      {/* Jardines ornamentales */}
      {[-2.9, 2.9].map(x => (
        <group key={x} position={[x, 0, 6.1]}>
          <Caja
            size={[1.6, 0.22, 1.05]}
            position={[0, 0.11, 0]}
            color="#c3ad8c"
          />
          <Caja
            size={[1.42, 0.08, 0.87]}
            position={[0, 0.25, 0]}
            color="#594a35"
          />
          {Array.from({ length: 8 }, (_, i) => (
            <group
              key={i}
              position={[
                -0.55 + (i % 4) * 0.36,
                0.3,
                i < 4 ? -0.23 : 0.23
              ]}
            >
              <Forma
                position={[0, 0.14, 0]}
                scale={[0.17, 0.2, 0.17]}
                color="#397c49"
              />
              <Forma
                position={[0, 0.33, 0]}
                scale={[0.11, 0.09, 0.11]}
                color={['#f7b955', '#ffffff', '#e98b9b'][i % 3]}
              />
            </group>
          ))}
        </group>
      ))}

      {/* Bordes decorativos de los senderos */}
      {[-2.65, -1.35, 1.35, 2.65].map(z => (
        <Caja
          key={z}
          size={[12.8, 0.07, 0.055]}
          position={[0, 0.055, z]}
          color="#bca98b"
        />
      ))}

      {/* Iluminacion de los jardines */}
      {[-6.4, 6.4].map(x => (
        <group key={x}>
          {[-5, -1, 3, 6].map(z => (
            <group key={z} position={[x, 0, z]}>
              <Caja
                size={[0.13, 0.55, 0.13]}
                position={[0, 0.275, 0]}
                color="#30453c"
              />
              <mesh position={[0, 0.59, 0]}>
                <sphereGeometry args={[0.095, 12, 12]} />
                <meshStandardMaterial
                  color="#fff2c6"
                  emissive="#ffd27c"
                  emissiveIntensity={0.8}
                />
              </mesh>
            </group>
          ))}
        </group>
      ))}
    </group>
  );
}
function Resort({ seleccionar, area }) {
  const props = { seleccionar, area };

  return (
    <group>
      {/* Terreno */}
      <RoundedBox
        args={[16, 0.5, 15]}
        radius={0.25}
        position={[0, -0.25, 0]}
        receiveShadow
      >
        <meshStandardMaterial color="#91bc83" />
      </RoundedBox>

      {/* Senderos */}
      {[-2, 2].map((z) => (
        <Caja
          key={z}
          size={[13, 0.06, 1.2]}
          position={[0, 0.04, z]}
          color="#e8d9bd"
        />
      ))}

      <Caja
        size={[1.3, 0.06, 13]}
        position={[0, 0.04, 0]}
        color="#e8d9bd"
      />

      {/* Instalaciones diferenciadas */}
      <Recepcion position={[0, 0, 5]} {...props} />

      <ZonaCanina position={[-5, 0, -4]} {...props} />

      <ZonaFelina position={[0, 0, -4]} {...props} />

      <Spa position={[5, 0, -4]} {...props} />

      <Enfermeria position={[-5, 0, 0]} {...props} />

      <Alimentacion position={[5, 0, 0]} {...props} />

      <Parque position={[-4.5, 0, 4.5]} {...props} />

      <Piscina position={[4.5, 0, 4.5]} {...props} />

      {/* Perritos */}
      <Mascota
        position={[-5.5, 0.08, 2]}
        color="#c48a4b"
        escala={1.1}
        fase={0}
        ruta={[
          [-5.5, 2],
          [0, 2],
          [5.5, 2],
          [0, 2],
          [0, -2],
          [-5.5, -2],
          [0, -2],
          [0, 2]
        ]}
      />

      <Mascota
        position={[-2, 0.08, 5.5]}
        color="#f2e5d4"
        escala={0.85}
        fase={2}
        ruta={[
          [-2, 5.5],
          [-2, 2],
          [2, 2],
          [2, 5.5],
          [2, 2],
          [-2, 2]
        ]}
      />

      <Mascota
        position={[-5, 0.08, -2]}
        color="#604735"
        escala={1}
        fase={4}
        ruta={[
          [-5, -2],
          [-2.5, -2],
          [-2.5, -5.5],
          [-2.5, -2],
          [0, -2],
          [-5, -2]
        ]}
      />

      <Mascota
        position={[2.5, 0.08, 2]}
        color="#d9a66d"
        escala={0.95}
        fase={6}
        ruta={[
          [2.5, 2],
          [5.5, 2],
          [2.5, 2],
          [2.5, -2],
          [5.5, -2],
          [2.5, -2]
        ]}
      />

      {/* Gaticos */}
      <Mascota
        tipo="gato"
        position={[2.2, 0.08, -4]}
        color="#a0a5ad"
        escala={0.7}
        fase={1}
        ruta={[
          [2.2, -4],
          [2.2, -2],
          [2.8, -2],
          [2.8, -5.5],
          [2.2, -5.5]
        ]}
      />

      <Mascota
        tipo="gato"
        position={[-2.2, 0.08, -4]}
        color="#e9a04d"
        escala={0.75}
        fase={3}
        ruta={[
          [-2.2, -4],
          [-2.2, -2],
          [0, -2],
          [-2.2, -2],
          [-2.2, -5.5]
        ]}
      />

      <Mascota
        tipo="gato"
        position={[2.5, 0.08, -1]}
        color="#f5f1e8"
        escala={0.65}
        fase={5}
        ruta={[
          [2.5, -1],
          [2.5, 2],
          [0, 2],
          [0, -2],
          [2.5, -2]
        ]}
      />

      <DecoracionResort />

      {/* Vegetación perimetral */}
      {[-7, -3.5, 0, 3.5, 7].map((x, i) => (
        <Arbol
          key={x}
          position={[x, 0, -6.6]}
          escala={i % 2 ? 0.85 : 1.15}
        />
      ))}

      {[-3, 0, 3, 6].map((z) => (
        <group key={z}>
          <Arbol position={[-7.2, 0, z]} />
          <Arbol position={[7.2, 0, z]} />
        </group>
      ))}

      {/* Iluminación exterior */}
      {[-3.4, 3.4].map((x) => (
        <group key={x}>
          <Farola position={[x, 0, -1.2]} />
          <Farola position={[x, 0, 1.2]} />
        </group>
      ))}

      {/* Jardines adicionales */}
      <Jardinera position={[-1.5, 0, 3.2]} />
      <Jardinera position={[1.5, 0, 3.2]} />
      <Jardinera position={[-3.5, 0, -0.8]} />
      <Jardinera position={[3.5, 0, -0.8]} />
    </group>
  );
}

// Cámara interactiva
function CamaraHotel({ area, controles, solicitud }) {
  const anterior = useRef(-1);
  const animando = useRef(false);
  const objetivo = useRef(new Vector3());
  const posicion = useRef(new Vector3());

  useFrame(({ camera }, delta) => {
    if (!controles.current) return;

    if (anterior.current !== solicitud) {
      anterior.current = solicitud;
      animando.current = true;

      if (area && destinos[area]) {
        const [x, y, z] = destinos[area].centro;

        objetivo.current.set(x, y, z);
        posicion.current.set(x + 4, y + 3.5, z + 5);
      } else {
        objetivo.current.set(0, 0, 0);
        posicion.current.set(20, 18, 20);
      }
    }

    if (!animando.current) return;

    const suavidad = 1 - Math.exp(-delta * 4);

    camera.position.lerp(posicion.current, suavidad);

    controles.current.target.lerp(
      objetivo.current,
      suavidad
    );

    controles.current.update();

    if (
      camera.position.distanceTo(posicion.current) < 0.03 &&
      controles.current.target.distanceTo(objetivo.current) < 0.03
    ) {
      animando.current = false;
    }
  });

  return null;
}

// Escenario principal
export default function HotelExterior({ entrar }) {
  const [area, setArea] = useState(null);
  const [solicitud, setSolicitud] = useState(0);
  const controles = useRef();

  function seleccionarArea(nombre) {
    setArea(nombre);
    setSolicitud((valor) => valor + 1);
  }

  const botonBase = {
    padding: '9px 14px',
    border: '1px solid #a7dfce',
    borderRadius: '20px',
    cursor: 'pointer',
    fontSize: '12px'
  };

  return (
    <div style={{ width: '100%' }}>

      {/* Selector de instalaciones */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: '8px',
        padding: '12px'
      }}>
        <button
          onClick={() => seleccionarArea(null)}
          style={{
            ...botonBase,
            background: !area ? '#a7dfce' : 'transparent',
            color: !area ? '#17483d' : '#ffffff',
            fontWeight: 'bold'
          }}
        >
          Vista general
        </button>

        {Object.keys(destinos).map((nombre) => (
          <button
            key={nombre}
            onClick={() => seleccionarArea(nombre)}
            style={{
              ...botonBase,
              background:
                area === nombre ? '#ef8525' : 'transparent',
              color: '#ffffff'
            }}
          >
            {nombre}
          </button>
        ))}
      </div>

      {/* Visor 3D */}
      <div style={{
        width: '100%',
        height: '540px'
      }}>
        <Canvas
          shadows
          camera={{
            position: [20, 18, 20],
            fov: 40
          }}
          dpr={[1, 1.5]}
        >
          <ambientLight intensity={1.3} />

          <hemisphereLight
            args={['#e6f4ff', '#8a9e76', 0.8]}
          />

          <directionalLight
            position={[8, 15, 8]}
            intensity={2.2}
            castShadow
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
            shadow-camera-left={-12}
            shadow-camera-right={12}
            shadow-camera-top={12}
            shadow-camera-bottom={-12}
            shadow-normalBias={0.02}
          />

          <Resort
            seleccionar={seleccionarArea}
            area={area}
          />

          <OrbitControls
            ref={controles}
            enablePan
            enableZoom
            enableDamping
            autoRotate={false}
            minDistance={4}
            maxDistance={42}
            maxPolarAngle={Math.PI / 2.2}
          />

          <CamaraHotel
            area={area}
            controles={controles}
            solicitud={solicitud}
          />
        </Canvas>
      </div>

      {/* Panel de información */}
      <div style={{
        padding: '20px',
        textAlign: 'center',
        color: '#ffffff',
        background: 'rgba(255,255,255,0.08)',
        borderRadius: '16px'
      }}>
        {area ? (
          <>
            <span style={{
              color: '#a7dfce',
              fontSize: '11px',
              letterSpacing: '2px'
            }}>
              INSTALACIÓN SELECCIONADA
            </span>

            <h2 style={{
              margin: '10px 0',
              color: '#ffffff',
              fontSize: '26px'
            }}>
              {area}
            </h2>

            <p style={{
              color: '#d3e7df',
              marginBottom: '20px'
            }}>
              {destinos[area].descripcion}
            </p>

            <div style={{
              display: 'flex',
              justifyContent: 'center',
              flexWrap: 'wrap',
              gap: '12px'
            }}>
              <button
                onClick={() => entrar(area)}
                style={{
                  padding: '12px 20px',
                  background: '#ef8525',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: '10px',
                  fontWeight: 'bold',
                  cursor: 'pointer'
                }}
              >
                Entrar a {area}
              </button>

              <Link
                to={destinos[area].ruta}
                style={{
                  padding: '12px 20px',
                  borderRadius: '10px',
                  background: '#ef8525',
                  color: '#ffffff',
                  textDecoration: 'none',
                  fontWeight: 'bold'
                }}
              >
                {destinos[area].boton}
              </Link>

              <button
                onClick={() => seleccionarArea(null)}
                style={{
                  border: 'none',
                  borderRadius: '10px',
                  padding: '12px 20px',
                  background: '#a7dfce',
                  color: '#17483d',
                  cursor: 'pointer',
                  fontWeight: 'bold'
                }}
              >
                Ver todo el hotel
              </button>
            </div>
          </>
        ) : (
          <>
            <h3 style={{
              margin: '0 0 10px',
              color: '#ffffff'
            }}>
              Bienvenido a PetStay Hotel & Resort
            </h3>

            <p style={{
              margin: 0,
              color: '#d3e7df'
            }}>
              Descubre nuestras instalaciones y disfruta
              de una experiencia interactiva.
            </p>
          </>
        )}
      </div>
    </div>
  );
}


