
import { useState, useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import {
  OrbitControls,
  RoundedBox,
  Billboard,
  Text
} from '@react-three/drei';
import { Link } from 'react-router-dom';

const C = {
  verde: '#24594d',
  cesped: '#86b879',
  menta: '#a8d5c4',
  naranja: '#ef8525',
  madera: '#b88d60',
  crema: '#f4ead8',
  blanco: '#fafaf7',
  oscuro: '#344640',
  azul: '#83bdcc'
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

function Esfera({ position, scale, color }) {
  return (
    <mesh position={position} scale={scale} castShadow>
      <sphereGeometry args={[1, 16, 16]} />
      <meshStandardMaterial color={color} />
    </mesh>
  );
}

function Cilindro({
  position,
  radio = 0.1,
  altura = 1,
  color = C.madera,
  rotation = [0, 0, 0]
}) {
  return (
    <mesh position={position} rotation={rotation} castShadow>
      <cylinderGeometry args={[radio, radio, altura, 16]} />
      <meshStandardMaterial color={color} />
    </mesh>
  );
}

function Etiqueta({ texto, position, activa }) {
  return (
    <Billboard position={position} follow>
      <mesh renderOrder={10}>
        <planeGeometry args={[2.55, 0.42]} />
        <meshBasicMaterial
          color={activa ? C.naranja : C.verde}
          depthTest={false}
          depthWrite={false}
        />
      </mesh>

      <Text
        position={[0, 0, 0.025]}
        fontSize={0.16}
        color="#ffffff"
        renderOrder={11}
        material-depthTest={false}
        material-depthWrite={false}
      >
        {texto}
      </Text>
    </Billboard>
  );
}

function Zona({ nombre, seleccionar, children }) {
  return (
    <group
      onClick={(e) => {
        e.stopPropagation();
        if (e.delta <= 5) seleccionar(nombre);
      }}
    >
      {children}
    </group>
  );
}

/* ÁRBOLES CON MOVIMIENTO */

function Arbol({ position, escala = 1 }) {
  const hojas = useRef();

  useFrame(({ clock }) => {
    if (hojas.current) {
      hojas.current.rotation.z =
        Math.sin(clock.getElapsedTime() * 0.8 + position[0])
        * 0.035;
    }
  });

  return (
    <group position={position} scale={escala}>
      <Cilindro
        position={[0, 0.85, 0]}
        radio={0.13}
        altura={1.7}
      />

      <group ref={hojas} position={[0, 1.5, 0]}>
        <Esfera
          position={[0, 0.45, 0]}
          scale={[0.75, 0.95, 0.7]}
          color="#397d4b"
        />

        <Esfera
          position={[-0.4, 0.2, 0.1]}
          scale={[0.52, 0.65, 0.55]}
          color="#559d59"
        />

        <Esfera
          position={[0.4, 0.3, -0.1]}
          scale={[0.55, 0.7, 0.55]}
          color="#69a963"
        />
      </group>
    </group>
  );
}

function Flores({ position }) {
  return (
    <group position={position}>
      <Caja
        size={[1.3, 0.3, 0.65]}
        position={[0, 0.15, 0]}
        color={C.madera}
      />

      <Caja
        size={[1.15, 0.05, 0.5]}
        position={[0, 0.32, 0]}
        color="#62513c"
      />

      {Array.from({ length: 5 }, (_, i) => (
        <group key={i} position={[-0.48 + i * 0.24, 0.35, 0]}>
          <Cilindro
            position={[0, 0.13, 0]}
            radio={0.025}
            altura={0.26}
            color="#397d4b"
          />

          <Esfera
            position={[0, 0.28, 0]}
            scale={[0.09, 0.07, 0.09]}
            color={['#ef8525', '#ffffff', '#e6b44c'][i % 3]}
          />

          <Esfera
            position={[0.08, 0.12, 0]}
            scale={[0.1, 0.045, 0.06]}
            color="#559d59"
          />
        </group>
      ))}
    </group>
  );
}

/* MASCOTAS EN MOVIMIENTO */

function Mascota({
  ruta,
  color = '#bd874e',
  gato = false,
  escala = 1,
  velocidad = 1.4,
  fase = 0
}) {
  const grupo = useRef();
  const cuerpo = useRef();
  const cola = useRef();
  const patas = useRef([]);
  const objetivo = useRef(1);

  useFrame(({ clock }, delta) => {
    if (!grupo.current || ruta.length < 2) return;

    const t = clock.getElapsedTime() + fase;
    const actual = grupo.current.position;
    const destino = ruta[objetivo.current];

    const dx = destino[0] - actual.x;
    const dz = destino[1] - actual.z;
    const distancia = Math.hypot(dx, dz);

    if (distancia < 0.08) {
      objetivo.current =
        (objetivo.current + 1) % ruta.length;
    } else {
      const paso = Math.min(
        velocidad * Math.min(delta, 0.05),
        distancia
      );

      actual.x += dx / distancia * paso;
      actual.z += dz / distancia * paso;

      const angulo = Math.atan2(dx, dz);
      const diferencia = Math.atan2(
        Math.sin(angulo - grupo.current.rotation.y),
        Math.cos(angulo - grupo.current.rotation.y)
      );

      grupo.current.rotation.y +=
        diferencia * Math.min(delta * 8, 1);
    }

    if (cuerpo.current) {
      cuerpo.current.position.y =
        Math.abs(Math.sin(t * 9)) * 0.055;
    }

    if (cola.current) {
      cola.current.rotation.y = Math.sin(t * 6) * 0.45;
    }

    patas.current.forEach((pata, i) => {
      if (pata) {
        pata.rotation.x =
          Math.sin(t * 9 + i * Math.PI) * 0.5;
      }
    });
  });

  return (
    <group
      ref={grupo}
      position={[ruta[0][0], 0.08, ruta[0][1]]}
      scale={escala}
    >
      <group ref={cuerpo}>
        <Esfera
          position={[0, 0.42, 0]}
          scale={[0.24, 0.25, 0.43]}
          color={color}
        />

        <Esfera
          position={[0, 0.65, 0.38]}
          scale={[0.23, 0.23, 0.22]}
          color={color}
        />

        <Esfera
          position={[0, 0.57, 0.57]}
          scale={[0.14, 0.11, gato ? 0.08 : 0.15]}
          color="#f3e3cc"
        />

        <Esfera
          position={[0, 0.62, gato ? 0.64 : 0.71]}
          scale={[0.055, 0.04, 0.04]}
          color="#292929"
        />

        {[-1, 1].map((lado) => (
          <group key={lado}>
            <Esfera
              position={[lado * 0.09, 0.71, 0.56]}
              scale={[0.028, 0.035, 0.02]}
              color="#292929"
            />

            {gato ? (
              <mesh
                position={[lado * 0.15, 0.88, 0.38]}
                rotation={[0, 0, -lado * 0.2]}
              >
                <coneGeometry args={[0.1, 0.24, 4]} />
                <meshStandardMaterial color={color} />
              </mesh>
            ) : (
              <Esfera
                position={[lado * 0.22, 0.6, 0.35]}
                scale={[0.085, 0.2, 0.1]}
                color="#805b3b"
              />
            )}
          </group>
        ))}

        {[
          [-0.15, 0.25],
          [0.15, 0.25],
          [0.15, -0.25],
          [-0.15, -0.25]
        ].map(([x, z], i) => (
          <group
            key={i}
            ref={(elemento) => {
              patas.current[i] = elemento;
            }}
            position={[x, 0.32, z]}
          >
            <Esfera
              position={[0, -0.14, 0]}
              scale={[0.075, 0.18, 0.085]}
              color={color}
            />
          </group>
        ))}

        <group ref={cola} position={[0, 0.48, -0.36]}>
          <Cilindro
            position={[0, 0.15, -0.13]}
            radio={0.05}
            altura={gato ? 0.5 : 0.34}
            rotation={[-0.8, 0, 0]}
            color={color}
          />
        </group>

        <mesh position={[0, 0.51, 0.27]}>
          <torusGeometry args={[0.17, 0.025, 10, 24]} />
          <meshStandardMaterial color={C.naranja} />
        </mesh>
      </group>
    </group>
  );
}

/* PELOTAS ANIMADAS */

function Pelota({ position, color, animada = false }) {
  const pelota = useRef();

  useFrame(({ clock }) => {
    if (pelota.current && animada) {
      const t = clock.getElapsedTime();

      pelota.current.position.y =
        0.18 + Math.abs(Math.sin(t * 2)) * 0.35;

      pelota.current.rotation.z = t;
    }
  });

  return (
    <group position={position}>
      <mesh ref={pelota} position={[0, 0.18, 0]} castShadow>
        <sphereGeometry args={[0.18, 20, 20]} />
        <meshStandardMaterial color={color} />
      </mesh>
    </group>
  );
}

/* CIRCUITO DE AGILIDAD */

function Aro({ position, color }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.85, 0]} castShadow>
        <torusGeometry args={[0.62, 0.09, 12, 32]} />
        <meshStandardMaterial color={color} />
      </mesh>

      {[-0.65, 0.65].map((x) => (
        <Caja
          key={x}
          size={[0.13, 0.65, 0.13]}
          position={[x, 0.33, 0]}
          color={C.blanco}
        />
      ))}

      <Caja
        size={[1.65, 0.12, 0.55]}
        position={[0, 0.06, 0]}
        color={C.madera}
      />
    </group>
  );
}

function Rampa({ position }) {
  return (
    <group position={position}>
      <Caja
        size={[1.25, 0.15, 2.1]}
        position={[0, 0.67, -0.9]}
        rotation={[0.55, 0, 0]}
        color={C.naranja}
      />

      <Caja
        size={[1.25, 0.15, 2.1]}
        position={[0, 0.67, 0.9]}
        rotation={[-0.55, 0, 0]}
        color={C.verde}
      />

      {[-1, 1].map((lado) =>
        Array.from({ length: 4 }, (_, i) => (
          <Caja
            key={`${lado}-${i}`}
            size={[1.2, 0.055, 0.08]}
            position={[
              0,
              1.13 - i * 0.23,
              lado * (0.12 + i * 0.42)
            ]}
            color={C.blanco}
          />
        ))
      )}
    </group>
  );
}

function Tunel({ position }) {
  return (
    <group position={position}>
      <mesh
        position={[0, 0.67, 0]}
        rotation={[Math.PI / 2, 0, 0]}
        castShadow
      >
        <cylinderGeometry args={[0.62, 0.62, 2.2, 32, 1, true]} />
        <meshStandardMaterial color={C.azul} side={2} />
      </mesh>

      {[-1, -0.5, 0, 0.5, 1].map((z) => (
        <mesh key={z} position={[0, 0.67, z]}>
          <torusGeometry args={[0.64, 0.045, 10, 32]} />
          <meshStandardMaterial color={C.naranja} />
        </mesh>
      ))}
    </group>
  );
}

function Agilidad({ area, seleccionar }) {
  return (
    <group position={[-3.3, 0, -2.8]}>
      <Zona nombre="Agilidad" seleccionar={seleccionar}>
        <Caja
          size={[5.5, 0.035, 4.1]}
          position={[0, 0.035, 0]}
          color={area === 'Agilidad' ? '#c4dfaa' : '#a8cb8c'}
        />

        <Rampa position={[-1.65, 0.05, 0]} />

        <Aro
          position={[0, 0.05, -0.8]}
          color={C.naranja}
        />

        <Aro
          position={[0, 0.05, 0.85]}
          color={C.verde}
        />

        <Tunel position={[1.65, 0.05, 0]} />

        <Etiqueta
          texto="Circuito de agilidad"
          position={[0, 2.45, -1.6]}
          activa={area === 'Agilidad'}
        />
      </Zona>
    </group>
  );
}

/* CUIDADOR ANIMADO */

function Cuidador() {
  const brazo = useRef();
  const cabeza = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    if (brazo.current) {
      brazo.current.rotation.x =
        -0.65 + Math.sin(t * 2) * 0.35;
    }

    if (cabeza.current) {
      cabeza.current.rotation.y = Math.sin(t) * 0.2;
    }
  });

  return (
    <group position={[-0.3, 0.05, 2.7]} rotation={[0, -0.8, 0]}>
      {[-0.14, 0.14].map((x) => (
        <group key={x}>
          <Caja
            size={[0.21, 0.72, 0.22]}
            position={[x, 0.45, 0]}
            color="#3c5055"
            radio={0.07}
          />

          <Esfera
            position={[x, 0.09, 0.08]}
            scale={[0.12, 0.09, 0.19]}
            color="#26302d"
          />
        </group>
      ))}

      <Caja
        size={[0.52, 0.72, 0.31]}
        position={[0, 1.05, 0]}
        color={C.verde}
        radio={0.08}
      />

      <Text
        position={[0, 1.2, 0.17]}
        fontSize={0.09}
        color="#ffffff"
      >
        PetStay
      </Text>

      <group ref={cabeza} position={[0, 1.68, 0]}>
        <Esfera
          position={[0, 0, 0]}
          scale={[0.19, 0.24, 0.18]}
          color="#c99572"
        />

        <Esfera
          position={[0, 0.17, 0]}
          scale={[0.21, 0.12, 0.2]}
          color={C.naranja}
        />

        <Caja
          size={[0.3, 0.045, 0.25]}
          position={[0, 0.14, 0.18]}
          color={C.naranja}
        />

        {[-1, 1].map((lado) => (
          <Esfera
            key={lado}
            position={[lado * 0.075, 0.035, 0.16]}
            scale={[0.023, 0.025, 0.015]}
            color="#292929"
          />
        ))}
      </group>

      <group position={[-0.3, 1.3, 0]}>
        <Cilindro
          position={[0, -0.15, 0]}
          radio={0.085}
          altura={0.32}
          color={C.verde}
        />

        <Cilindro
          position={[0, -0.4, 0]}
          radio={0.065}
          altura={0.28}
          color="#c99572"
        />
      </group>

      <group ref={brazo} position={[0.3, 1.3, 0]}>
        <Cilindro
          position={[0, -0.15, 0]}
          radio={0.085}
          altura={0.32}
          color={C.verde}
        />

        <Cilindro
          position={[0, -0.4, 0]}
          radio={0.065}
          altura={0.28}
          color="#c99572"
        />

        <Esfera
          position={[0, -0.59, 0]}
          scale={[0.11, 0.11, 0.11]}
          color={C.naranja}
        />
      </group>
    </group>
  );
}

/* PARQUE CANINO */

function ParqueCanino({ area, seleccionar }) {
  return (
    <group>
      <Zona nombre="Juegos caninos" seleccionar={seleccionar}>
        <Caja
          size={[6.3, 0.035, 4.4]}
          position={[-3.1, 0.035, 2.4]}
          color={area === 'Juegos caninos' ? '#b8dca1' : '#91c080'}
        />

        <Pelota
          position={[-3.8, 0.05, 2.5]}
          color={C.naranja}
          animada
        />

        <Pelota
          position={[-5, 0.05, 3.3]}
          color="#dfc34c"
        />

        <Pelota
          position={[-2.4, 0.05, 1.5]}
          color={C.azul}
        />

        <Mascota
          ruta={[
            [-5.3, 1.1],
            [-1.5, 1.1],
            [-1.5, 3.8],
            [-5.3, 3.8]
          ]}
          color="#bd874e"
          velocidad={1.8}
        />

        <Mascota
          ruta={[
            [-4.8, 3.3],
            [-3.2, 1.5],
            [-2.1, 3.3]
          ]}
          color="#e4d4bc"
          escala={0.85}
          velocidad={1.5}
          fase={2}
        />

        <Mascota
          ruta={[
            [-5.5, 2.2],
            [-3.7, 3.7],
            [-2.1, 2.3],
            [-3.7, 0.9]
          ]}
          color="#655044"
          escala={0.9}
          velocidad={1.3}
          fase={4}
        />

        <Etiqueta
          texto="Juegos caninos"
          position={[-3.3, 2.1, 0.65]}
          activa={area === 'Juegos caninos'}
        />
      </Zona>
    </group>
  );
}

/* PARQUE FELINO */

function TorreFelina({ position }) {
  return (
    <group position={position}>
      <Caja
        size={[1.5, 0.15, 1.5]}
        position={[0, 0.1, 0]}
        color={C.madera}
      />

      <Cilindro
        position={[0, 1, 0]}
        radio={0.14}
        altura={1.9}
        color="#c5ab83"
      />

      {[0.65, 1.2, 1.85].map((y, i) => (
        <Caja
          key={i}
          size={[1.15, 0.13, 0.9]}
          position={[i % 2 ? -0.4 : 0.4, y, 0]}
          color={C.madera}
        />
      ))}

      <Caja
        size={[0.85, 0.6, 0.85]}
        position={[0.4, 2.2, 0]}
        color={C.crema}
        radio={0.08}
      />

      <Esfera
        position={[0.4, 2.2, 0.43]}
        scale={[0.24, 0.25, 0.025]}
        color={C.oscuro}
      />
    </group>
  );
}

function ParqueFelino({ area, seleccionar }) {
  return (
    <group>
      <Zona nombre="Jardín felino" seleccionar={seleccionar}>
        <Caja
          size={[4.8, 0.035, 4.5]}
          position={[3.6, 0.035, -2.45]}
          color={area === 'Jardín felino' ? '#f0d8ae' : '#e3cda7'}
        />

        <TorreFelina position={[4.9, 0.05, -3.6]} />
        <TorreFelina position={[2.3, 0.05, -3.6]} />

        <Caja
          size={[2.6, 0.13, 0.6]}
          position={[3.6, 1.85, -3.6]}
          color={C.madera}
        />

        <Tunel position={[4.7, 0.05, -1.7]} />

        <Mascota
          ruta={[
            [2, -2.1],
            [3.5, -2.1],
            [3.5, -0.8],
            [2, -0.8]
          ]}
          gato
          color="#dba052"
          escala={0.68}
          velocidad={0.85}
        />

        <Mascota
          ruta={[
            [2.1, -0.65],
            [5.4, -0.65],
            [5.4, -0.95],
            [2.1, -0.95]
          ]}
          gato
          color="#9ca4aa"
          escala={0.65}
          velocidad={0.7}
          fase={3}
        />

        <Pelota
          position={[2.1, 0.05, -1.6]}
          color="#dfad50"
        />

        <Etiqueta
          texto="Jardín felino"
          position={[3.6, 3.15, -3.2]}
          activa={area === 'Jardín felino'}
        />
      </Zona>
    </group>
  );
}

/* DESCANSO */

function Banca({ position }) {
  return (
    <group position={position}>
      {[-0.7, 0.7].map((x) => (
        <Caja
          key={x}
          size={[0.13, 0.5, 0.65]}
          position={[x, 0.25, 0]}
          color={C.oscuro}
        />
      ))}

      {[0, 1, 2].map((i) => (
        <Caja
          key={i}
          size={[1.8, 0.1, 0.18]}
          position={[0, 0.53, -0.2 + i * 0.2]}
          color={C.madera}
        />
      ))}

      {[0, 1, 2].map((i) => (
        <Caja
          key={i}
          size={[1.8, 0.16, 0.09]}
          position={[0, 0.75 + i * 0.18, -0.32]}
          color={C.madera}
        />
      ))}
    </group>
  );
}

function Descanso({ area, seleccionar }) {
  return (
    <group position={[3.65, 0, 2.65]}>
      <Zona nombre="Descanso" seleccionar={seleccionar}>
        <Caja
          size={[4.7, 0.035, 3.6]}
          position={[0, 0.035, 0]}
          color={area === 'Descanso' ? '#f3d9ac' : C.crema}
        />

        {/* Pérgola */}
        {[-1.75, 1.75].map((x) =>
          [-1.25, 1.25].map((z) => (
            <Caja
              key={`${x}-${z}`}
              size={[0.14, 2.6, 0.14]}
              position={[x, 1.3, z]}
              color={C.madera}
            />
          ))
        )}

        {[-1.25, 1.25].map((z) => (
          <Caja
            key={z}
            size={[3.9, 0.18, 0.2]}
            position={[0, 2.6, z]}
            color={C.madera}
          />
        ))}

        {Array.from({ length: 7 }, (_, i) => (
          <Caja
            key={i}
            size={[0.16, 0.13, 2.9]}
            position={[-1.8 + i * 0.6, 2.75, 0]}
            color={C.madera}
          />
        ))}

        <Banca position={[-0.9, 0.05, -0.8]} />
        <Banca position={[0.9, 0.05, -0.8]} />

        <Caja
          size={[1.8, 0.12, 0.85]}
          position={[0, 0.16, 0.6]}
          color={C.menta}
          radio={0.1}
        />

        <Cilindro
          position={[-1.3, 0.17, 0.7]}
          radio={0.25}
          altura={0.2}
          color={C.blanco}
        />

        <Cilindro
          position={[-1.3, 0.28, 0.7]}
          radio={0.2}
          altura={0.025}
          color={C.azul}
        />

        <Flores position={[0, 0.05, 1.3]} />

        <Etiqueta
          texto="Descanso e hidratación"
          position={[0, 3.2, 0]}
          activa={area === 'Descanso'}
        />
      </Zona>
    </group>
  );
}

/* CERCAS */

function Cerca({ position, largo, rotation = 0 }) {
  const cantidad = Math.ceil(largo / 0.85);

  return (
    <group position={position} rotation={[0, rotation, 0]}>
      {Array.from({ length: cantidad + 1 }, (_, i) => (
        <Caja
          key={i}
          size={[0.12, 0.85, 0.12]}
          position={[-largo / 2 + i * largo / cantidad, 0.43, 0]}
          color={C.blanco}
        />
      ))}

      {[0.3, 0.65].map((y) => (
        <Caja
          key={y}
          size={[largo, 0.11, 0.09]}
          position={[0, y, 0]}
          color={C.blanco}
        />
      ))}
    </group>
  );
}

/* ESCENARIO COMPLETO */

function Escenario({ area, seleccionar, salir }) {
  return (
    <group>
      <Caja
        size={[14, 0.45, 12]}
        position={[0, -0.25, 0]}
        color={C.verde}
        radio={0.12}
      />

      <Caja
        size={[13.8, 0.08, 11.8]}
        position={[0, -0.015, 0]}
        color={C.cesped}
      />

      {/* Senderos */}
      <Caja
        size={[1.5, 0.045, 11.7]}
        position={[0.25, 0.04, 0]}
        color={C.crema}
      />

      <Caja
        size={[13.6, 0.045, 0.9]}
        position={[0, 0.04, -0.2]}
        color={C.crema}
      />

      <Agilidad area={area} seleccionar={seleccionar} />
      <ParqueCanino area={area} seleccionar={seleccionar} />
      <ParqueFelino area={area} seleccionar={seleccionar} />
      <Descanso area={area} seleccionar={seleccionar} />

      <Cuidador />

      {/* Cerca exterior */}
      <Cerca position={[0, 0.05, -5.8]} largo={13.5} />

      <Cerca
        position={[-6.8, 0.05, 0]}
        largo={11.6}
        rotation={Math.PI / 2}
      />

      <Cerca
        position={[6.8, 0.05, 0]}
        largo={11.6}
        rotation={Math.PI / 2}
      />

      <Cerca position={[-4.1, 0.05, 5.8]} largo={5.4} />
      <Cerca position={[4.3, 0.05, 5.8]} largo={5} />

      {/* Separación del jardín felino */}
      <Cerca
        position={[1.2, 0.05, -2.6]}
        largo={4.8}
        rotation={Math.PI / 2}
      />

      <Cerca
        position={[3.8, 0.05, -0.3]}
        largo={5.1}
      />

      {/* Vegetación */}
      {[
        [-6.1, -5],
        [6.1, -5],
        [-6.1, 4.9],
        [6.1, 4.9],
        [-0.8, -5.1],
        [1.6, 4.9]
      ].map(([x, z], i) => (
        <Arbol
          key={i}
          position={[x, 0.05, z]}
          escala={i % 2 ? 0.85 : 1}
        />
      ))}

      <Flores position={[-2.3, 0.05, 5.1]} />
      <Flores position={[3.3, 0.05, 5.1]} />

      {/* Entrada al parque */}
      <group position={[0.25, 0, 5.65]}>
        {[-1.25, 1.25].map((x) => (
          <Caja
            key={x}
            size={[0.18, 2.8, 0.18]}
            position={[x, 1.4, 0]}
            color={C.verde}
          />
        ))}

        <Caja
          size={[2.9, 0.65, 0.2]}
          position={[0, 2.65, 0]}
          color={C.verde}
          radio={0.06}
        />

        <Text
          position={[0, 2.75, 0.12]}
          fontSize={0.23}
          color="#ffffff"
        >
          PetStay Park
        </Text>

        <Text
          position={[0, 2.49, 0.12]}
          fontSize={0.12}
          color="#f4bc7b"
        >
          JUEGO Y BIENESTAR
        </Text>

        <group
          onClick={(e) => {
            e.stopPropagation();
            if (e.delta <= 5) salir();
          }}
        >
          <Etiqueta
            texto="Salir al resort"
            position={[0, 3.35, 0]}
            activa={false}
          />
        </group>
      </group>
    </group>
  );
}

const informacion = {
  Agilidad: {
    titulo: 'Circuito de agilidad',
    descripcion:
      'Rampas, túneles y obstáculos diseñados para estimular la actividad física y mental de los perros.'
  },
  'Juegos caninos': {
    titulo: 'Parque de juegos caninos',
    descripcion:
      'Espacio abierto para correr, jugar y socializar bajo supervisión del personal.'
  },
  'Jardín felino': {
    titulo: 'Jardín recreativo felino',
    descripcion:
      'Zona independiente con plataformas, túneles, rascadores y espacios de exploración para gatos.'
  },
  Descanso: {
    titulo: 'Descanso e hidratación',
    descripcion:
      'Área de sombra y tranquilidad para recuperar energía después de las actividades recreativas.'
  }
};

export default function InteriorRecreacion({ salir }) {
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
            PetStay Park
          </h2>

          <p style={{ margin: 0, color: '#c9e2d7' }}>
            Diversión, naturaleza y nuevas aventuras.
          </p>
        </div>

        <button
          onClick={salir}
          style={{
            ...boton,
            background: C.naranja,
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
                area === nombre ? C.naranja : '#dcebe3',
              color:
                area === nombre ? '#ffffff' : C.verde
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
          height: 'clamp(380px, 55vw, 600px)',
          position: 'relative',
          isolation: 'isolate'
        }}
      >
        <Canvas
          shadows
          dpr={[1, 1.5]}
          camera={{
            position: [14, 15, 19],
            fov: 42
          }}
        >
          <color attach="background" args={['#dcebdc']} />

          <ambientLight intensity={1.2} />

          <hemisphereLight
            args={['#e9f6ff', '#78985f', 0.9]}
          />

          <directionalLight
            position={[7, 14, 8]}
            intensity={2.2}
            color="#fff3d6"
            castShadow
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
            shadow-camera-left={-10}
            shadow-camera-right={10}
            shadow-camera-top={10}
            shadow-camera-bottom={-10}
            shadow-normalBias={0.025}
          />

          <directionalLight
            position={[-6, 5, 3]}
            intensity={0.6}
            color="#d8edff"
          />

          <Suspense fallback={null}>
            <Escenario
              area={area}
              seleccionar={setArea}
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
            maxDistance={42}
            maxPolarAngle={Math.PI / 2.1}
            target={[0, 0.6, 0]}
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
                background: C.naranja,
                color: '#ffffff',
                textDecoration: 'none'
              }}
            >
              Consultar actividades →
            </Link>
          </>
        ) : (
          <>
            <h3 style={{ marginTop: 0 }}>
              Bienvenido a PetStay Park
            </h3>

            <p style={{ color: '#dcebe3' }}>
              Descubre un espacio lleno de naturaleza,
              juegos y experiencias para nuestras mascotas.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
