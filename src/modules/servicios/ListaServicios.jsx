import { Link } from 'react-router-dom';
import { servicios } from './datos';

// Pantalla 1: tarjetas con los servicios del hotel.
export default function ListaServicios() {
  return (
    <section className="sv-page">
      <header className="sv-cabecera">
        <h1>Servicios</h1>
        <p>Explora y gestiona los servicios adicionales para las mascotas hospedadas.</p>
      </header>

      <div className="sv-grid">
        {/* Una tarjeta por cada servicio del arreglo */}
        {servicios.map((s) => {
          const Icono = s.icono; // el icono viene guardado en los datos

          return (
            <article key={s.id} className="sv-tarjeta">
              <div className="sv-icono">
                <Icono size={22} />
              </div>
              <h2>{s.nombre}</h2>
              <p className="sv-descripcion">{s.descripcion}</p>

              <div className="sv-pie">
                <strong className="sv-precio">{s.precio}</strong>
                {/* Lleva a la pantalla de detalles de este servicio */}
                <Link to={`/servicios/${s.id}`} className="sv-btn">
                  Ver detalles
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
