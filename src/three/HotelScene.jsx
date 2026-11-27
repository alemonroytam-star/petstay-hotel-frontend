import { useState, lazy, Suspense } from 'react';
import HotelExterior from './HotelExterior';

const InteriorScene = lazy(() => import('./InteriorScene'));

const instalaciones = {
  'Recepción': lazy(() => import('./InteriorRecepcion')),
  'Spa y peluquería': lazy(() => import('./InteriorSpa')),
  'Enfermería': lazy(() => import('./InteriorEnfermeria')),
  'Alimentación': lazy(() => import('./InteriorAlimentacion')),
  'Zona recreativa': lazy(() => import('./InteriorRecreacion')),
  'Piscina': lazy(() => import('./InteriorPiscina'))
};

function CargandoInterior({ salir }) {
  return (
    <div style={{
      minHeight: 400,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 16,
      background: '#edf5ef',
      borderRadius: 20,
      color: '#24594d'
    }}>
      <span style={{ fontSize: 42 }}>🐾</span>
      <h2>Preparando tu experiencia</h2>
      <p>Cargando las instalaciones de PetStay...</p>
      <button
        onClick={salir}
        style={{
          background: '#24594d',
          color: 'white',
          padding: '10px 20px',
          border: 0,
          borderRadius: 10,
          cursor: 'pointer'
        }}
      >
        Volver al resort
      </button>
    </div>
  );
}

export default function HotelScene() {
  const [interior, setInterior] = useState(null);
  const salir = () => setInterior(null);

  const alojamiento =
    interior === 'Zona canina' ||
    interior === 'Zona felina';

  const Instalacion = instalaciones[interior];

  if (alojamiento || Instalacion) {
    return (
      <Suspense fallback={<CargandoInterior salir={salir} />}>
        {alojamiento ? (
          <InteriorScene
            key={interior}
            area={interior}
            salir={salir}
          />
        ) : (
          <Instalacion key={interior} salir={salir} />
        )}
      </Suspense>
    );
  }

  return (
    <div style={{ width: '100%' }}>
      <HotelExterior entrar={setInterior} />
    </div>
  );
}
