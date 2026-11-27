import { useState, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { Link } from 'react-router-dom';

import InteriorCanino from './InteriorCanino';
import InteriorFelino from './InteriorFelino';

const habitacionesDemo = [
  {
    id: 1,
    codigo: 'CAN-001',
    nombre: 'Suite canina VIP',
    mascota: 'Perro',
    tipo: 'VIP',
    capacidad: 2,
    precio: 80000,
    estado: 'Disponible'
  },
  {
    id: 2,
    codigo: 'CAN-002',
    nombre: 'Habitación canina estándar',
    mascota: 'Perro',
    tipo: 'Estándar',
    capacidad: 1,
    precio: 40000,
    estado: 'Disponible'
  },
  {
    id: 3,
    codigo: 'FEL-001',
    nombre: 'Suite felina Premium',
    mascota: 'Gato',
    tipo: 'Premium',
    capacidad: 2,
    precio: 60000,
    estado: 'Ocupada'
  },
  {
    id: 4,
    codigo: 'FEL-002',
    nombre: 'Habitación felina estándar',
    mascota: 'Gato',
    tipo: 'Estándar',
    capacidad: 1,
    precio: 35000,
    estado: 'Mantenimiento'
  },
  {
    id: 5,
    codigo: 'CAN-003',
    nombre: 'Suite canina Premium',
    mascota: 'Perro',
    tipo: 'Premium',
    capacidad: 2,
    precio: 65000,
    estado: 'Disponible'
  },
  {
    id: 6,
    codigo: 'FEL-003',
    nombre: 'Suite felina VIP',
    mascota: 'Gato',
    tipo: 'VIP',
    capacidad: 2,
    precio: 75000,
    estado: 'Disponible'
  }
];

const coloresEstado = {
  Disponible: '#55a779',
  Ocupada: '#ef8525',
  Mantenimiento: '#87939b'
};

function obtenerHabitaciones() {
  try {
    const datos = JSON.parse(
      localStorage.getItem('petstay-habitaciones-v1')
    );

    return Array.isArray(datos)
      ? datos
      : habitacionesDemo;
  } catch {
    return habitacionesDemo;
  }
}

function precioCOP(precio) {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0
  }).format(precio);
}

export default function InteriorScene({
  area,
  salir
}) {
  const [habitacion, setHabitacion] = useState(null);
  const [registros] = useState(obtenerHabitaciones);
  const [revision, setRevision] = useState(0);

  const controles = useRef();

  const canino = area === 'Zona canina';

  const habitaciones = registros.filter(
    h => h.mascota === (canino ? 'Perro' : 'Gato')
  );

  const filas = Math.max(
    1,
    Math.ceil(habitaciones.length / 3)
  );

  const distancia = Math.max(10, filas * 4);

  const disponibles = habitaciones.filter(
    h => h.estado === 'Disponible'
  ).length;

  const ocupadas = habitaciones.filter(
    h => h.estado === 'Ocupada'
  ).length;

  const mantenimiento = habitaciones.filter(
    h => h.estado === 'Mantenimiento'
  ).length;

  const boton = {
    padding: '11px 18px',
    borderRadius: '10px',
    border: 'none',
    cursor: 'pointer',
    fontWeight: 'bold',
    fontSize: '13px'
  };

  function restablecerVista() {
    controles.current?.reset();
    setHabitacion(null);
    setRevision(anterior => anterior + 1);
  }

  return (
    <div
      style={{
        width: '100%',
        color: '#ffffff'
      }}
    >

      {/* Encabezado */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '15px',
          padding: '20px'
        }}
      >

        <div>
          <span
            style={{
              fontSize: '11px',
              letterSpacing: '2px',
              color: '#a7dfce'
            }}
          >
            EXPLORACIÓN INTERIOR
          </span>

          <h2
            style={{
              color: '#ffffff',
              margin: '8px 0'
            }}
          >
            {area}
          </h2>

          <p
            style={{
              color: '#d3e7df',
              fontSize: '13px',
              margin: 0
            }}
          >
            Explora las habitaciones de nuestras mascotas.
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
          ← Salir al hotel
        </button>

      </div>

      {/* Estadísticas */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '10px',
          padding: '10px'
        }}
      >

        {[
          ['Disponibles', disponibles, '#55a779'],
          ['Ocupadas', ocupadas, '#ef8525'],
          ['Mantenimiento', mantenimiento, '#87939b']
        ].map(([nombre, cantidad, color]) => (
          <div
            key={nombre}
            style={{
              background: '#ffffff12',
              border: `1px solid ${color}`,
              borderRadius: '12px',
              padding: '10px 18px',
              fontSize: '12px'
            }}
          >
            <strong>{cantidad}</strong> {nombre}
          </div>
        ))}

      </div>

      {/* Selector permanente de habitaciones */}
      {habitaciones.length > 0 && (
        <div
          style={{
            padding: '15px 20px',
            textAlign: 'center'
          }}
        >

          <p
            style={{
              color: '#a7dfce',
              fontSize: '12px',
              fontWeight: 'bold',
              letterSpacing: '1px'
            }}
          >
            SELECCIONA UNA HABITACIÓN
          </p>

          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              flexWrap: 'wrap',
              gap: '12px'
            }}
          >

            {habitaciones.map(h => {
              const activa = habitacion?.id === h.id;

              const color =
                coloresEstado[h.estado] || '#87939b';

              return (
                <button
                  key={h.id}
                  type="button"
                  aria-pressed={activa}
                  onClick={() => setHabitacion(h)}
                  style={{
                    minWidth: '115px',
                    padding: '12px 16px',
                    background: activa
                      ? '#a7dfce'
                      : '#ffffff12',
                    color: activa
                      ? '#17483d'
                      : '#ffffff',
                    border: `2px solid ${
                      activa ? '#ef8525' : color
                    }`,
                    borderRadius: '12px',
                    cursor: 'pointer',
                    textAlign: 'center'
                  }}
                >

                  <div style={{ fontSize: '20px' }}>
                    {canino ? '🐶' : '🐱'}
                  </div>

                  <strong
                    style={{
                      display: 'block',
                      margin: '5px 0'
                    }}
                  >
                    {h.codigo}
                  </strong>

                  <div style={{ fontSize: '12px' }}>
                    {h.tipo}
                  </div>

                  <div
                    style={{
                      fontSize: '11px',
                      marginTop: '5px',
                      fontWeight: 'bold'
                    }}
                  >
                    {h.estado}
                  </div>

                </button>
              );
            })}

          </div>
        </div>
      )}

      {/* Interior tridimensional */}
      {habitaciones.length > 0 ? (
        <div
          style={{
            width: '100%',
            height: '500px',
            position: 'relative',
            isolation: 'isolate'
          }}
        >

          <Canvas
            shadows
            dpr={[1, 1.5]}
            camera={{
              position: [
                distancia * 0.65,
                distancia * 0.85,
                distancia * 1.2
              ],
              fov: 42,
              near: 0.1,
              far: 150
            }}
          >

            <ambientLight intensity={1.4} />

            <hemisphereLight
              args={['#ffffff', '#a6b6a1', 0.8]}
            />

            <directionalLight
              position={[8, 15, 8]}
              intensity={2.1}
              castShadow
              shadow-mapSize-width={1024}
              shadow-mapSize-height={1024}
              shadow-camera-left={-15}
              shadow-camera-right={15}
              shadow-camera-top={15}
              shadow-camera-bottom={-15}
            />

            {canino ? (
              <InteriorCanino
                key={`canino-${revision}`}
                habitaciones={habitaciones}
                seleccionar={setHabitacion}
              />
            ) : (
              <InteriorFelino
                key={`felino-${revision}`}
                habitaciones={habitaciones}
                seleccionar={setHabitacion}
              />
            )}

            <OrbitControls
              ref={controles}
              target={[0, 0.8, 0]}
              enablePan
              enableZoom
              enableDamping
              minDistance={3}
              maxDistance={Math.max(40, distancia * 3)}
              maxPolarAngle={Math.PI / 2.1}
            />

          </Canvas>

        </div>
      ) : (
        <p
          style={{
            textAlign: 'center',
            padding: '50px 20px'
          }}
        >
          No hay habitaciones registradas en esta zona.
        </p>
      )}

      {/* Información de la habitación */}
      <div
        style={{
          background: '#ffffff12',
          padding: '22px',
          borderRadius: '16px',
          textAlign: 'center',
          position: 'relative'
        }}
      >

        {habitacion ? (
          <>

            <span
              style={{
                color: '#a7dfce',
                fontSize: '12px'
              }}
            >
              {habitacion.codigo}
            </span>

            <h2 style={{ color: '#ffffff' }}>
              {habitacion.nombre}
            </h2>

            <p style={{ color: '#d3e7df' }}>
              {habitacion.descripcion ||
                'Alojamiento PetStay Hotel & Resort'}
            </p>

            <p>
              Categoría: <strong>{habitacion.tipo}</strong>
            </p>

            <p>
              Estado: <strong>{habitacion.estado}</strong>
            </p>

            <p>
              Capacidad: {habitacion.capacidad} mascota(s)
            </p>

            <h3 style={{ color: '#a7dfce' }}>
              {precioCOP(habitacion.precio)} / noche
            </h3>

          </>
        ) : (
          <>

            <h3 style={{ color: '#ffffff' }}>
              Descubre nuestras habitaciones
            </h3>

            <p
              style={{
                color: '#d3e7df',
                fontSize: '13px'
              }}
            >
              Selecciona una habitación para consultar
              su información y disponibilidad.
            </p>

          </>
        )}

        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: '12px',
            marginTop: '18px'
          }}
        >

          <Link
            to="/habitaciones"
            style={{
              ...boton,
              background: '#ef8525',
              color: '#ffffff',
              textDecoration: 'none'
            }}
          >
            Gestionar habitaciones
          </Link>

          <button
            onClick={restablecerVista}
            style={{
              ...boton,
              background: '#a7dfce',
              color: '#17483d'
            }}
          >
            Restablecer vista
          </button>

          <button
            onClick={salir}
            style={{
              ...boton,
              background: '#ffffff',
              color: '#17483d'
            }}
          >
            Volver al resort
          </button>

        </div>

      </div>

    </div>
  );
}