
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
  rotation = [0, 0, 0],
  longitud,
  radio,
  color
}) {
  return (
    <mesh position={position} rotation={rotation} castShadow>
      <capsuleGeometry args={[radio, longitud, 6, 12]} />
      <meshStandardMaterial color={color} />
    </mesh>
  );
}

function Cabeza({ piel, cabello }) {
  return (
    <group>
      <Esfera
        position={[0, 0, 0]}
        scale={[0.19, 0.24, 0.18]}
        color={piel}
      />

      <Esfera
        position={[0, 0.13, -0.035]}
        scale={[0.2, 0.15, 0.19]}
        color={cabello}
      />

      {[-1, 1].map((lado) => (
        <group key={lado}>
          <Esfera
            position={[lado * 0.185, -0.015, 0]}
            scale={[0.035, 0.06, 0.04]}
            color={piel}
          />

          <Esfera
            position={[lado * 0.075, 0.025, 0.163]}
            scale={[0.022, 0.025, 0.012]}
            color="#292c2b"
          />
        </group>
      ))}

      <Esfera
        position={[0, -0.035, 0.175]}
        scale={[0.032, 0.045, 0.035]}
        color={piel}
      />

      <Esfera
        position={[0, -0.105, 0.157]}
        scale={[0.05, 0.012, 0.012]}
        color="#a76d5e"
      />
    </group>
  );
}

function Recepcionista() {
  const cabeza = useRef();
  const brazo = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    if (cabeza.current) {
      cabeza.current.rotation.y = Math.sin(t * 0.65) * 0.18;
    }

    if (brazo.current) {
      brazo.current.rotation.x =
        -0.65 + Math.sin(t * 2.8) * 0.09;
    }
  });

  return (
    <group position={[-0.8, 0.05, -3.15]}>
      {[-0.13, 0.13].map((x) => (
        <group key={x}>
          <Extremidad
            position={[x, 0.43, 0]}
            longitud={0.55}
            radio={0.105}
            color="#293b36"
          />

          <Esfera
            position={[x, 0.09, 0.075]}
            scale={[0.12, 0.09, 0.2]}
            color="#26302d"
          />
        </group>
      ))}

      <RoundedBox
        args={[0.48, 0.65, 0.29]}
        position={[0, 1.03, 0]}
        radius={0.08}
        castShadow
      >
        <meshStandardMaterial color="#397362" />
      </RoundedBox>

      <Extremidad
        position={[0, 1.39, 0]}
        longitud={0.08}
        radio={0.085}
        color="#d4a17e"
      />

      <group ref={cabeza} position={[0, 1.65, 0]}>
        <Cabeza piel="#d4a17e" cabello="#392a22" />
      </group>

      <group position={[-0.29, 1.25, 0]}>
        <Extremidad
          position={[0, -0.14, 0]}
          longitud={0.18}
          radio={0.085}
          color="#397362"
        />

        <Extremidad
          position={[0, -0.28, 0.13]}
          rotation={[Math.PI / 2, 0, 0]}
          longitud={0.2}
          radio={0.065}
          color="#d4a17e"
        />
      </group>

      <group ref={brazo} position={[0.29, 1.25, 0]}>
        <Extremidad
          position={[0, -0.15, 0]}
          longitud={0.2}
          radio={0.085}
          color="#397362"
        />

        <Extremidad
          position={[0, -0.32, 0.06]}
          longitud={0.17}
          radio={0.065}
          color="#d4a17e"
        />
      </group>

      <RoundedBox
        args={[0.13, 0.09, 0.025]}
        position={[0.13, 1.2, 0.16]}
        radius={0.008}
      >
        <meshStandardMaterial color="#ef8525" />
      </RoundedBox>
    </group>
  );
}

function Propietario() {
  const cabeza = useRef();

  useFrame(({ clock }) => {
    if (cabeza.current) {
      cabeza.current.rotation.y =
        Math.sin(clock.getElapsedTime() * 0.6) * 0.16;
    }
  });

  return (
    <group
      position={[-4, 0.65, 1.25]}
      rotation={[0, Math.PI / 2, 0]}
    >
      <RoundedBox
        args={[0.46, 0.55, 0.28]}
        position={[0, 0.32, 0]}
        radius={0.08}
        castShadow
      >
        <meshStandardMaterial color="#d6a05f" />
      </RoundedBox>

      <group ref={cabeza} position={[0, 0.83, 0]}>
        <Cabeza piel="#b98260" cabello="#302822" />
      </group>

      {[-0.13, 0.13].map((x) => (
        <group key={x}>
          <Extremidad
            position={[x, 0, 0.22]}
            rotation={[Math.PI / 2, 0, 0]}
            longitud={0.3}
            radio={0.105}
            color="#45657d"
          />

          <Extremidad
            position={[x, -0.25, 0.43]}
            longitud={0.32}
            radio={0.085}
            color="#45657d"
          />

          <Esfera
            position={[x, -0.43, 0.5]}
            scale={[0.11, 0.08, 0.19]}
            color="#f5f2eb"
          />
        </group>
      ))}

      {[-0.28, 0.28].map((x) => (
        <group key={x}>
          <Extremidad
            position={[x, 0.26, 0]}
            longitud={0.23}
            radio={0.075}
            color="#d6a05f"
          />

          <Extremidad
            position={[x, 0.08, 0.17]}
            rotation={[Math.PI / 2, 0, 0]}
            longitud={0.19}
            radio={0.055}
            color="#b98260"
          />
        </group>
      ))}
    </group>
  );
}

function Perrito() {
  const perro = useRef();
  const cola = useRef();
  const patas = useRef([]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    if (perro.current) {
      perro.current.position.x =
        -1.8 + Math.sin(t * 0.65) * 0.45;

      perro.current.position.z =
        2.65 + Math.cos(t * 0.65) * 0.35;

      perro.current.rotation.y = Math.atan2(
        0.45 * Math.cos(t * 0.65),
        -0.35 * Math.sin(t * 0.65)
      );

      perro.current.position.y =
        0.06 + Math.abs(Math.sin(t * 5)) * 0.025;
    }

    if (cola.current) {
      cola.current.rotation.y = Math.sin(t * 8) * 0.65;
    }

    patas.current.forEach((pata, i) => {
      if (pata) {
        pata.rotation.x =
          Math.sin(t * 5 + i * Math.PI / 2) * 0.24;
      }
    });
  });

  return (
    <group ref={perro} position={[-1.8, 0.06, 2.65]}>
      <Esfera
        position={[0, 0.39, 0]}
        scale={[0.22, 0.23, 0.4]}
        color="#bd874e"
      />

      <group position={[0, 0.63, 0.32]}>
        <Esfera
          position={[0, 0, 0]}
          scale={[0.23, 0.23, 0.22]}
          color="#bd874e"
        />

        <Esfera
          position={[0, -0.06, 0.19]}
          scale={[0.15, 0.11, 0.15]}
          color="#f2e2cc"
        />

        <Esfera
          position={[0, -0.015, 0.32]}
          scale={[0.07, 0.045, 0.045]}
          color="#292929"
        />

        {[-1, 1].map((lado) => (
          <group key={lado}>
            <Esfera
              position={[lado * 0.21, -0.03, -0.02]}
              scale={[0.09, 0.19, 0.11]}
              color="#80542f"
            />

            <Esfera
              position={[lado * 0.1, 0.065, 0.18]}
              scale={[0.032, 0.035, 0.02]}
              color="#242424"
            />
          </group>
        ))}
      </group>

      {[
        [-0.14, 0.31, 0.23],
        [0.14, 0.31, 0.23],
        [-0.14, 0.31, -0.24],
        [0.14, 0.31, -0.24]
      ].map((position, i) => (
        <group
          key={i}
          position={position}
          ref={(elemento) => {
            patas.current[i] = elemento;
          }}
        >
          <Extremidad
            position={[0, -0.14, 0]}
            longitud={0.15}
            radio={0.065}
            color="#bd874e"
          />

          <Esfera
            position={[0, -0.25, 0.035]}
            scale={[0.075, 0.055, 0.1]}
            color="#f2e2cc"
          />
        </group>
      ))}

      <group ref={cola} position={[0, 0.44, -0.32]}>
        <Extremidad
          position={[0, 0.14, -0.13]}
          rotation={[-0.8, 0, 0]}
          longitud={0.25}
          radio={0.055}
          color="#80542f"
        />
      </group>

      <mesh
        position={[0, 0.49, 0.27]}
        rotation={[Math.PI / 2, 0, 0]}
      >
        <torusGeometry args={[0.16, 0.025, 12, 24]} />
        <meshStandardMaterial color="#ef8525" />
      </mesh>
    </group>
  );
}

export default function PersonajesRecepcion() {
  return (
    <group>
      <Recepcionista />
      <Propietario />
      <Perrito />
    </group>
  );
}
