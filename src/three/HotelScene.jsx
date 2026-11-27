import { useState } from 'react';
import HotelExterior from './HotelExterior';
import InteriorScene from './InteriorScene';
import InteriorRecepcion from './InteriorRecepcion';
import InteriorSpa from './InteriorSpa';
import InteriorEnfermeria from './InteriorEnfermeria';
import InteriorAlimentacion from './InteriorAlimentacion';
import InteriorRecreacion from './InteriorRecreacion';
import InteriorPiscina from './InteriorPiscina';

const instalaciones = {
  'Recepción': InteriorRecepcion,
  'Spa y peluquería': InteriorSpa,
  'Enfermería': InteriorEnfermeria,
  'Alimentación': InteriorAlimentacion,
  'Zona recreativa': InteriorRecreacion,
  'Piscina': InteriorPiscina
};

export default function HotelScene() {
  const [interior, setInterior] = useState(null);

  const salir = () => setInterior(null);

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

  const Instalacion = instalaciones[interior];

  if (Instalacion) {
    return <Instalacion salir={salir} />;
  }

  return (
    <div style={{ width: '100%' }}>
      <HotelExterior entrar={setInterior} />
    </div>
  );
}
