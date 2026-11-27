import { RoundedBox, Text, Billboard } from '@react-three/drei';
import { useState } from 'react';

function Caja({ size, position, color }) {
  return (
    <RoundedBox
      args={size}
      position={position}
      radius={0.02}
      castShadow
      receiveShadow
    >
      <meshStandardMaterial color={color} />
    </RoundedBox>
  );
}

function EtiquetaHabitacion({
  habitacion,
  seleccionar,
  seleccionada
}) {
  const colorEstado = {
    Disponible: '#55a779',
    Ocupada: '#ef8525',
    Mantenimiento: '#87939b'
  }[habitacion.estado] || '#87939b';

  return (
    <Billboard
      position={[0, 2.95, -0.7]}
      follow
      onClick={event => {
        event.stopPropagation();
        seleccionar(habitacion);
      }}
    >

      <mesh position={[0, 0, 0]}>
        <planeGeometry args={[1.85, 1.05]} />
        <meshBasicMaterial
          color={seleccionada ? '#ef8525' : colorEstado}
          depthTest={false}
          depthWrite={false}
        />
      </mesh>

      <mesh position={[0, 0, 0.015]} renderOrder={11}>
        <planeGeometry args={[1.76, 0.96]} />
        <meshBasicMaterial
          color="#ffffff"
          depthTest={false}
          depthWrite={false}
        />
      </mesh>

      <Text
        position={[0, 0.28, 0.04]}
        fontSize={0.23}
        color="#17483d"
        anchorX="center"
        anchorY="middle"
        renderOrder={12}
        material-depthTest={false}
        material-depthWrite={false}
      >
        {habitacion.codigo}
      </Text>

      <Text
        position={[0, 0, 0.04]}
        fontSize={0.18}
        color="#17483d"
        anchorX="center"
        anchorY="middle"
        renderOrder={12}
        material-depthTest={false}
        material-depthWrite={false}
      >
        {habitacion.tipo}
      </Text>

      <Text
        position={[0, -0.28, 0.04]}
        fontSize={0.17}
        color={colorEstado}
        anchorX="center"
        anchorY="middle"
        renderOrder={12}
        material-depthTest={false}
        material-depthWrite={false}
      >
        {habitacion.estado}
      </Text>

    </Billboard>
  );
}

function Rascador({ position }) {
  return (
    <group position={position}>

      <Caja
        size={[0.65, 0.12, 0.65]}
        position={[0, 0.06, 0]}
        color="#a98458"
      />

      <mesh position={[0, 0.65, 0]}>
        <cylinderGeometry args={[0.085, 0.085, 1.3, 20]} />
        <meshStandardMaterial color="#bca17b" />
      </mesh>

      {[0.45, 0.85, 1.3].map((y, i) => (
        <Caja
          key={y}
          size={[0.55, 0.12, 0.5]}
          position={[i % 2 ? 0.2 : -0.15, y, 0]}
          color="#c7a77e"
        />
      ))}

      <mesh position={[0, 1.45, 0]}>
        <sphereGeometry args={[0.13, 16, 16]} />
        <meshStandardMaterial color="#ef8525" />
      </mesh>

    </group>
  );
}

function CamaFelina({ position }) {
  return (
    <group position={position}>

      <mesh
        position={[0, 0.12, 0]}
        scale={[0.52, 0.15, 0.42]}
      >
        <sphereGeometry args={[1, 24, 24]} />
        <meshStandardMaterial color="#a9c6b9" />
      </mesh>

      <mesh
        position={[0, 0.22, 0]}
        scale={[0.42, 0.08, 0.32]}
      >
        <sphereGeometry args={[1, 24, 24]} />
        <meshStandardMaterial color="#f4e7d3" />
      </mesh>

    </group>
  );
}

function Gatico({ position }) {
  return (
    <group position={position}>

      <mesh
        position={[0, 0.25, 0]}
        scale={[0.2, 0.23, 0.32]}
      >
        <sphereGeometry args={[1, 20, 20]} />
        <meshStandardMaterial color="#e4a25c" />
      </mesh>

      <mesh position={[0, 0.45, 0.25]}>
        <sphereGeometry args={[0.2, 20, 20]} />
        <meshStandardMaterial color="#e4a25c" />
      </mesh>

      {[-0.13, 0.13].map(x => (
        <mesh
          key={x}
          position={[x, 0.65, 0.25]}
        >
          <coneGeometry args={[0.09, 0.2, 4]} />
          <meshStandardMaterial color="#e4a25c" />
        </mesh>
      ))}

      {[-0.08, 0.08].map(x => (
        <mesh
          key={x}
          position={[x, 0.48, 0.43]}
        >
          <sphereGeometry args={[0.027, 12, 12]} />
          <meshStandardMaterial color="#252525" />
        </mesh>
      ))}

      <mesh position={[0, 0.4, 0.45]}>
        <sphereGeometry args={[0.03, 12, 12]} />
        <meshStandardMaterial color="#d58c93" />
      </mesh>

      <mesh
        position={[0, 0.42, -0.3]}
        rotation={[-0.5, 0, 0]}
      >
        <capsuleGeometry args={[0.045, 0.4, 4, 8]} />
        <meshStandardMaterial color="#e4a25c" />
      </mesh>

    </group>
  );
}

function HabitacionFelina({
  position,
  habitacion,
  seleccionar,
  seleccionada
}) {
  const [hover, setHover] = useState(false);

  const colorEstado = {
    Disponible: '#55a779',
    Ocupada: '#ef8525',
    Mantenimiento: '#87939b'
  }[habitacion.estado] || '#87939b';

  return (
    <group
      position={position}
      onClick={event => {
        event.stopPropagation();

        if (event.delta <= 5) {
          seleccionar(habitacion);
        }
      }}
      onPointerOver={event => {
        event.stopPropagation();
        setHover(true);
      }}
      onPointerOut={() => setHover(false)}
    >

      {/* Piso */}
      <Caja
        size={[2.65, 0.12, 3.4]}
        position={[0, 0.06, 0]}
        color={
          seleccionada
            ? '#b7e1c9'
            : hover
              ? '#d6e8d7'
              : '#e9d7bb'
        }
      />

      {/* Pared posterior */}
      <Caja
        size={[2.65, 2.3, 0.13]}
        position={[0, 1.15, -1.65]}
        color="#f5e9d7"
      />

      {/* Divisiones */}
      {[-1.28, 1.28].map(x => (
        <Caja
          key={x}
          size={[0.1, 0.85, 3.4]}
          position={[x, 0.42, 0]}
          color="#c5ad8c"
        />
      ))}

      {/* Ventana */}
      <Caja
        size={[1.2, 0.8, 0.08]}
        position={[0.4, 1.65, -1.56]}
        color="#9bd4e1"
      />

      {/* Plataformas de escalada */}
      {[0.55, 1, 1.45, 1.9].map((y, i) => (
        <Caja
          key={y}
          size={[0.75, 0.1, 0.48]}
          position={[
            i % 2 ? 0.8 : -0.5,
            y,
            -1.35
          ]}
          color="#a98458"
        />
      ))}

      {/* Rascador */}
      <Rascador
        position={[-0.75, 0.12, -0.2]}
      />

      {/* Cama */}
      <CamaFelina
        position={[0.6, 0.12, -0.55]}
      />

      {/* Túnel de juego */}
      <mesh
        position={[0.65, 0.45, 0.65]}
        rotation={[Math.PI / 2, 0, 0]}
      >
        <cylinderGeometry
          args={[0.3, 0.3, 0.8, 32, 1, true]}
        />

        <meshStandardMaterial
          color="#79ae9b"
          side={2}
        />
      </mesh>

      {/* Arenero */}
      <Caja
        size={[0.65, 0.18, 0.55]}
        position={[-0.75, 0.21, 1.05]}
        color="#a5b5b8"
      />

      <Caja
        size={[0.53, 0.035, 0.43]}
        position={[-0.75, 0.31, 1.05]}
        color="#d5c09d"
      />

      {/* Platos */}
      {[-0.15, 0.25].map((x, i) => (
        <mesh
          key={x}
          position={[x, 0.18, 1.1]}
        >
          <cylinderGeometry
            args={[0.15, 0.12, 0.12, 24]}
          />

          <meshStandardMaterial
            color={i ? '#79cbe1' : '#a6784c'}
          />
        </mesh>
      ))}

      {/* Indicador de estado */}
      <Caja
        size={[2.5, 0.08, 0.12]}
        position={[0, 0.17, 1.7]}
        color={colorEstado}
      />

      {/* Indicador de selección */}
      {(hover || seleccionada) && (
        <Caja
          size={[2.5, 0.07, 0.12]}
          position={[0, 0.26, 1.7]}
          color="#ef8525"
        />
      )}

      {/* Mascota hospedada */}
      {habitacion.estado === 'Ocupada' && (
        <Gatico
          position={[0.2, 0.12, 0.1]}
        />
      )}

      {/* Nueva etiqueta tridimensional */}
      <EtiquetaHabitacion
        habitacion={habitacion}
        seleccionar={seleccionar}
        seleccionada={seleccionada}
      />

    </group>
  );
}

export default function InteriorFelino({
  habitaciones,
  seleccionar
}) {
  const [idSeleccionado, setIdSeleccionado] =
    useState(null);

  const columnas = 3;

  const filas = Math.max(
    1,
    Math.ceil(habitaciones.length / columnas)
  );

  function seleccionarHabitacion(habitacion) {
    setIdSeleccionado(habitacion.id);
    seleccionar(habitacion);
  }

  return (
    <group>

      {/* Plataforma general */}
      <Caja
        size={[10, 0.35, filas * 4.8 + 1]}
        position={[0, -0.18, 0]}
        color="#d8c8ac"
      />

      {/* Habitaciones */}
      {habitaciones.map((habitacion, i) => (
        <HabitacionFelina
          key={habitacion.id}
          habitacion={habitacion}
          seleccionar={seleccionarHabitacion}
          seleccionada={
            idSeleccionado === habitacion.id
          }
          position={[
            (i % columnas - 1) * 3,
            0,
            (
              Math.floor(i / columnas) -
              (filas - 1) / 2
            ) * 4.8
          ]}
        />
      ))}

    </group>
  );
}