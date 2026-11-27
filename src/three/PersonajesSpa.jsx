
import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';

function Esfera({ position, scale, color }) {
  return (
    <mesh position={position} scale={scale} castShadow>
      <sphereGeometry args={[1, 16, 16]} />
      <meshStandardMaterial color={color} />
    </mesh>
  );
}

function Extremidad({
  position,
  longitud,
  radio,
  color,
  rotation = [0, 0, 0]
}) {
  return (
    <mesh position={position} rotation={rotation} castShadow>
      <capsuleGeometry args={[radio, longitud, 6, 12]} />
      <meshStandardMaterial color={color} />
    </mesh>
  );
}

function Perrito({
  position,
  color = '#bd874e',
  escala = 1,
  rotation = 0
}) {
  const cola = useRef();
  const cabeza = useRef();
  const cuerpo = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    if (cola.current) {
      cola.current.rotation.y = Math.sin(t * 7) * 0.65;
    }

    if (cabeza.current) {
      cabeza.current.rotation.y = Math.sin(t * 1.2) * 0.15;
    }

    if (cuerpo.current) {
      cuerpo.current.scale.y = 1 + Math.sin(t * 2) * 0.015;
    }
  });

  return (
    <group
      position={position}
      scale={escala}
      rotation={[0, rotation, 0]}
    >
      <group ref={cuerpo}>
        <Esfera
          position={[0, 0.39, 0]}
          scale={[0.24, 0.25, 0.43]}
          color={color}
        />

        <Esfera
          position={[0, 0.39, 0.25]}
          scale={[0.18, 0.2, 0.17]}
          color="#f4e5d0"
        />

        <group ref={cabeza} position={[0, 0.65, 0.35]}>
          <Esfera
            position={[0, 0, 0]}
            scale={[0.24, 0.24, 0.23]}
            color={color}
          />

          <Esfera
            position={[0, -0.07, 0.2]}
            scale={[0.16, 0.12, 0.16]}
            color="#f4e5d0"
          />

          <Esfera
            position={[0, -0.025, 0.33]}
            scale={[0.075, 0.045, 0.045]}
            color="#292929"
          />

          {[-1, 1].map((lado) => (
            <group key={lado}>
              <Esfera
                position={[lado * 0.22, -0.04, -0.02]}
                scale={[0.095, 0.2, 0.12]}
                color="#795332"
              />

              <Esfera
                position={[lado * 0.1, 0.065, 0.19]}
                scale={[0.03, 0.035, 0.02]}
                color="#222222"
              />
            </group>
          ))}
        </group>

        {[
          [-0.15, 0.19, 0.25],
          [0.15, 0.19, 0.25],
          [-0.15, 0.19, -0.25],
          [0.15, 0.19, -0.25]
        ].map((posicion, i) => (
          <group key={i} position={posicion}>
            <Extremidad
              position={[0, 0, 0]}
              longitud={0.22}
              radio={0.07}
              color={color}
            />

            <Esfera
              position={[0, -0.14, 0.035]}
              scale={[0.08, 0.055, 0.11]}
              color="#f4e5d0"
            />
          </group>
        ))}

        <group ref={cola} position={[0, 0.45, -0.35]}>
          <Extremidad
            position={[0, 0.14, -0.13]}
            rotation={[-0.8, 0, 0]}
            longitud={0.26}
            radio={0.06}
            color={color}
          />
        </group>

        <mesh
          position={[0, 0.5, 0.29]}
          rotation={[Math.PI / 2, 0, 0]}
        >
          <torusGeometry args={[0.17, 0.025, 10, 24]} />
          <meshStandardMaterial color="#ef8525" />
        </mesh>
      </group>
    </group>
  );
}

function Peluquero() {
  const brazo = useRef();
  const cabeza = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    if (brazo.current) {
      brazo.current.rotation.x =
        -0.9 + Math.sin(t * 2.4) * 0.2;
    }

    if (cabeza.current) {
      cabeza.current.rotation.x =
        0.12 + Math.sin(t * 0.8) * 0.05;
    }
  });

  return (
    <group
      position={[0, 0.05, -1.45]}
      rotation={[0, 0, 0]}
    >
      {[-0.14, 0.14].map((x) => (
        <group key={x}>
          <Extremidad
            position={[x, 0.43, 0]}
            longitud={0.55}
            radio={0.105}
            color="#344640"
          />

          <Esfera
            position={[x, 0.09, 0.08]}
            scale={[0.12, 0.09, 0.2]}
            color="#26302d"
          />
        </group>
      ))}

      <RoundedBox
        args={[0.49, 0.65, 0.3]}
        position={[0, 1.03, 0]}
        radius={0.08}
        castShadow
      >
        <meshStandardMaterial color="#79ad98" />
      </RoundedBox>

      {/* Delantal */}
      <RoundedBox
        args={[0.36, 0.57, 0.04]}
        position={[0, 1.03, 0.17]}
        radius={0.025}
      >
        <meshStandardMaterial color="#24594d" />
      </RoundedBox>

      <RoundedBox
        args={[0.22, 0.16, 0.045]}
        position={[0, 0.94, 0.2]}
        radius={0.015}
      >
        <meshStandardMaterial color="#ef8525" />
      </RoundedBox>

      <group ref={cabeza} position={[0, 1.65, 0]}>
        <Esfera
          position={[0, 0, 0]}
          scale={[0.19, 0.24, 0.18]}
          color="#d4a17e"
        />

        <Esfera
          position={[0, 0.13, -0.035]}
          scale={[0.2, 0.15, 0.19]}
          color="#392a22"
        />

        {[-1, 1].map((lado) => (
          <Esfera
            key={lado}
            position={[lado * 0.075, 0.025, 0.163]}
            scale={[0.022, 0.025, 0.012]}
            color="#292929"
          />
        ))}

        <Esfera
          position={[0, -0.04, 0.18]}
          scale={[0.035, 0.04, 0.03]}
          color="#d4a17e"
        />
      </group>

      <group position={[-0.29, 1.25, 0]}>
        <Extremidad
          position={[0, -0.15, 0]}
          longitud={0.23}
          radio={0.08}
          color="#79ad98"
        />

        <Extremidad
          position={[0, -0.32, 0.1]}
          rotation={[0.5, 0, 0]}
          longitud={0.2}
          radio={0.065}
          color="#d4a17e"
        />
      </group>

      <group ref={brazo} position={[0.29, 1.25, 0]}>
        <Extremidad
          position={[0, -0.15, 0]}
          longitud={0.2}
          radio={0.08}
          color="#79ad98"
        />

        <Extremidad
          position={[0, -0.35, 0]}
          longitud={0.2}
          radio={0.06}
          color="#d4a17e"
        />

        {/* Cepillo */}
        <RoundedBox
          args={[0.15, 0.22, 0.07]}
          position={[0, -0.52, 0]}
          radius={0.02}
        >
          <meshStandardMaterial color="#ef8525" />
        </RoundedBox>
      </group>
    </group>
  );
}

function Burbujas() {
  const burbujas = useRef([]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    burbujas.current.forEach((burbuja, i) => {
      if (!burbuja) return;

      const avance = (t * 0.35 + i * 0.13) % 1;

      burbuja.position.y = 1.3 + avance * 1.2;
      burbuja.position.x =
        -3.35 + Math.sin(i * 2.4 + t) * 0.45;

      burbuja.position.z =
        -1.9 + Math.cos(i * 1.7 + t) * 0.4;

      burbuja.scale.setScalar(
        Math.sin(avance * Math.PI) * 0.8 + 0.2
      );
    });
  });

  return (
    <group>
      {Array.from({ length: 14 }, (_, i) => (
        <mesh
          key={i}
          ref={(elemento) => {
            burbujas.current[i] = elemento;
          }}
        >
          <sphereGeometry args={[0.1, 12, 12]} />

          <meshStandardMaterial
            color="#e3faff"
            transparent
            opacity={0.55}
            roughness={0.1}
            metalness={0.15}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  );
}

export default function PersonajesSpa() {
  return (
    <group>
      <Perrito
        position={[-3.35, 0.96, -1.9]}
        color="#d6ad78"
        escala={0.85}
      />

      <Perrito
        position={[0, 1.08, -0.45]}
        color="#b88450"
        escala={0.85}
        rotation={Math.PI / 2}
      />

      <Perrito
        position={[3.4, 0.08, 1.2]}
        color="#e2d3bf"
        escala={0.75}
        rotation={-Math.PI / 3}
      />

      <Peluquero />
      <Burbujas />
    </group>
  );
}
