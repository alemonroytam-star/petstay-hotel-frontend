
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
  blanco: '#fafaf7',
  madera: '#b88d60',
  metal: '#aebfc1',
  oscuro: '#344640',
  azul: '#91c7d8',
  rojo: '#d45c5c'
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
  radio = 0.08,
  altura = 0.5,
  color = C.metal,
  rotation = [0, 0, 0]
}) {
  return (
    <mesh position={position} rotation={rotation} castShadow>
      <cylinderGeometry args={[radio, radio, altura, 16]} />
      <meshStandardMaterial color={color} />
    </mesh>
  );
}

function Cruz({ position, escala = 1 }) {
  return (
    <group position={position} scale={escala}>
      <Caja
        size={[0.22, 0.75, 0.07]}
        position={[0, 0, 0]}
        color={C.rojo}
      />
      <Caja
        size={[0.75, 0.22, 0.07]}
        position={[0, 0, 0]}
        color={C.rojo}
      />
    </group>
  );
}

function Etiqueta({ texto, position, activa }) {
  return (
    <Billboard position={position} follow>
      <mesh renderOrder={10}>
        <planeGeometry args={[2.5, 0.44]} />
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

/* MASCOTAS ANIMADAS */

function Mascota({
  position,
  color = '#bd874e',
  escala = 1,
  gato = false,
  acostado = false,
  giro = 0
}) {
  const cola = useRef();
  const cabeza = useRef();
  const cuerpo = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    if (cola.current) {
      cola.current.rotation.y = Math.sin(t * 4) * 0.35;
    }

    if (cabeza.current) {
      cabeza.current.rotation.y = Math.sin(t) * 0.12;
    }

    if (cuerpo.current) {
      cuerpo.current.scale.y = 1 + Math.sin(t * 2) * 0.025;
    }
  });

  const altura = acostado ? 0.2 : 0.38;

  return (
    <group
      position={position}
      scale={escala}
      rotation={[0, giro, 0]}
    >
      <group ref={cuerpo}>
        <Esfera
          position={[0, altura, 0]}
          scale={[0.24, 0.22, 0.42]}
          color={color}
        />

        <group
          ref={cabeza}
          position={[0, altura + 0.2, 0.36]}
        >
          <Esfera
            position={[0, 0, 0]}
            scale={[0.22, 0.22, 0.22]}
            color={color}
          />

          <Esfera
            position={[0, -0.07, 0.18]}
            scale={[0.14, 0.1, gato ? 0.08 : 0.15]}
            color="#f4e5d0"
          />

          <Esfera
            position={[0, -0.02, gato ? 0.25 : 0.3]}
            scale={[0.055, 0.04, 0.04]}
            color="#292929"
          />

          {[-1, 1].map((lado) => (
            <group key={lado}>
              <Esfera
                position={[lado * 0.09, 0.06, 0.18]}
                scale={[0.027, 0.035, 0.02]}
                color="#252525"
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
                  scale={[0.085, 0.19, 0.1]}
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
              position={[
                lado * 0.15,
                acostado ? 0.07 : 0.17,
                frente * 0.25
              ]}
              scale={[
                0.075,
                acostado ? 0.065 : 0.17,
                acostado ? 0.15 : 0.085
              ]}
              color={color}
            />
          ))
        )}

        <group
          ref={cola}
          position={[0, altura + 0.05, -0.35]}
        >
          <Cilindro
            position={[0, 0.15, -0.12]}
            radio={0.055}
            altura={gato ? 0.48 : 0.32}
            color={color}
            rotation={[-0.8, 0, 0]}
          />
        </group>
      </group>
    </group>
  );
}

/* VETERINARIO */

function Veterinario() {
  const brazo = useRef();
  const cabeza = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    if (brazo.current) {
      brazo.current.rotation.x =
        -0.85 + Math.sin(t * 2) * 0.15;
    }

    if (cabeza.current) {
      cabeza.current.rotation.x =
        0.12 + Math.sin(t) * 0.06;
    }
  });

  return (
    <group position={[-2.8, 0.05, -2.65]}>
      {[-0.14, 0.14].map((x) => (
        <group key={x}>
          <Caja
            size={[0.21, 0.72, 0.22]}
            position={[x, 0.45, 0]}
            color="#3d666b"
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
        color="#ffffff"
        radio={0.08}
      />

      <Caja
        size={[0.13, 0.55, 0.025]}
        position={[0, 1.08, 0.17]}
        color={C.menta}
      />

      <Cruz position={[0.16, 1.23, 0.18]} escala={0.18} />

      <group ref={cabeza} position={[0, 1.68, 0]}>
        <Esfera
          position={[0, 0, 0]}
          scale={[0.19, 0.24, 0.18]}
          color="#d4a17e"
        />

        <Esfera
          position={[0, 0.14, -0.03]}
          scale={[0.2, 0.13, 0.19]}
          color="#392a22"
        />

        {[-1, 1].map((lado) => (
          <Esfera
            key={lado}
            position={[lado * 0.075, 0.035, 0.16]}
            scale={[0.023, 0.025, 0.015]}
            color="#292929"
          />
        ))}

        <Caja
          size={[0.29, 0.13, 0.06]}
          position={[0, -0.075, 0.17]}
          color="#a8d5c4"
          radio={0.025}
        />
      </group>

      <group position={[-0.3, 1.3, 0]}>
        <Cilindro
          position={[0, -0.18, 0]}
          radio={0.085}
          altura={0.38}
          color="#ffffff"
        />

        <Cilindro
          position={[0, -0.42, 0.08]}
          radio={0.065}
          altura={0.23}
          color="#91c7d8"
        />
      </group>

      <group ref={brazo} position={[0.3, 1.3, 0]}>
        <Cilindro
          position={[0, -0.18, 0]}
          radio={0.085}
          altura={0.38}
          color="#ffffff"
        />

        <Cilindro
          position={[0, -0.43, 0]}
          radio={0.065}
          altura={0.23}
          color="#91c7d8"
        />
      </group>

      {/* Estetoscopio decorativo */}
      <mesh position={[0, 1.23, 0.18]}>
        <torusGeometry args={[0.13, 0.018, 10, 24, Math.PI]} />
        <meshStandardMaterial color={C.oscuro} />
      </mesh>
    </group>
  );
}

/* MONITOR VETERINARIO */

function Monitor({ position }) {
  const pulso = useRef();

  useFrame(({ clock }) => {
    if (pulso.current) {
      pulso.current.position.x =
        -0.27 + (clock.getElapsedTime() * 0.25) % 0.54;
    }
  });

  return (
    <group position={position}>
      <Caja
        size={[0.9, 0.65, 0.22]}
        position={[0, 0.45, 0]}
        color="#e3e9e6"
      />

      <Caja
        size={[0.76, 0.49, 0.025]}
        position={[0, 0.48, 0.125]}
        color="#152d28"
      />

      <Text
        position={[0, 0.6, 0.145]}
        fontSize={0.1}
        color="#8ee5aa"
      >
        MONITOR
      </Text>

      {Array.from({ length: 8 }, (_, i) => (
        <Caja
          key={i}
          size={[0.045, 0.05 + (i % 3) * 0.045, 0.02]}
          position={[-0.28 + i * 0.08, 0.43, 0.15]}
          color="#62d49b"
        />
      ))}

      <mesh ref={pulso} position={[0, 0.43, 0.17]}>
        <sphereGeometry args={[0.025, 8, 8]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>

      <Cilindro
        position={[0, 0.06, 0]}
        radio={0.12}
        altura={0.12}
      />
    </group>
  );
}

/* CONSULTORIO */

function Consultorio({ area, seleccionar }) {
  return (
    <group position={[-2.8, 0, -1.45]}>
      <Zona
        nombre="Consulta"
        area={area}
        seleccionar={seleccionar}
      >
        <Caja
          size={[2.8, 0.035, 2.6]}
          position={[0, 0.065, 0]}
          color="#c5ded4"
        />

        <Caja
          size={[1.5, 0.15, 0.85]}
          position={[0, 0.13, 0]}
          color={C.oscuro}
        />

        <Cilindro
          position={[0, 0.56, 0]}
          radio={0.18}
          altura={0.8}
        />

        <Caja
          size={[2.15, 0.16, 1.15]}
          position={[0, 1.03, 0]}
          color={C.metal}
          radio={0.08}
        />

        <Caja
          size={[1.95, 0.07, 0.98]}
          position={[0, 1.145, 0]}
          color="#dcebe5"
          radio={0.05}
        />

        <Mascota
          position={[0, 1.19, 0]}
          escala={0.9}
          giro={Math.PI / 2}
          acostado
        />

        <Monitor position={[1.45, 0.95, -0.45]} />

        <Caja
          size={[0.85, 0.9, 0.65]}
          position={[1.45, 0.5, -0.45]}
          color={C.blanco}
        />

        <Etiqueta
          texto="Consulta veterinaria"
          position={[0, 3.15, 0]}
          activa={area === 'Consulta'}
        />
      </Zona>
    </group>
  );
}

/* BÁSCULA */

function Bascula({ area, seleccionar }) {
  return (
    <group position={[-3.2, 0, 2.35]}>
      <Zona
        nombre="Control de peso"
        area={area}
        seleccionar={seleccionar}
      >
        <Caja
          size={[2.05, 0.18, 1.55]}
          position={[0, 0.15, 0]}
          color={C.metal}
          radio={0.1}
        />

        <Caja
          size={[1.8, 0.04, 1.3]}
          position={[0, 0.26, 0]}
          color={C.verde}
        />

        <Mascota
          position={[0, 0.29, 0]}
          color="#e5d1b5"
          escala={0.8}
          giro={Math.PI / 4}
        />

        <Cilindro
          position={[0.8, 0.65, -0.6]}
          radio={0.045}
          altura={1.1}
        />

        <Caja
          size={[0.65, 0.34, 0.15]}
          position={[0.8, 1.25, -0.6]}
          color={C.oscuro}
        />

        <Text
          position={[0.8, 1.25, -0.51]}
          fontSize={0.12}
          color="#a6efbc"
        >
          8.5 kg
        </Text>

        <Etiqueta
          texto="Control de peso"
          position={[0, 2.1, 0]}
          activa={area === 'Control de peso'}
        />
      </Zona>
    </group>
  );
}

/* MEDICAMENTOS */

function Frasco({ position, color }) {
  return (
    <group position={position}>
      <Cilindro
        position={[0, 0.15, 0]}
        radio={0.1}
        altura={0.3}
        color={color}
      />

      <Cilindro
        position={[0, 0.33, 0]}
        radio={0.09}
        altura={0.08}
        color="#ffffff"
      />

      <Caja
        size={[0.14, 0.13, 0.015]}
        position={[0, 0.16, 0.1]}
        color="#ffffff"
      />
    </group>
  );
}

function Farmacia({ area, seleccionar }) {
  return (
    <group position={[0.4, 0, -3.5]}>
      <Zona
        nombre="Medicamentos"
        area={area}
        seleccionar={seleccionar}
      >
        <Caja
          size={[2.6, 2.6, 0.12]}
          position={[0, 1.3, -0.35]}
          color={C.menta}
        />

        {[-1.25, 1.25].map((x) => (
          <Caja
            key={x}
            size={[0.12, 2.6, 0.8]}
            position={[x, 1.3, 0]}
            color={C.blanco}
          />
        ))}

        {[0.15, 0.95, 1.75, 2.55].map((y) => (
          <Caja
            key={y}
            size={[2.6, 0.12, 0.8]}
            position={[0, y, 0]}
            color={C.blanco}
          />
        ))}

        {[0.23, 1.03, 1.83].map((y, fila) => (
          <group key={fila}>
            {Array.from({ length: 6 }, (_, i) => (
              <Frasco
                key={i}
                position={[-1 + i * 0.4, y, 0.1]}
                color={[
                  '#ffffff',
                  '#e3b675',
                  '#91c7d8',
                  '#a8d5c4'
                ][(i + fila) % 4]}
              />
            ))}
          </group>
        ))}

        <Etiqueta
          texto="Medicamentos e insumos"
          position={[0, 3.05, 0]}
          activa={area === 'Medicamentos'}
        />
      </Zona>
    </group>
  );
}

/* RECUPERACIÓN */

function Cubiculo({ position, gato, color }) {
  return (
    <group position={position}>
      <Caja
        size={[1.9, 0.18, 1.65]}
        position={[0, 0.18, 0]}
        color={C.metal}
      />

      <Caja
        size={[1.9, 1.35, 0.12]}
        position={[0, 0.85, -0.78]}
        color="#e4eee8"
      />

      {[-0.9, 0.9].map((x) => (
        <Caja
          key={x}
          size={[0.1, 1.35, 1.65]}
          position={[x, 0.85, 0]}
          color="#e4eee8"
        />
      ))}

      <Caja
        size={[1.55, 0.15, 1.2]}
        position={[0, 0.35, 0]}
        color={C.menta}
        radio={0.1}
      />

      <Mascota
        position={[0, 0.44, 0]}
        color={color}
        escala={0.75}
        gato={gato}
        acostado
      />

      <Caja
        size={[1.9, 0.1, 0.1]}
        position={[0, 1.53, 0.78]}
        color={C.metal}
      />

      {[-0.85, 0.85].map((x) => (
        <Cilindro
          key={x}
          position={[x, 0.9, 0.78]}
          radio={0.035}
          altura={1.25}
        />
      ))}
    </group>
  );
}

function Recuperacion({ area, seleccionar }) {
  return (
    <group position={[3.65, 0, -1.4]}>
      <Zona
        nombre="Recuperación"
        area={area}
        seleccionar={seleccionar}
      >
        <Cubiculo
          position={[0, 0, -1]}
          color="#c58e52"
          gato={false}
        />

        <Cubiculo
          position={[0, 0, 1]}
          color="#9ba4aa"
          gato
        />

        <Etiqueta
          texto="Área de recuperación"
          position={[0, 2.65, 0]}
          activa={area === 'Recuperación'}
        />
      </Zona>
    </group>
  );
}

/* LAVAMANOS */

function Lavamanos() {
  return (
    <group position={[3.65, 0, 2.55]}>
      <Caja
        size={[1.7, 0.9, 0.75]}
        position={[0, 0.48, 0]}
        color={C.menta}
      />

      <Caja
        size={[1.85, 0.12, 0.85]}
        position={[0, 0.99, 0]}
        color="#ffffff"
      />

      <Caja
        size={[0.8, 0.045, 0.55]}
        position={[0, 1.06, 0]}
        color="#b9d3d9"
      />

      <Cilindro
        position={[0, 1.27, -0.28]}
        radio={0.045}
        altura={0.4}
      />

      <Cilindro
        position={[0, 1.45, -0.13]}
        radio={0.045}
        altura={0.3}
        rotation={[Math.PI / 2, 0, 0]}
      />

      <Frasco
        position={[0.65, 1.05, 0]}
        color={C.azul}
      />

      <Text
        position={[0, 0.55, 0.39]}
        fontSize={0.13}
        color={C.verde}
      >
        HIGIENE
      </Text>
    </group>
  );
}

function Planta({ position }) {
  return (
    <group position={position}>
      <Cilindro
        position={[0, 0.2, 0]}
        radio={0.25}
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
        size={[11, 0.35, 9]}
        position={[0, -0.2, 0]}
        color={C.verde}
        radio={0.08}
      />

      <Caja
        size={[10.8, 0.08, 8.8]}
        position={[0, -0.015, 0]}
        color="#e6ece8"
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
              color={(x + z) % 2 ? '#e2ebe5' : '#f5f6f2'}
            />
          </mesh>
        ))
      )}

      {/* Pared posterior */}
      <Caja
        size={[10.8, 3.5, 0.2]}
        position={[0, 1.75, -4.3]}
        color={C.blanco}
      />

      <Caja
        size={[10.8, 1.1, 0.06]}
        position={[0, 0.55, -4.16]}
        color={C.menta}
      />

      {/* Paredes laterales */}
      {[-5.3, 5.3].map((x) => (
        <group key={x}>
          <Caja
            size={[0.2, 1.1, 8.6]}
            position={[x, 0.55, 0]}
            color={C.blanco}
          />

          <Caja
            size={[0.24, 0.08, 8.6]}
            position={[x, 1.13, 0]}
            color={C.verde}
          />
        </group>
      ))}

      {/* Ventana */}
      <Caja
        size={[2.25, 1.65, 0.12]}
        position={[-3.65, 2.15, -4.12]}
        color={C.oscuro}
      />

      <Caja
        size={[2.05, 1.45, 0.06]}
        position={[-3.65, 2.15, -4.02]}
        color={C.azul}
      />

      <Caja
        size={[0.06, 1.45, 0.07]}
        position={[-3.65, 2.15, -3.97]}
        color="#ffffff"
      />

      <Caja
        size={[2.05, 0.06, 0.07]}
        position={[-3.65, 2.15, -3.97]}
        color="#ffffff"
      />

      {/* Identidad veterinaria */}
      <Caja
        size={[2.7, 1.65, 0.12]}
        position={[3.65, 2.3, -4.12]}
        color={C.verde}
      />

      <Cruz
        position={[3.65, 2.65, -4.02]}
        escala={0.8}
      />

      <Text
        position={[3.65, 2.05, -4.02]}
        fontSize={0.23}
        color="#ffffff"
      >
        PetStay
      </Text>

      <Text
        position={[3.65, 1.75, -4.02]}
        fontSize={0.14}
        color="#dcebe3"
      >
        CUIDADO VETERINARIO
      </Text>

      <Consultorio area={area} seleccionar={seleccionar} />
      <Bascula area={area} seleccionar={seleccionar} />
      <Farmacia area={area} seleccionar={seleccionar} />
      <Recuperacion area={area} seleccionar={seleccionar} />

      <Veterinario />
      <Lavamanos />

      <Planta position={[-4.7, 0.05, 3.6]} />
      <Planta position={[4.7, 0.05, 3.6]} />

      {/* Lámparas clínicas */}
      <Caja
        size={[8.2, 0.12, 0.15]}
        position={[0, 3.7, -1.5]}
        color={C.oscuro}
      />

      {[-3, 0, 3].map((x) => (
        <group key={x} position={[x, 3.4, -1.5]}>
          <Cilindro
            position={[0, 0.15, 0]}
            radio={0.035}
            altura={0.4}
          />

          <Caja
            size={[1.4, 0.13, 0.55]}
            position={[0, -0.1, 0]}
            color="#ffffff"
          />

          <mesh position={[0, -0.18, 0]}>
            <boxGeometry args={[1.25, 0.04, 0.42]} />
            <meshStandardMaterial
              color="#ffffff"
              emissive="#ffffff"
              emissiveIntensity={1.5}
            />
          </mesh>
        </group>
      ))}

      {/* Entrada */}
      <Caja
        size={[2.6, 0.04, 1.2]}
        position={[0, 0.075, 3.5]}
        color={C.verde}
      />

      <Text
        position={[0, 0.105, 3.5]}
        rotation={[-Math.PI / 2, 0, 0]}
        fontSize={0.22}
        color="#ffffff"
      >
        PETSTAY CARE
      </Text>

      <group position={[0, 0, 4.15]}>
        {[-1.5, 1.5].map((x) => (
          <Caja
            key={x}
            size={[0.12, 2.7, 0.18]}
            position={[x, 1.35, 0]}
            color={C.oscuro}
          />
        ))}

        <Caja
          size={[3.15, 0.15, 0.18]}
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
  Consulta: {
    titulo: 'Consulta veterinaria',
    descripcion:
      'Espacio destinado a la valoración y seguimiento del bienestar de las mascotas.',
    ruta: '/mascotas',
    boton: 'Consultar mascotas'
  },
  'Control de peso': {
    titulo: 'Control de peso',
    descripcion:
      'Área para el registro del peso y seguimiento de las condiciones físicas de los huéspedes.',
    ruta: '/mascotas',
    boton: 'Consultar mascotas'
  },
  Medicamentos: {
    titulo: 'Medicamentos e insumos',
    descripcion:
      'Espacio de almacenamiento de insumos veterinarios bajo supervisión profesional.',
    ruta: '/servicios',
    boton: 'Consultar servicios'
  },
  Recuperación: {
    titulo: 'Área de recuperación',
    descripcion:
      'Cubículos individuales para el descanso y observación de mascotas que requieren atención especial.',
    ruta: '/mascotas',
    boton: 'Consultar mascotas'
  }
};

export default function InteriorEnfermeria({ salir }) {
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
            Enfermería veterinaria
          </h2>

          <p style={{ margin: 0, color: '#c9e2d7' }}>
            Salud, tranquilidad y cuidado para nuestros huéspedes.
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
            position: [11, 11, 15],
            fov: 42
          }}
        >
          <color attach="background" args={['#dce8df']} />

          <ambientLight intensity={1.2} />

          <hemisphereLight
            args={['#ffffff', '#829d87', 0.8]}
          />

          <directionalLight
            position={[6, 12, 8]}
            intensity={2.2}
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
                background: C.naranja,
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
              Bienvenido a PetStay Care
            </h3>

            <p style={{ color: '#dcebe3' }}>
              Explora nuestras instalaciones de atención,
              observación y cuidado veterinario.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
