import { useState } from 'react';
import HotelExterior from './HotelExterior';
import InteriorScene from './InteriorScene';

export default function HotelScene() {
  const [interior, setInterior] = useState(null);

  if (interior) {
    return (
      <InteriorScene
        key={interior}
        area={interior}
        salir={() => setInterior(null)}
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
        <button
          style={estiloBoton}
          onClick={() => setInterior('Zona canina')}
        >
          🐶 Entrar a zona canina
        </button>

        <button
          style={estiloBoton}
          onClick={() => setInterior('Zona felina')}
        >
          🐱 Entrar a zona felina
        </button>
      </div>

      <HotelExterior />
    </div>
  );
}