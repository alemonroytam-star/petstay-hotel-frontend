
import { useState, useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import {
  OrbitControls,
  RoundedBox,
  Text,
  Billboard
} from '@react-three/drei';
import { Link } from 'react-router-dom';

const C = {
  verde: '#24594d',
  menta: '#a8d5c4',
  naranja: '#ef8525',
  crema: '#f4ead8',
  blanco: '#fafaf7',
  madera: '#b88d60',
  metal: '#aebfc1',
  oscuro: '#344640',
  azul: '#91c7d8'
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
  superior = 0.1,
  inferior = 0.1,
  altura = 0.3,
  color = C.metal,
  rotation = [0, 0, 0]
}) {
  return (
    <mesh position={position} rotation={rotation} castShadow>
      <cylinderGeometry
        args={[superior, inferior, altura, 20]}
      />
      <meshStandardMaterial color={color} />
    </mesh>
  );
}

function Etiqueta({ texto, position, activa }) {
  return (
    <Billboard position={position} follow>
      <mesh renderOrder={10}>
        <planeGeometry args={[2.55, 0.43]} />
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

function Zona({ nombre, area, seleccionar, children }) {
  return (
    <group
      onClick={(e) => {
        e.stopPropagation();
        if (e.delta <= 5) seleccionar(nombre);
      }}
    >
      {children}

      {area === nombre && (
        <pointLight
          position={[0, 2.2, 0]}
          color="#ffd49b"
          intensity={3}
          distance={4}
        />
      )}
    </group>
  );
}

/* COMEDEROS */

function Plato({ position, agua = false, escala = 1 }) {
  return (
    <group position={position} scale={escala}>
      <Cilindro
        position={[0, 0.09, 0]}
        superior={0.32}
        inferior={0.23}
        altura={0.18}
        color={C.metal}
      />

      <Cilindro
        position={[0, 0.18, 0]}
        superior={0.27}
        inferior={0.27}
        altura={0.025}
        color={agua ? '#75c7e2' : '#8c623e'}
      />

      {!agua &&
        Array.from({ length: 15 }, (_, i) => (
          <Esfera
            key={i}
            position={[
              Math.sin(i * 2.4) * 0.19,
              0.2,
              Math.cos(i * 2.4) * 0.19
            ]}
            scale={[0.045, 0.035, 0.045]}
            color={i % 2 ? '#a77b4c' : '#795334'}
          />
        ))}
    </group>
  );
}

/* MASCOTAS COMIENDO */

function Mascota({
  position,
  color = '#bd874e',
  gato = false,
  escala = 1,
  giro = 0
}) {
  const cabeza = useRef();
  const cola = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    if (cabeza.current) {
      cabeza.current.rotation.x =
        0.48 + Math.sin(t * 3 + giro) * 0.09;
    }

    if (cola.current) {
      cola.current.rotation.y =
        Math.sin(t * 5 + giro) * 0.45;
    }
  });

  return (
    <group
      position={position}
      scale={escala}
      rotation={[0, giro, 0]}
    >
      <Esfera
        position={[0, 0.39, 0]}
        scale={[0.24, 0.24, 0.43]}
        color={color}
      />

      <group ref={cabeza} position={[0, 0.44, 0.38]}>
        <Esfera
          position={[0, 0, 0]}
          scale={[0.22, 0.22, 0.22]}
          color={color}
        />

        <Esfera
          position={[0, -0.08, 0.18]}
          scale={[0.14, 0.1, gato ? 0.08 : 0.15]}
          color="#f4e5d0"
        />

        <Esfera
          position={[0, -0.03, gato ? 0.24 : 0.3]}
          scale={[0.055, 0.04, 0.04]}
          color="#292929"
        />

        {[-1, 1].map((lado) => (
          <group key={lado}>
            <Esfera
              position={[lado * 0.09, 0.05, 0.18]}
              scale={[0.025, 0.03, 0.02]}
              color="#292929"
            />

            {gato ? (
              <mesh
                position={[lado * 0.15, 0.22, 0]}
                rotation={[0, 0, -lado * 0.2]}
              >
                <coneGeometry args={[0.1, 0.24, 4]} />
                <meshStandardMaterial color={color} />
              </mesh>
            ) : (
              <Esfera
                position={[lado * 0.21, -0.04, 0]}
                scale={[0.09, 0.19, 0.11]}
                color="#805b3b"
              />
            )}
          </group>
        ))}
      </group>

      {[-1, 1].map((lado) =>
        [-1, 1].map((frente) => (
          <Esfera
            key={`${lado}-${frente}`}
            position={[lado * 0.15, 0.17, frente * 0.25]}
            scale={[0.075, 0.17, 0.085]}
            color={color}
          />
        ))
      )}

      <group ref={cola} position={[0, 0.45, -0.35]}>
        <Cilindro
          position={[0, 0.16, -0.14]}
          superior={0.045}
          inferior={0.06}
          altura={gato ? 0.48 : 0.32}
          rotation={[-0.8, 0, 0]}
          color={color}
        />
      </group>

      <mesh
        position={[0, 0.42, 0.27]}
        rotation={[Math.PI / 2, 0, 0]}
      >
        <torusGeometry args={[0.16, 0.025, 10, 24]} />
        <meshStandardMaterial color={C.naranja} />
      </mesh>
    </group>
  );
}

/* EMPLEADO DE COCINA */

function Cocinero() {
  const brazo = useRef();
  const cabeza = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    if (brazo.current) {
      brazo.current.rotation.x =
        -0.9 + Math.sin(t * 2.8) * 0.18;
    }

    if (cabeza.current) {
      cabeza.current.rotation.x =
        0.1 + Math.sin(t) * 0.05;
    }
  });

  return (
    <group position={[-2.7, 0.05, -2.9]}>
      {[-0.14, 0.14].map((x) => (
        <group key={x}>
          <Caja
            size={[0.21, 0.72, 0.22]}
            position={[x, 0.45, 0]}
            color="#344640"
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
        size={[0.52, 0.7, 0.31]}
        position={[0, 1.05, 0]}
        color="#ffffff"
        radio={0.08}
      />

      <Caja
        size={[0.38, 0.58, 0.04]}
        position={[0, 1.02, 0.18]}
        color={C.verde}
      />

      <Caja
        size={[0.22, 0.15, 0.045]}
        position={[0, 0.92, 0.21]}
        color={C.naranja}
      />

      <group ref={cabeza} position={[0, 1.68, 0]}>
        <Esfera
          position={[0, 0, 0]}
          scale={[0.19, 0.24, 0.18]}
          color="#d4a17e"
        />

        {[-1, 1].map((lado) => (
          <Esfera
            key={lado}
            position={[lado * 0.075, 0.035, 0.16]}
            scale={[0.023, 0.025, 0.015]}
            color="#292929"
          />
        ))}

        <Esfera
          position={[0, -0.04, 0.18]}
          scale={[0.035, 0.04, 0.03]}
          color="#d4a17e"
        />

        {/* Gorro de cocina */}
        <Cilindro
          position={[0, 0.2, 0]}
          superior={0.2}
          inferior={0.19}
          altura={0.15}
          color="#ffffff"
        />

        {[-0.12, 0, 0.12].map((x) => (
          <Esfera
            key={x}
            position={[x, 0.31, 0]}
            scale={[0.13, 0.14, 0.19]}
            color="#ffffff"
          />
        ))}
      </group>

      <group position={[-0.3, 1.3, 0]}>
        <Cilindro
          position={[0, -0.18, 0]}
          superior={0.085}
          inferior={0.085}
          altura={0.38}
          color="#ffffff"
        />

        <Cilindro
          position={[0, -0.38, 0.12]}
          superior={0.065}
          inferior={0.065}
          altura={0.24}
          color="#d4a17e"
          rotation={[0.5, 0, 0]}
        />
      </group>

      <group ref={brazo} position={[0.3, 1.3, 0]}>
        <Cilindro
          position={[0, -0.18, 0]}
          superior={0.085}
          inferior={0.085}
          altura={0.38}
          color="#ffffff"
        />

        <Cilindro
          position={[0, -0.43, 0]}
          superior={0.065}
          inferior={0.065}
          altura={0.23}
          color="#d4a17e"
        />

        <Cilindro
          position={[0, -0.62, 0]}
          superior={0.025}
          inferior={0.025}
          altura={0.25}
          color={C.madera}
        />
      </group>
    </group>
  );
}

/* NEVERA */

function Nevera({ position }) {
  return (
    <group position={position}>
      <Caja
        size={[1.25, 2.45, 0.95]}
        position={[0, 1.25, 0]}
        color="#cbd4d5"
        radio={0.08}
      />

      <Caja
        size={[1.17, 0.75, 0.07]}
        position={[0, 1.99, 0.51]}
        color="#e4e9e9"
      />

      <Caja
        size={[1.17, 1.56, 0.07]}
        position={[0, 0.81, 0.51]}
        color="#e4e9e9"
      />

      {[0.8, 1.95].map((y) => (
        <Caja
          key={y}
          size={[0.07, 0.35, 0.08]}
          position={[-0.43, y, 0.58]}
          color={C.oscuro}
        />
      ))}

      <Text
        position={[0, 2.1, 0.56]}
        fontSize={0.12}
        color={C.verde}
      >
        PETSTAY
      </Text>
    </group>
  );
}

/* COCINA PROFESIONAL */

function Cocina({ area, seleccionar }) {
  return (
    <group position={[-2.7, 0, -1.75]}>
      <Zona
        nombre="Cocina"
        area={area}
        seleccionar={seleccionar}
      >
        <Caja
          size={[3.7, 0.95, 1.05]}
          position={[0, 0.5, 0]}
          color={C.verde}
        />

        <Caja
          size={[3.85, 0.13, 1.15]}
          position={[0, 1.04, 0]}
          color={C.metal}
        />

        {/* Puertas de almacenamiento */}
        {[-1.2, 0, 1.2].map((x) => (
          <group key={x}>
            <Caja
              size={[1.08, 0.72, 0.045]}
              position={[x, 0.5, 0.55]}
              color={C.menta}
            />

            <Caja
              size={[0.32, 0.05, 0.07]}
              position={[x, 0.75, 0.59]}
              color={C.metal}
            />
          </group>
        ))}

        {/* Tabla de preparación */}
        <Caja
          size={[0.85, 0.055, 0.65]}
          position={[0, 1.14, 0]}
          color={C.madera}
        />

        <Plato position={[-1.15, 1.12, 0]} />

        <Plato
          position={[0.65, 1.12, 0]}
          escala={0.8}
        />

        {/* Recipiente de preparación */}
        <Cilindro
          position={[1.3, 1.28, 0]}
          superior={0.32}
          inferior={0.25}
          altura={0.35}
          color={C.metal}
        />

        <Cilindro
          position={[1.3, 1.47, 0]}
          superior={0.27}
          inferior={0.27}
          altura={0.025}
          color="#b58b5e"
        />

        <Nevera position={[-1.9, 0, -1.75]} />

        {/* Lavaplatos */}
        <group position={[1.8, 0, -1.75]}>
          <Caja
            size={[1.5, 0.95, 0.8]}
            position={[0, 0.5, 0]}
            color={C.menta}
          />

          <Caja
            size={[1.6, 0.1, 0.9]}
            position={[0, 1.02, 0]}
            color={C.metal}
          />

          <Caja
            size={[0.9, 0.04, 0.6]}
            position={[0, 1.08, 0]}
            color="#819da6"
          />

          <Cilindro
            position={[0, 1.3, -0.3]}
            superior={0.045}
            inferior={0.045}
            altura={0.45}
          />

          <Cilindro
            position={[0, 1.5, -0.12]}
            superior={0.045}
            inferior={0.045}
            altura={0.35}
            rotation={[Math.PI / 2, 0, 0]}
          />
        </group>

        <Etiqueta
          texto="Preparación de alimentos"
          position={[0, 3.15, 0]}
          activa={area === 'Cocina'}
        />
      </Zona>
    </group>
  );
}

/* ALMACENAMIENTO */

function BolsaAlimento({ position, color, texto }) {
  return (
    <group position={position}>
      <Caja
        size={[0.55, 0.72, 0.32]}
        position={[0, 0.36, 0]}
        color={color}
        radio={0.1}
      />

      <Caja
        size={[0.43, 0.29, 0.02]}
        position={[0, 0.4, 0.17]}
        color="#ffffff"
      />

      <Text
        position={[0, 0.4, 0.19]}
        fontSize={0.075}
        color={C.verde}
      >
        {texto}
      </Text>
    </group>
  );
}

function Almacen({ area, seleccionar }) {
  return (
    <group position={[3.5, 0, -3.45]}>
      <Zona
        nombre="Almacén"
        area={area}
        seleccionar={seleccionar}
      >
        <Caja
          size={[2.9, 2.75, 0.12]}
          position={[0, 1.375, -0.38]}
          color={C.verde}
        />

        {[-1.4, 1.4].map((x) => (
          <Caja
            key={x}
            size={[0.12, 2.75, 0.85]}
            position={[x, 1.375, 0]}
            color={C.madera}
          />
        ))}

        {[0.15, 1.05, 1.95, 2.7].map((y) => (
          <Caja
            key={y}
            size={[2.9, 0.12, 0.85]}
            position={[0, y, 0]}
            color={C.madera}
          />
        ))}

        {[0.22, 1.12].map((y, fila) => (
          <group key={fila}>
            {[-0.95, -0.3, 0.35, 1].map((x, i) => (
              <BolsaAlimento
                key={i}
                position={[x, y, 0.05]}
                color={[
                  '#e7bd83',
                  '#a8d5c4',
                  '#ef8525',
                  '#91c7d8'
                ][(i + fila) % 4]}
                texto={fila === 0 ? 'CANINO' : 'FELINO'}
              />
            ))}
          </group>
        ))}

        {[-0.9, 0, 0.9].map((x, i) => (
          <group key={i} position={[x, 2.02, 0]}>
            <Caja
              size={[0.7, 0.48, 0.55]}
              position={[0, 0.24, 0]}
              color={C.crema}
            />

            <Caja
              size={[0.75, 0.07, 0.6]}
              position={[0, 0.51, 0]}
              color={C.menta}
            />
          </group>
        ))}

        <Etiqueta
          texto="Almacén de alimentos"
          position={[0, 3.2, 0]}
          activa={area === 'Almacén'}
        />
      </Zona>
    </group>
  );
}

/* COMEDORES */

function PuestoComida({ position, gato, color }) {
  return (
    <group position={position}>
      <Caja
        size={[1.5, 0.04, 1.8]}
        position={[0, 0.065, 0]}
        color={gato ? '#e8c89d' : '#b7d8c8'}
        radio={0.1}
      />

      <Plato
        position={[0, 0.09, 0.58]}
        escala={gato ? 0.7 : 0.85}
      />

      <Mascota
        position={[0, 0.09, -0.28]}
        color={color}
        gato={gato}
        escala={gato ? 0.68 : 0.85}
      />
    </group>
  );
}

function ComedorCanino({ area, seleccionar }) {
  return (
    <group position={[-2.7, 0, 2.05]}>
      <Zona
        nombre="Comedor canino"
        area={area}
        seleccionar={seleccionar}
      >
        <Caja
          size={[4.6, 0.035, 3.25]}
          position={[0, 0.035, 0]}
          color="#dcebe2"
        />

        {[-1.45, 0, 1.45].map((x, i) => (
          <PuestoComida
            key={i}
            position={[x, 0, 0]}
            gato={false}
            color={[
              '#bd874e',
              '#e4d4bc',
              '#6f6257'
            ][i]}
          />
        ))}

        {/* Separadores */}
        {[-0.73, 0.73].map((x) => (
          <Caja
            key={x}
            size={[0.07, 0.55, 1.7]}
            position={[x, 0.32, 0]}
            color={C.blanco}
          />
        ))}

        <Etiqueta
          texto="Comedor canino"
          position={[0, 2.35, 0]}
          activa={area === 'Comedor canino'}
        />
      </Zona>
    </group>
  );
}

function ComedorFelino({ area, seleccionar }) {
  return (
    <group position={[3.35, 0, 1.9]}>
      <Zona
        nombre="Comedor felino"
        area={area}
        seleccionar={seleccionar}
      >
        <Caja
          size={[3.55, 0.035, 3.15]}
          position={[0, 0.035, 0]}
          color="#f1e4d0"
        />

        {[-0.85, 0.85].map((x, i) => (
          <PuestoComida
            key={i}
            position={[x, 0, 0]}
            gato
            color={i === 0 ? '#9ca4aa' : '#df9c50'}
          />
        ))}

        <Caja
          size={[0.08, 0.65, 1.8]}
          position={[0, 0.35, 0]}
          color={C.madera}
        />

        {/* Plataforma elevada */}
        <Caja
          size={[2.8, 0.12, 0.7]}
          position={[0, 0.8, -1.1]}
          color={C.madera}
        />

        {[-1.15, 1.15].map((x) => (
          <Caja
            key={x}
            size={[0.13, 0.8, 0.13]}
            position={[x, 0.4, -1.1]}
            color={C.madera}
          />
        ))}

        <Etiqueta
          texto="Comedor felino"
          position={[0, 2.35, 0]}
          activa={area === 'Comedor felino'}
        />
      </Zona>
    </group>
  );
}

/* HIDRATACIÓN */

function Fuente({ area, seleccionar }) {
  const gotas = useRef([]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    gotas.current.forEach((gota, i) => {
      if (gota) {
        const avance = (t * 0.8 + i / 6) % 1;
        gota.position.y = 0.95 - avance * 0.65;
      }
    });
  });

  return (
    <group position={[2.8, 0, -0.85]}>
      <Zona
        nombre="Hidratación"
        area={area}
        seleccionar={seleccionar}
      >
        <Caja
          size={[2.25, 0.04, 1.5]}
          position={[0, 0.065, 0]}
          color="#c2dfe4"
          radio={0.1}
        />

        <Cilindro
          position={[0, 0.16, 0]}
          superior={0.65}
          inferior={0.52}
          altura={0.25}
          color={C.blanco}
        />

        <Cilindro
          position={[0, 0.3, 0]}
          superior={0.57}
          inferior={0.57}
          altura={0.035}
          color="#82cde0"
        />

        <Cilindro
          position={[0, 0.6, 0]}
          superior={0.12}
          inferior={0.2}
          altura={0.65}
          color={C.verde}
        />

        <Cilindro
          position={[0, 0.96, 0]}
          superior={0.28}
          inferior={0.12}
          altura={0.12}
          color={C.metal}
        />

        {Array.from({ length: 6 }, (_, i) => (
          <mesh
            key={i}
            ref={(elemento) => {
              gotas.current[i] = elemento;
            }}
            position={[
              Math.sin(i * Math.PI / 3) * 0.28,
              0.7,
              Math.cos(i * Math.PI / 3) * 0.28
            ]}
          >
            <sphereGeometry args={[0.035, 8, 8]} />
            <meshStandardMaterial
              color="#a9e9ff"
              transparent
              opacity={0.8}
            />
          </mesh>
        ))}

        <Plato
          position={[-0.85, 0.09, 0]}
          agua
          escala={0.65}
        />

        <Plato
          position={[0.85, 0.09, 0]}
          agua
          escala={0.65}
        />

        <Etiqueta
          texto="Estación de hidratación"
          position={[0, 2.2, 0]}
          activa={area === 'Hidratación'}
        />
      </Zona>
    </group>
  );
}

function Planta({ position }) {
  return (
    <group position={position}>
      <Cilindro
        position={[0, 0.2, 0]}
        superior={0.27}
        inferior={0.21}
        altura={0.4}
        color={C.madera}
      />

      {Array.from({ length: 6 }, (_, i) => (
        <Esfera
          key={i}
          position={[
            Math.sin(i * 2) * 0.2,
            0.7 + (i % 3) * 0.13,
            Math.cos(i * 2) * 0.2
          ]}
          scale={[0.17, 0.35, 0.15]}
          color={i % 2 ? '#438b59' : '#286346'}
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
        size={[12, 0.35, 10]}
        position={[0, -0.2, 0]}
        color={C.verde}
        radio={0.08}
      />

      <Caja
        size={[11.8, 0.08, 9.8]}
        position={[0, -0.015, 0]}
        color={C.crema}
      />

      {/* Baldosas */}
      {Array.from({ length: 12 }, (_, x) =>
        Array.from({ length: 10 }, (_, z) => (
          <mesh
            key={`${x}-${z}`}
            position={[
              -5.39 + x * 0.98,
              0.035,
              -4.41 + z * 0.98
            ]}
            receiveShadow
          >
            <boxGeometry args={[0.96, 0.025, 0.96]} />
            <meshStandardMaterial
              color={(x + z) % 2 ? '#e7ddcb' : '#f4eee3'}
            />
          </mesh>
        ))
      )}

      {/* Pared posterior */}
      <Caja
        size={[11.8, 3.5, 0.2]}
        position={[0, 1.75, -4.8]}
        color={C.blanco}
      />

      <Caja
        size={[11.8, 1.15, 0.06]}
        position={[0, 0.58, -4.66]}
        color={C.menta}
      />

      {/* Paredes laterales */}
      {[-5.8, 5.8].map((x) => (
        <group key={x}>
          <Caja
            size={[0.2, 1.1, 9.6]}
            position={[x, 0.55, 0]}
            color={C.blanco}
          />

          <Caja
            size={[0.24, 0.08, 9.6]}
            position={[x, 1.13, 0]}
            color={C.madera}
          />
        </group>
      ))}

      {/* Ventana */}
      <Caja
        size={[2.2, 1.55, 0.12]}
        position={[-3.8, 2.4, -4.62]}
        color={C.oscuro}
      />

      <Caja
        size={[2, 1.35, 0.06]}
        position={[-3.8, 2.4, -4.52]}
        color={C.azul}
      />

      <Caja
        size={[0.06, 1.35, 0.07]}
        position={[-3.8, 2.4, -4.47]}
        color="#ffffff"
      />

      <Caja
        size={[2, 0.06, 0.07]}
        position={[-3.8, 2.4, -4.47]}
        color="#ffffff"
      />

      {/* Identidad visual */}
      <Caja
        size={[3.5, 1.4, 0.12]}
        position={[0, 2.4, -4.62]}
        color={C.verde}
        radio={0.06}
      />

      <Text
        position={[0, 2.65, -4.52]}
        fontSize={0.35}
        color="#ffffff"
      >
        PetStay
      </Text>

      <Text
        position={[0, 2.18, -4.52]}
        fontSize={0.19}
        color="#f5bc7b"
      >
        NUTRICIÓN & BIENESTAR
      </Text>

      <Cocina area={area} seleccionar={seleccionar} />
      <Almacen area={area} seleccionar={seleccionar} />

      <ComedorCanino
        area={area}
        seleccionar={seleccionar}
      />

      <ComedorFelino
        area={area}
        seleccionar={seleccionar}
      />

      <Fuente area={area} seleccionar={seleccionar} />

      <Cocinero />

      <Planta position={[-5.15, 0.05, 4.1]} />
      <Planta position={[5.15, 0.05, 4.1]} />

      {/* Iluminación */}
      <Caja
        size={[9, 0.12, 0.15]}
        position={[0, 3.8, -1.8]}
        color={C.oscuro}
      />

      {[-3.5, 0, 3.5].map((x) => (
        <group key={x} position={[x, 3.7, -1.8]}>
          <Cilindro
            position={[0, -0.2, 0]}
            superior={0.025}
            inferior={0.025}
            altura={0.4}
            color={C.oscuro}
          />

          <Cilindro
            position={[0, -0.5, 0]}
            superior={0.15}
            inferior={0.35}
            altura={0.3}
            color={C.naranja}
          />

          <mesh position={[0, -0.65, 0]}>
            <sphereGeometry args={[0.12, 12, 12]} />
            <meshStandardMaterial
              color="#fff3c9"
              emissive="#ffe2a0"
              emissiveIntensity={1.5}
            />
          </mesh>
        </group>
      ))}

      {/* Entrada */}
      <Caja
        size={[2.45, 0.04, 1.15]}
        position={[0, 0.075, 4]}
        color={C.verde}
      />

      <Text
        position={[0, 0.105, 4]}
        rotation={[-Math.PI / 2, 0, 0]}
        fontSize={0.22}
        color="#ffffff"
      >
        PETSTAY FOOD
      </Text>

      <group position={[0, 0, 4.7]}>
        {[-1.35, 1.35].map((x) => (
          <Caja
            key={x}
            size={[0.12, 2.7, 0.18]}
            position={[x, 1.35, 0]}
            color={C.oscuro}
          />
        ))}

        <Caja
          size={[2.85, 0.15, 0.18]}
          position={[0, 2.7, 0]}
          color={C.oscuro}
        />

        <group
          onClick={(e) => {
            e.stopPropagation();
            if (e.delta <= 5) salir();
          }}
        >
          <Etiqueta
            texto="Salir al resort"
            position={[0, 3.1, 0]}
            activa={false}
          />
        </group>
      </group>
    </group>
  );
}

const informacion = {
  Cocina: {
    titulo: 'Preparación de alimentos',
    descripcion:
      'Espacio destinado a preparar y organizar las porciones de acuerdo con las necesidades alimenticias de cada mascota.'
  },
  'Almacén': {
    titulo: 'Almacén de alimentos',
    descripcion:
      'Área organizada para conservar alimentos, concentrados y productos nutricionales.'
  },
  'Comedor canino': {
    titulo: 'Comedor canino',
    descripcion:
      'Puestos individuales para que los perros puedan alimentarse de manera organizada y supervisada.'
  },
  'Comedor felino': {
    titulo: 'Comedor felino',
    descripcion:
      'Espacio independiente y tranquilo diseñado especialmente para la alimentación de los gatos.'
  },
  'Hidratación': {
    titulo: 'Estación de hidratación',
    descripcion:
      'Zona destinada al suministro de agua limpia para nuestros huéspedes.'
  }
};

export default function InteriorAlimentacion({ salir }) {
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
            Nutrición y alimentación
          </h2>

          <p style={{ margin: 0, color: '#c9e2d7' }}>
            Alimentación, cuidado y bienestar para cada huésped.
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
          height: 'clamp(360px, 55vw, 560px)',
          position: 'relative',
          isolation: 'isolate'
        }}
      >
        <Canvas
          shadows
          dpr={[1, 1.5]}
          camera={{
            position: [12, 12, 17],
            fov: 42
          }}
        >
          <color attach="background" args={['#dce8df']} />

          <ambientLight intensity={1.15} />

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
            shadow-camera-left={-9}
            shadow-camera-right={9}
            shadow-camera-top={9}
            shadow-camera-bottom={-9}
            shadow-normalBias={0.02}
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
            maxDistance={36}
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
                background: C.naranja,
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
              Bienvenido a PetStay Food
            </h3>

            <p style={{ color: '#dcebe3' }}>
              Explora nuestras instalaciones de nutrición,
              alimentación e hidratación.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
