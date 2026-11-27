
import { useState } from 'react';
import HotelExterior from './HotelExterior';
import InteriorScene from './InteriorScene';
import InteriorRecepcion from './InteriorRecepcion';
import InteriorSpa from './InteriorSpa';
import InteriorEnfermeria from './InteriorEnfermeria';
import InteriorAlimentacion from './InteriorAlimentacion';
import InteriorRecreacion from './InteriorRecreacion';
import InteriorPiscina from './InteriorPiscina';

export default function HotelScene() {
  const [interior, setInterior] = useState(null);

  const salir = () => setInterior(null);

  if (interior === 'Recepción') {
    return <InteriorRecepcion salir={salir} />;
  }

  if (interior === 'Spa y peluquería') {
    return <InteriorSpa salir={salir} />;
  }

  if (interior === 'Enfermería') {
    return <InteriorEnfermeria salir={salir} />;
  }

  if (interior === 'Alimentación') {
    return <InteriorAlimentacion salir={salir} />;
  }

  if (interior === 'Zona recreativa') {
    return <InteriorRecreacion salir={salir} />;
  }

  if (interior === 'Piscina') {
    return <InteriorPiscina salir={salir} />;
  }

  if (
    interior === 'Zona canina' ||
    interior === 'Zona felina'
  ) {
    return (
      <InteriorScene
        key={interior}
        area={interior}
        salir={salir}
      />
    );
  }

  const estiloBoton = {
    padding: '12px 20px',
    background: '#ef8525',
    color: '#ffffff',
    border: 'none',
    borderRadius: '12px',
    fontWeight: 'bold',
    cursor: 'pointer'
  };

  const instalaciones = [
    {
      nombre: 'Recepción',
      texto: '🏨 Entrar a recepción'
    },
    {
      nombre: 'Zona canina',
      texto: '🐶 Entrar a zona canina'
    },
    {
      nombre: 'Zona felina',
      texto: '🐱 Entrar a zona felina'
    },
    {
      nombre: 'Spa y peluquería',
      texto: '🛁 Entrar al spa'
    },
    {
      nombre: 'Enfermería',
      texto: '🩺 Entrar a enfermería'
    },
    {
      nombre: 'Alimentación',
      texto: '🍽️ Entrar a alimentación'
    },
    {
      nombre: 'Zona recreativa',
      texto: '🌳 Entrar al parque'
    },
    {
      nombre: 'Piscina',
      texto: '🏊 Entrar a la piscina'
    }
  ];

  return (
    <div style={{ width: '100%' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          flexWrap: 'wrap',
          gap: '12px',
          padding: '15px'
        }}
      >
        {instalaciones.map((instalacion) => (
          <button
            key={instalacion.nombre}
            style={estiloBoton}
            onClick={() =>
              setInterior(instalacion.nombre)
            }
          >
            {instalacion.texto}
          </button>
        ))}
      </div>

      <HotelExterior />
    </div>
  );
}
