import { Link } from 'react-router-dom';
import { Plus, Dog, Cat } from 'lucide-react';
import { obtenerMascotas } from './datos';

// Pantalla 1: lista de mascotas en tarjetas.
export default function ListaMascotas() {
  const mascotas = obtenerMascotas();
  return (
    <section className="mc-page">
      <header className="mc-cabecera">
        <div>
          <h1>Mis Mascotas</h1>
          <p>Visualiza y administra los perfiles de todos los huéspedes.</p>
        </div>
        {/* Lleva a la pantalla de registro */}
        <Link to="/mascotas/nueva" className="mc-btn mc-btn--primario">
          <Plus size={18} /> Agregar Mascota
        </Link>
      </header>

      <div className="mc-grid">
        {mascotas.map((m) => {
          // Icono según la especie (más adelante se puede cambiar por una foto)
          const Icono = m.especie === 'Gato' ? Cat : Dog;

          return (
            <article key={m.id} className="mc-tarjeta">
              <div className="mc-foto">
                {m.foto ? <img src={m.foto} alt={m.nombre} loading="lazy" /> : <Icono size={64} />}
              </div>

              <div className="mc-mascota-cuerpo">
                <div className="mc-mascota-titulo">
                  <h2>{m.nombre}</h2>
                  <span className={`mc-badge mc-badge--${m.color}`}>{m.estado}</span>
                </div>
                <p className="mc-dato mc-dato--linea">Raza: <strong>{m.raza}</strong></p>
                <p className="mc-dato mc-dato--linea">Edad: <strong>{m.edad}</strong></p>

                <div className="mc-mascota-acciones">
                  <Link to={`/mascotas/${m.id}`} className="mc-btn mc-btn--borde">
                    Ver perfil
                  </Link>
                  <Link to={`/mascotas/${m.id}/editar`} className="mc-btn mc-btn--suave">
                    Editar
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}


