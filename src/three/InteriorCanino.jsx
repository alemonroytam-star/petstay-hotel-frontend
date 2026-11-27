import { useState } from 'react';
import { RoundedBox, Text, Billboard } from '@react-three/drei';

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
      position={[0, 2.65, -0.7]}
      follow
      onClick={event => {
        event.stopPropagation();
        seleccionar(habitacion);
      }}
    >

      <mesh renderOrder={10}>
        <planeGeometry args={[1.85, 1.05]} />
        <meshBasicMaterial
          color={seleccionada ? '#ef8525' : colorEstado}
          depthTest={false}
          depthWrite={false}
        />
      </mesh>

      <mesh
        position={[0, 0, 0.015]}
        renderOrder={11}
      >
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

function Plato({ position, color }) {
  return (
    <group position={position}>

      <mesh position={[0, 0.06, 0]}>
        <cylinderGeometry
          args={[0.19, 0.14, 0.12, 32]}
        />
        <meshStandardMaterial color="#a8b6b8" />
      </mesh>

      <mesh position={[0, 0.125, 0]}>
        <cylinderGeometry
          args={[0.15, 0.15, 0.015, 32]}
        />
        <meshStandardMaterial color={color} />
      </mesh>

    </group>
  );
}

function Cama({ position, color }) {
  return (
    <group position={position}>

      <Caja
        size={[1.45, 0.2, 1.05]}
        position={[0, 0.1, 0]}
        color="#a47a50"
      />

      <Caja
        size={[1.3, 0.18, 0.9]}
        position={[0, 0.28, 0]}
        color={color}
      />

      <Caja
        size={[1.15, 0.15, 0.25]}
        position={[0, 0.42, -0.3]}
        color="#f5eee1"
      />

    </group>
  );
}

function Pelota({ position, color }) {
  return (
    <mesh position={position} castShadow>
      <sphereGeometry args={[0.13, 20, 20]} />
      <meshStandardMaterial color={color} />
    </mesh>
  );
}

function Perrito({ position, color }) {
  return (
    <group position={position} scale={0.8}>

      {/* Cuerpo */}
      <mesh
        position={[0, 0.35, 0]}
        scale={[0.25, 0.25, 0.45]}
      >
        <sphereGeometry args={[1, 20, 20]} />
        <meshStandardMaterial color={color} />
      </mesh>

      {/* Cabeza */}
      <mesh position={[0, 0.6, 0.4]}>
        <sphereGeometry args={[0.25, 20, 20]} />
        <meshStandardMaterial color={color} />
      </mesh>

      {/* Hocico */}
      <mesh
        position={[0, 0.52, 0.62]}
        scale={[0.16, 0.12, 0.15]}
      >
        <sphereGeometry args={[1, 20, 20]} />
        <meshStandardMaterial color="#e8c9a6" />
      </mesh>

      {/* Nariz */}
      <mesh position={[0, 0.56, 0.75]}>
        <sphereGeometry args={[0.06, 16, 16]} />
        <meshStandardMaterial color="#282828" />
      </mesh>

      {/* Orejas */}
      {[-0.23, 0.23].map(x => (
        <mesh
          key={x}
          position={[x, 0.55, 0.37]}
          scale={[0.11, 0.22, 0.12]}
        >
          <sphereGeometry args={[1, 16, 16]} />
          <meshStandardMaterial color={color} />
        </mesh>
      ))}

      {/* Ojos */}
      {[-0.1, 0.1].map(x => (
        <mesh
          key={x}
          position={[x, 0.67, 0.61]}
        >
          <sphereGeometry args={[0.035, 12, 12]} />
          <meshStandardMaterial color="#222222" />
        </mesh>
      ))}

      {/* Patas */}
      {[-0.16, 0.16].map(x =>
        [-0.25, 0.25].map(z => (
          <Caja
            key={`${x}-${z}`}
            size={[0.13, 0.3, 0.15]}
            position={[x, 0.15, z]}
            color={color}
          />
        ))
      )}

      {/* Cola */}
      <mesh
        position={[0, 0.48, -0.47]}
        rotation={[-0.7, 0, 0]}
      >
        <capsuleGeometry args={[0.06, 0.28, 4, 8]} />
        <meshStandardMaterial color={color} />
      </mesh>

    </group>
  );
}

function HabitacionCanina({
  position,
  habitacion,
  seleccionar,
  seleccionada
}) {
  const [hover, setHover] = useState(false);

  const estado = habitacion.estado;

  const colorEstado = {
    Disponible: '#55a779',
    Ocupada: '#ef8525',
    Mantenimiento: '#87939b'
  }[estado] || '#87939b';

  const colorCama = {
    VIP: '#dca95c',
    Premium: '#80b4a2',
    'Estándar': '#a8c9bc'
  }[habitacion.tipo] || '#80b4a2';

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

      {/* Piso individual */}
      <Caja
        size={[2.65, 0.12, 3.4]}
        position={[0, 0.06, 0]}
        color={
          seleccionada
            ? '#b7e1c9'
            : hover
              ? '#d6e8d7'
              : '#e8d4b5'
        }
      />

      {/* Pared posterior */}
      <Caja
        size={[2.65, 2, 0.13]}
        position={[0, 1, -1.65]}
        color="#f4eee2"
      />

      {/* Divisiones laterales */}
      {[-1.28, 1.28].map(x => (
        <Caja
          key={x}
          size={[0.1, 0.85, 3.4]}
          position={[x, 0.42, 0]}
          color="#a8c6b8"
        />
      ))}

      {/* Ventana */}
      <Caja
        size={[1.6, 0.9, 0.08]}
        position={[0, 1.25, -1.56]}
        color="#8fc9db"
      />

      <Caja
        size={[0.05, 0.9, 0.1]}
        position={[0, 1.25, -1.5]}
        color="#ffffff"
      />

      {/* Cama */}
      <Cama
        position={[0, 0.12, -0.8]}
        color={colorCama}
      />

      {/* Comida y agua */}
      <Plato
        position={[-0.85, 0.12, 0.6]}
        color="#93663e"
      />

      <Plato
        position={[-0.85, 0.12, 1.05]}
        color="#72cbe2"
      />

      {/* Juguetes */}
      <Pelota
        position={[0.75, 0.25, 0.6]}
        color="#ef8525"
      />

      <Pelota
        position={[0.45, 0.25, 1]}
        color="#78aa62"
      />

      {/* Alfombra */}
      <Caja
        size={[1.15, 0.035, 0.8]}
        position={[0, 0.14, 0.15]}
        color="#c2d8ca"
      />

      {/* Indicador de disponibilidad */}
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
      {estado === 'Ocupada' && (
        <Perrito
          position={[0.3, 0.12, 0.3]}
          color="#b98450"
        />
      )}

      {/* Etiqueta flotante tridimensional */}
      <EtiquetaHabitacion
        habitacion={habitacion}
        seleccionar={seleccionar}
        seleccionada={seleccionada}
      />

    </group>
  );
}

export default function InteriorCanino({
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
        color="#c4d8cb"
      />

      {/* Habitaciones interactivas */}
      {habitaciones.map((habitacion, i) => (
        <HabitacionCanina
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