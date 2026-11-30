import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check } from 'lucide-react';
import { servicios } from './datos';

// Pantalla 2: detalles de un servicio.
// (El prototipo solo tiene la lista; esta pantalla es sencilla y de ejemplo.)
export default function DetalleServicio() {
  const { id } = useParams(); // el id viene de la dirección: /servicios/s1
  const s = servicios.find((servicio) => servicio.id === id);

  // Si el id no existe, se muestra un mensaje y un enlace para volver.
  if (!s) {
    return (
      <section className="sv-page">
        <Link to="/servicios" className="sv-volver">
          <ArrowLeft size={16} /> Volver a Servicios
        </Link>
        <p>No encontramos este servicio.</p>
      </section>
    );
  }

  const Icono = s.icono;

  return (
    <section className="sv-page">
      <Link to="/servicios" className="sv-volver">
        <ArrowLeft size={16} /> Volver a Servicios
      </Link>

      <div className="sv-detalle">
        <div className="sv-detalle-encabezado">
          <div className="sv-icono sv-icono--grande">
            <Icono size={30} />
          </div>
          <div>
            <h1>{s.nombre}</h1>
            <strong className="sv-precio">{s.precio}</strong>
          </div>
        </div>

        <p className="sv-descripcion">{s.descripcion}</p>

        <h2>Qué incluye</h2>
        <ul className="sv-incluye">
          {s.incluye.map((item) => (
            <li key={item}>
              <Check size={18} /> {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
