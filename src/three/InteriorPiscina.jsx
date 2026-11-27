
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
  naranja: '#ef8525',
  menta: '#a8d5c4',
  crema: '#f4ead8',
  blanco: '#fafaf7',
  madera: '#b88d60',
  oscuro: '#344640',
  agua: '#54bfd8',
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
      <cylinderGeometry args={[radio, radio, altura, 20]} />
      <meshStandardMaterial color={color} />
    </mesh>
  );
}

function Etiqueta({ texto, position, activa }) {
  return (
    <Billboard position={position} follow>
      <mesh renderOrder={10}>
        <planeGeometry args={[2.7, 0.43]} />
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

/* AGUA ANIMADA */

function Agua({ ancho, largo, position }) {
  const superficie = useRef();
  const reflejos = useRef([]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    if (superficie.current) {
      const geometria = superficie.current.geometry;
      const vertices = geometria.attributes.position;

      for (let i = 0; i < vertices.count; i++) {
        const x = vertices.getX(i);
        const y = vertices.getY(i);

        vertices.setZ(
          i,
          Math.sin(x * 2.2 + t * 1.8) * 0.025 +
          Math.cos(y * 2.6 - t * 1.4) * 0.018
        );
      }

      vertices.needsUpdate = true;
      geometria.computeVertexNormals();
    }

    reflejos.current.forEach((reflejo, i) => {
      if (reflejo) {
        reflejo.position.x =
          Math.sin(t * 0.7 + i) * ancho * 0.25;

        reflejo.material.opacity =
          0.18 + Math.sin(t * 1.4 + i) * 0.09;
      }
    });
  });

  return (
    <group position={position}>
      <mesh
        ref={superficie}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
      >
        <planeGeometry args={[ancho, largo, 30, 24]} />

        <meshStandardMaterial
          color={C.agua}
          transparent
          opacity={0.76}
          roughness={0.19}
          metalness={0.12}
          depthWrite={false}
          side={2}
        />
      </mesh>

      {Array.from({ length: 8 }, (_, i) => (
        <mesh
          key={i}
          ref={(elemento) => {
            reflejos.current[i] = elemento;
          }}
          position={[
            0,
            0.055,
            -largo * 0.4 + i * largo * 0.11
          ]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <planeGeometry args={[ancho * 0.3, 0.035]} />

          <meshBasicMaterial
            color="#ffffff"
            transparent
            opacity={0.25}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  );
}

/* PERRITOS NADANDO */

function PerroNadando({
  centro,
  radioX = 1.5,
  radioZ = 1,
  color = '#bd874e',
  escala = 1,
  fase = 0,
  velocidad = 0.55
}) {
  const grupo = useRef();
  const patas = useRef([]);
  const cola = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const angulo = t * velocidad + fase;

    if (grupo.current) {
      grupo.current.position.x =
        centro[0] + Math.cos(angulo) * radioX;

      grupo.current.position.z =
        centro[2] + Math.sin(angulo) * radioZ;

      grupo.current.position.y =
        centro[1] + Math.sin(t * 4 + fase) * 0.035;

      grupo.current.rotation.y = Math.atan2(
        -Math.sin(angulo) * radioX,
        Math.cos(angulo) * radioZ
      );
    }

    patas.current.forEach((pata, i) => {
      if (pata) {
        pata.rotation.x =
          Math.sin(t * 7 + i * Math.PI) * 0.65;
      }
    });

    if (cola.current) {
      cola.current.rotation.y =
        Math.sin(t * 5) * 0.4;
    }
  });

  return (
    <group ref={grupo} position={centro} scale={escala}>
      <Esfera
        position={[0, -0.08, 0]}
        scale={[0.24, 0.23, 0.43]}
        color={color}
      />

      <Esfera
        position={[0, 0.2, 0.36]}
        scale={[0.24, 0.24, 0.23]}
        color={color}
      />

      <Esfera
        position={[0, 0.12, 0.56]}
        scale={[0.15, 0.11, 0.15]}
        color="#f3e3cc"
      />

      <Esfera
        position={[0, 0.17, 0.69]}
        scale={[0.055, 0.04, 0.04]}
        color="#292929"
      />

      {[-1, 1].map((lado) => (
        <group key={lado}>
          <Esfera
            position={[lado * 0.1, 0.26, 0.55]}
            scale={[0.025, 0.035, 0.025]}
            color="#292929"
          />

          <Esfera
            position={[lado * 0.23, 0.14, 0.35]}
            scale={[0.09, 0.18, 0.11]}
            color="#805b3b"
          />
        </group>
      ))}

      {/* Chaleco de flotación */}
      <Caja
        size={[0.5, 0.22, 0.55]}
        position={[0, 0.08, -0.05]}
        color={C.naranja}
        radio={0.09}
      />

      {[-0.2, 0.12].map((z) => (
        <Caja
          key={z}
          size={[0.52, 0.045, 0.06]}
          position={[0, 0.21, z]}
          color={C.oscuro}
        />
      ))}

      {[
        [-0.15, 0.25],
        [0.15, 0.25],
        [-0.15, -0.25],
        [0.15, -0.25]
      ].map(([x, z], i) => (
        <group
          key={i}
          ref={(elemento) => {
            patas.current[i] = elemento;
          }}
          position={[x, -0.15, z]}
        >
          <Esfera
            position={[0, -0.13, 0]}
            scale={[0.08, 0.17, 0.08]}
            color={color}
          />
        </group>
      ))}

      <group ref={cola} position={[0, 0.02, -0.35]}>
        <Cilindro
          position={[0, 0.1, -0.12]}
          radio={0.05}
          altura={0.32}
          rotation={[-0.8, 0, 0]}
          color={color}
        />
      </group>
    </group>
  );
}

/* FLOTADORES */

function Flotador({ position, color, fase = 0 }) {
  const grupo = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() + fase;

    if (grupo.current) {
      grupo.current.position.y =
        position[1] + Math.sin(t * 2) * 0.045;

      grupo.current.position.x =
        position[0] + Math.sin(t * 0.5) * 0.18;

      grupo.current.rotation.z =
        Math.sin(t) * 0.06;

      grupo.current.rotation.y = t * 0.12;
    }
  });

  return (
    <group ref={grupo} position={position}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} castShadow>
        <torusGeometry args={[0.4, 0.12, 16, 36]} />
        <meshStandardMaterial color={color} />
      </mesh>

      {[0, 1, 2, 3].map((i) => (
        <Esfera
          key={i}
          position={[
            Math.cos(i * Math.PI / 2) * 0.4,
            0.09,
            Math.sin(i * Math.PI / 2) * 0.4
          ]}
          scale={[0.09, 0.045, 0.09]}
          color="#ffffff"
        />
      ))}
    </group>
  );
}

function PelotaFlotante({ position }) {
  const pelota = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    if (pelota.current) {
      pelota.current.position.y =
        position[1] + Math.sin(t * 2) * 0.045;

      pelota.current.position.z =
        position[2] + Math.sin(t * 0.6) * 0.2;

      pelota.current.rotation.z = t * 0.4;
    }
  });

  return (
    <mesh ref={pelota} position={position} castShadow>
      <sphereGeometry args={[0.19, 20, 20]} />
      <meshStandardMaterial color="#f5c54d" />
    </mesh>
  );
}

/* ESTRUCTURA DE PISCINAS */

function PiscinaBase({ ancho, largo }) {
  return (
    <group>
      <Caja
        size={[ancho + 0.5, 0.15, largo + 0.5]}
        position={[0, 0.075, 0]}
        color="#8ac7dc"
      />

      {[-1, 1].map((lado) => (
        <group key={lado}>
          <Caja
            size={[0.25, 0.55, largo + 0.5]}
            position={[
              lado * (ancho / 2 + 0.125),
              0.275,
              0
            ]}
            color={C.blanco}
          />

          <Caja
            size={[ancho, 0.55, 0.25]}
            position={[
              0,
              0.275,
              lado * (largo / 2 + 0.125)
            ]}
            color={C.blanco}
          />
        </group>
      ))}

      <Agua
        ancho={ancho}
        largo={largo}
        position={[0, 0.43, 0]}
      />
    </group>
  );
}

function Rampa({ position, rotation = 0 }) {
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <Caja
        size={[1.05, 0.12, 1.8]}
        position={[0, 0.34, 0]}
        rotation={[0.35, 0, 0]}
        color={C.madera}
      />

      {Array.from({ length: 7 }, (_, i) => (
        <Caja
          key={i}
          size={[1, 0.045, 0.07]}
          position={[
            0,
            0.12 + i * 0.08,
            0.72 - i * 0.24
          ]}
          color={C.verde}
        />
      ))}
    </group>
  );
}

/* PISCINA PRINCIPAL */

function PiscinaPrincipal({ area, seleccionar }) {
  return (
    <group position={[-2.9, 0.05, -1.4]}>
      <Zona nombre="Piscina principal" seleccionar={seleccionar}>
        <PiscinaBase ancho={6.1} largo={5} />

        <PerroNadando
          centro={[-0.6, 0.46, 0]}
          radioX={1.65}
          radioZ={1.5}
          color="#bd874e"
          fase={0}
        />

        <PerroNadando
          centro={[0.8, 0.46, 0]}
          radioX={1.45}
          radioZ={1.1}
          color="#e8d9c1"
          escala={0.85}
          fase={3}
          velocidad={0.43}
        />

        <Flotador
          position={[-2.25, 0.48, -1.7]}
          color={C.naranja}
        />

        <Flotador
          position={[2.2, 0.48, 1.55]}
          color="#e9c64c"
          fase={2}
        />

        <PelotaFlotante position={[0, 0.55, -1.8]} />

        <Rampa position={[0, 0.05, 2.7]} />

        <Etiqueta
          texto="Piscina principal"
          position={[0, 2.25, -2.2]}
          activa={area === 'Piscina principal'}
        />
      </Zona>
    </group>
  );
}

/* PISCINA PARA PERROS PEQUEÑOS */

function PiscinaPequena({ area, seleccionar }) {
  return (
    <group position={[3.9, 0.05, -3.2]}>
      <Zona nombre="Piscina pequeña" seleccionar={seleccionar}>
        <PiscinaBase ancho={3.7} largo={2.8} />

        <PerroNadando
          centro={[0, 0.46, 0]}
          radioX={1.05}
          radioZ={0.7}
          color="#8c6d52"
          escala={0.65}
          fase={1}
          velocidad={0.5}
        />

        <Flotador
          position={[1.1, 0.48, -0.7]}
          color="#ef8525"
          fase={3}
        />

        <Rampa position={[0, 0.05, 1.65]} />

        <Etiqueta
          texto="Piscina para pequeños"
          position={[0, 2.2, -1.2]}
          activa={area === 'Piscina pequeña'}
        />
      </Zona>
    </group>
  );
}

/* PALMERAS ANIMADAS */

function Palmera({ position, escala = 1 }) {
  const hojas = useRef();

  useFrame(({ clock }) => {
    if (hojas.current) {
      hojas.current.rotation.z =
        Math.sin(clock.getElapsedTime() * 0.8 + position[0])
        * 0.045;
    }
  });

  return (
    <group position={position} scale={escala}>
      <Cilindro
        position={[0, 1.4, 0]}
        radio={0.13}
        altura={2.8}
      />

      {Array.from({ length: 9 }, (_, i) => (
        <Cilindro
          key={i}
          position={[0, 0.2 + i * 0.3, 0]}
          radio={0.145}
          altura={0.045}
          color="#94704b"
        />
      ))}

      <group ref={hojas} position={[0, 2.8, 0]}>
        {Array.from({ length: 7 }, (_, i) => (
          <group
            key={i}
            rotation={[0, i * Math.PI * 2 / 7, 0]}
          >
            <mesh
              position={[0, 0.03, 0.65]}
              rotation={[0.25, 0, 0]}
              scale={[0.25, 0.09, 0.85]}
              castShadow
            >
              <sphereGeometry args={[1, 16, 16]} />

              <meshStandardMaterial
                color={i % 2 ? '#4c9857' : '#327a4b'}
              />
            </mesh>
          </group>
        ))}

        <Esfera
          position={[0, 0.05, 0]}
          scale={[0.2, 0.2, 0.2]}
          color="#397d4b"
        />
      </group>
    </group>
  );
}

/* TUMBONAS Y SOMBRILLAS */

function Tumbona({ position, color }) {
  return (
    <group position={position}>
      <Caja
        size={[0.85, 0.13, 1.8]}
        position={[0, 0.35, 0]}
        color={C.madera}
      />

      <Caja
        size={[0.75, 0.12, 1.1]}
        position={[0, 0.48, 0.35]}
        color={color}
        radio={0.06}
      />

      <Caja
        size={[0.75, 0.12, 0.85]}
        position={[0, 0.7, -0.55]}
        rotation={[0.65, 0, 0]}
        color={color}
        radio={0.06}
      />

      {[-0.32, 0.32].map((x) =>
        [-0.65, 0.65].map((z) => (
          <Caja
            key={`${x}-${z}`}
            size={[0.09, 0.35, 0.09]}
            position={[x, 0.18, z]}
            color={C.madera}
          />
        ))
      )}
    </group>
  );
}

function Sombrilla({ position }) {
  return (
    <group position={position}>
      <Cilindro
        position={[0, 1.25, 0]}
        radio={0.055}
        altura={2.5}
        color={C.oscuro}
      />

      <Cilindro
        position={[0, 0.1, 0]}
        radio={0.35}
        altura={0.2}
        color={C.blanco}
      />

      {Array.from({ length: 8 }, (_, i) => (
        <mesh
          key={i}
          position={[0, 2.5, 0]}
          castShadow
        >
          <coneGeometry
            args={[
              1.15,
              0.48,
              8,
              1,
              true,
              i * Math.PI / 4,
              Math.PI / 4
            ]}
          />

          <meshStandardMaterial
            color={i % 2 ? C.blanco : C.naranja}
            side={2}
          />
        </mesh>
      ))}
    </group>
  );
}

function Descanso({ area, seleccionar }) {
  return (
    <group position={[-3.3, 0.05, 3.8]}>
      <Zona nombre="Descanso" seleccionar={seleccionar}>
        <Caja
          size={[5.2, 0.04, 3.3]}
          position={[0, 0.03, 0]}
          color={area === 'Descanso' ? '#e9d5b2' : '#dcc8a6'}
        />

        <Tumbona position={[-1.65, 0, 0]} color={C.menta} />
        <Tumbona position={[0, 0, 0]} color={C.blanco} />
        <Tumbona position={[1.65, 0, 0]} color={C.menta} />

        <Sombrilla position={[-0.85, 0, -0.85]} />
        <Sombrilla position={[1.9, 0, -0.85]} />

        <Etiqueta
          texto="Terraza de descanso"
          position={[0, 3.2, -0.7]}
          activa={area === 'Descanso'}
        />
      </Zona>
    </group>
  );
}

/* DUCHA CON GOTAS ANIMADAS */

function Ducha({ position }) {
  const gotas = useRef([]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    gotas.current.forEach((gota, i) => {
      if (gota) {
        const avance = (t * 0.9 + i / 12) % 1;
        gota.position.y = 2.1 - avance * 1.95;
      }
    });
  });

  return (
    <group position={position}>
      <Caja
        size={[1.4, 0.12, 1.4]}
        position={[0, 0.06, 0]}
        color={C.menta}
      />

      <Cilindro
        position={[0, 1.15, -0.55]}
        radio={0.055}
        altura={2.3}
        color="#aebfc1"
      />

      <Cilindro
        position={[0, 2.25, -0.2]}
        radio={0.055}
        altura={0.7}
        rotation={[Math.PI / 2, 0, 0]}
        color="#aebfc1"
      />

      <Cilindro
        position={[0, 2.18, 0.1]}
        radio={0.2}
        altura={0.1}
        color="#aebfc1"
      />

      {Array.from({ length: 12 }, (_, i) => (
        <mesh
          key={i}
          ref={(elemento) => {
            gotas.current[i] = elemento;
          }}
          position={[
            Math.sin(i * 2.4) * 0.18,
            1.5,
            0.1 + Math.cos(i * 2.4) * 0.18
          ]}
        >
          <sphereGeometry args={[0.025, 8, 8]} />

          <meshStandardMaterial
            color="#8edfff"
            transparent
            opacity={0.8}
          />
        </mesh>
      ))}
    </group>
  );
}

/* ESTACIÓN DE SECADO */

function Secado({ area, seleccionar }) {
  return (
    <group position={[4, 0.05, 3.2]}>
      <Zona nombre="Secado" seleccionar={seleccionar}>
        <Caja
          size={[4.6, 0.04, 3.6]}
          position={[0, 0.03, 0]}
          color="#dcebe3"
        />

        <Caja
          size={[4.5, 2.8, 0.15]}
          position={[0, 1.4, -1.65]}
          color={C.blanco}
        />

        <Caja
          size={[4.5, 0.75, 0.06]}
          position={[0, 0.4, -1.54]}
          color={C.menta}
        />

        <Ducha position={[-1.4, 0, 0.3]} />

        {/* Mueble de toallas */}
        <Caja
          size={[1.5, 1.9, 0.65]}
          position={[1.3, 0.95, -1.2]}
          color={C.madera}
        />

        {[0.3, 0.85, 1.4].map((y) => (
          <group key={y}>
            <Caja
              size={[1.32, 0.09, 0.7]}
              position={[1.3, y, -0.8]}
              color={C.blanco}
            />

            {[-0.3, 0.3].map((x) => (
              <group key={x}>
                {[0, 1, 2].map((i) => (
                  <Caja
                    key={i}
                    size={[0.5, 0.1, 0.43]}
                    position={[
                      1.3 + x,
                      y + 0.1 + i * 0.1,
                      -0.78
                    ]}
                    color={i % 2 ? C.menta : C.blanco}
                    radio={0.035}
                  />
                ))}
              </group>
            ))}
          </group>
        ))}

        {/* Mesa de secado */}
        <Caja
          size={[1.7, 0.8, 0.85]}
          position={[1.15, 0.4, 0.55]}
          color={C.verde}
        />

        <Caja
          size={[1.85, 0.13, 1]}
          position={[1.15, 0.87, 0.55]}
          color={C.menta}
        />

        <Caja
          size={[0.55, 0.13, 0.4]}
          position={[0.75, 1.01, 0.55]}
          color={C.blanco}
          radio={0.05}
        />

        <Etiqueta
          texto="Ducha y secado"
          position={[0, 3.2, -1.1]}
          activa={area === 'Secado'}
        />
      </Zona>
    </group>
  );
}

/* CUIDADOR DE PISCINA */

function Cuidador() {
  const cabeza = useRef();
  const brazo = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    if (cabeza.current) {
      cabeza.current.rotation.y = Math.sin(t * 0.8) * 0.35;
    }

    if (brazo.current) {
      brazo.current.rotation.x =
        -0.4 + Math.sin(t * 1.5) * 0.15;
    }
  });

  return (
    <group position={[0.8, 0.05, 0.2]} rotation={[0, -0.8, 0]}>
      {[-0.14, 0.14].map((x) => (
        <group key={x}>
          <Caja
            size={[0.21, 0.4, 0.23]}
            position={[x, 0.62, 0]}
            color={C.verde}
            radio={0.06}
          />

          <Cilindro
            position={[x, 0.28, 0]}
            radio={0.08}
            altura={0.4}
            color="#d4a17e"
          />

          <Esfera
            position={[x, 0.08, 0.08]}
            scale={[0.12, 0.07, 0.18]}
            color={C.oscuro}
          />
        </group>
      ))}

      <Caja
        size={[0.52, 0.7, 0.31]}
        position={[0, 1.05, 0]}
        color={C.naranja}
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
          color="#d4a17e"
        />

        <Esfera
          position={[0, 0.17, 0]}
          scale={[0.21, 0.12, 0.2]}
          color={C.verde}
        />

        <Caja
          size={[0.3, 0.045, 0.25]}
          position={[0, 0.14, 0.18]}
          color={C.verde}
        />

        {[-1, 1].map((x) => (
          <Esfera
            key={x}
            position={[x * 0.075, 0.035, 0.16]}
            scale={[0.023, 0.025, 0.015]}
            color="#292929"
          />
        ))}
      </group>

      {[-1, 1].map((lado) => (
        <group
          key={lado}
          ref={lado === 1 ? brazo : undefined}
          position={[lado * 0.3, 1.3, 0]}
        >
          <Cilindro
            position={[0, -0.15, 0]}
            radio={0.085}
            altura={0.32}
            color={C.naranja}
          />

          <Cilindro
            position={[0, -0.4, 0]}
            radio={0.065}
            altura={0.28}
            color="#d4a17e"
          />
        </group>
      ))}

      <mesh
        position={[-0.4, 0.9, 0.1]}
        rotation={[0, Math.PI / 2, 0]}
      >
        <torusGeometry args={[0.27, 0.075, 12, 28]} />
        <meshStandardMaterial color="#f7c34c" />
      </mesh>
    </group>
  );
}

/* CERCAS DE SEGURIDAD */

function Cerca({ position, largo, rotation = 0 }) {
  const cantidad = Math.ceil(largo / 0.9);

  return (
    <group position={position} rotation={[0, rotation, 0]}>
      {Array.from({ length: cantidad + 1 }, (_, i) => (
        <Caja
          key={i}
          size={[0.12, 0.9, 0.12]}
          position={[
            -largo / 2 + i * largo / cantidad,
            0.45,
            0
          ]}
          color={C.blanco}
        />
      ))}

      {[0.3, 0.7].map((y) => (
        <Caja
          key={y}
          size={[largo, 0.1, 0.1]}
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
        color={C.crema}
      />

      {/* Baldosas exteriores */}
      {Array.from({ length: 14 }, (_, x) =>
        Array.from({ length: 12 }, (_, z) => (
          <mesh
            key={`${x}-${z}`}
            position={[
              -6.37 + x * 0.98,
              0.035,
              -5.39 + z * 0.98
            ]}
            receiveShadow
          >
            <boxGeometry args={[0.96, 0.025, 0.96]} />

            <meshStandardMaterial
              color={(x + z) % 2 ? '#e6d8c0' : '#f1e6d2'}
            />
          </mesh>
        ))
      )}

      <PiscinaPrincipal
        area={area}
        seleccionar={seleccionar}
      />

      <PiscinaPequena
        area={area}
        seleccionar={seleccionar}
      />

      <Descanso
        area={area}
        seleccionar={seleccionar}
      />

      <Secado
        area={area}
        seleccionar={seleccionar}
      />

      <Cuidador />

      {/* Vegetación tropical */}
      <Palmera position={[-6.4, 0.05, -5.1]} />
      <Palmera position={[6.4, 0.05, -5.1]} />
      <Palmera position={[-6.4, 0.05, 5.1]} escala={0.9} />
      <Palmera position={[6.4, 0.05, 5.1]} escala={0.9} />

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

      <Cerca position={[-4.15, 0.05, 5.8]} largo={5.3} />
      <Cerca position={[4.15, 0.05, 5.8]} largo={5.3} />

      {/* Letrero principal */}
      <Caja
        size={[3.5, 1.15, 0.18]}
        position={[0, 1.8, -5.55]}
        color={C.verde}
        radio={0.07}
      />

      <Text
        position={[0, 2, -5.43]}
        fontSize={0.34}
        color="#ffffff"
      >
        PetStay Aqua
      </Text>

      <Text
        position={[0, 1.58, -5.43]}
        fontSize={0.15}
        color="#f4bc7b"
      >
        DIVERSIÓN ACUÁTICA
      </Text>

      {/* Entrada */}
      <group position={[0, 0, 5.65]}>
        {[-1.35, 1.35].map((x) => (
          <Caja
            key={x}
            size={[0.15, 2.8, 0.18]}
            position={[x, 1.4, 0]}
            color={C.verde}
          />
        ))}

        <Caja
          size={[3, 0.55, 0.2]}
          position={[0, 2.65, 0]}
          color={C.verde}
        />

        <Text
          position={[0, 2.65, 0.12]}
          fontSize={0.23}
          color="#ffffff"
        >
          PetStay Aqua
        </Text>

        <Caja
          size={[2.5, 0.04, 1.1]}
          position={[0, 0.08, -0.65]}
          color={C.verde}
        />

        <group
          onClick={(e) => {
            e.stopPropagation();
            if (e.delta <= 5) salir();
          }}
        >
          <Etiqueta
            texto="Salir al resort"
            position={[0, 3.3, 0]}
            activa={false}
          />
        </group>
      </group>
    </group>
  );
}

const informacion = {
  'Piscina principal': {
    titulo: 'Piscina recreativa canina',
    descripcion:
      'Espacio acuático para actividades recreativas y ejercicio de perros bajo supervisión del personal.'
  },

  'Piscina pequeña': {
    titulo: 'Piscina para perros pequeños',
    descripcion:
      'Área independiente para actividades acuáticas adaptadas al tamaño y las capacidades de cada mascota.'
  },

  Descanso: {
    titulo: 'Terraza de descanso',
    descripcion:
      'Espacio de relajación con sombra y mobiliario para descansar después de las actividades acuáticas.'
  },

  Secado: {
    titulo: 'Estación de ducha y secado',
    descripcion:
      'Área destinada a la limpieza, secado y cuidado de las mascotas después de utilizar las piscinas.'
  }
};

export default function InteriorPiscina({ salir }) {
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
            PetStay Aqua
          </h2>

          <p style={{ margin: 0, color: '#c9e2d7' }}>
            Diversión acuática, descanso y bienestar.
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
          <color attach="background" args={['#d9e9e5']} />

          <ambientLight intensity={1.2} />

          <hemisphereLight
            args={['#eaf6ff', '#a6b69a', 0.85]}
          />

          <directionalLight
            position={[7, 14, 8]}
            intensity={2.3}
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
            intensity={0.65}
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
              Consultar actividades acuáticas →
            </Link>
          </>
        ) : (
          <>
            <h3 style={{ marginTop: 0 }}>
              Bienvenido a PetStay Aqua
            </h3>

            <p style={{ color: '#dcebe3' }}>
              Explora nuestras piscinas y espacios de
              recreación acuática diseñados para el
              bienestar de nuestros huéspedes.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
