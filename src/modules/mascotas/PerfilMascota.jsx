import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Plus, Dog, Cat, TriangleAlert, Activity } from 'lucide-react';
import { obtenerMascotas } from './datos';

// Pantalla 2: perfil completo de una mascota.
export default function PerfilMascota() {
  const mascotas = obtenerMascotas();
  const { id } = useParams(); // el id viene de la dirección: /mascotas/m1
  const m = mascotas.find((mascota) => mascota.id === id);

  // Si el id no existe, se muestra un mensaje y un enlace para volver.
  if (!m) {
    return (
      <section className="mc-page">
        <Link to="/mascotas" className="mc-volver">
          <ArrowLeft size={16} /> Volver a Mascotas
        </Link>
        <p>No encontramos esta mascota.</p>
      </section>
    );
  }

  const Icono = m.especie === 'Gato' ? Cat : Dog;
  const p = m.propietario;

  // Observaciones: solo se muestran las que tienen texto.
  const observaciones = [
    { texto: m.alergias, alerta: true },
    { texto: m.cuidados },
    { texto: m.medicacion && `Medicación: ${m.medicacion}` },
    { texto: m.notas }
  ].filter((o) => o.texto);

  return (
    <section className="mc-page">
      <Link to="/mascotas" className="mc-volver">
        <ArrowLeft size={16} /> Volver a Mascotas
      </Link>

      {/* Encabezado */}
      <div className="mc-tarjeta mc-encabezado">
        <div className="mc-avatar">
          {m.foto ? <img src={m.foto} alt={m.nombre} /> : <Icono size={48} />}
        </div>
        <div className="mc-encabezado-info">
          <div className="mc-encabezado-fila">
            <div>
              <h1>{m.nombre}</h1>
              <p className="mc-raza">{m.raza}</p>
            </div>
            <span className={`mc-badge mc-badge--${m.color}`}>{m.estado}</span>
          </div>
          <div className="mc-estadisticas">
            <p>Edad<strong>{m.edad}</strong></p>
            <p>Peso<strong>{m.peso}</strong></p>
            <p>Sexo<strong>{m.sexo}</strong></p>
          </div>
        </div>
      </div>

      {/* Propietario y observaciones */}
      <div className="mc-fila">
        <section className="mc-tarjeta mc-bloque">
          <h2>Información del Propietario</h2>
          <p className="mc-dato">Nombre<strong>{p.nombre}</strong></p>
          <p className="mc-dato">Teléfono<strong>{p.telefono}</strong></p>
          <p className="mc-dato">Email<strong>{p.email}</strong></p>
          <p className="mc-dato">Dirección<strong>{p.direccion}</strong></p>
          <p className="mc-dato">
            Contacto de Emergencia<strong className="mc-rojo">{p.emergencia}</strong>
          </p>
        </section>

        <section className="mc-tarjeta mc-bloque">
          <h2>Observaciones Importantes</h2>
          <ul className="mc-lista">
            {observaciones.map((o) => (
              <li key={o.texto} className={o.alerta ? 'mc-obs mc-obs--alerta' : 'mc-obs'}>
                {o.alerta ? <TriangleAlert size={18} /> : <Activity size={18} />}
                <span>{o.texto}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Historial y servicios */}
      <div className="mc-fila mc-fila--ancha">
        <section className="mc-tarjeta mc-bloque">
          <h2>Historial de Hospedajes</h2>
          <div className="mc-tabla-contenedor">
            <table className="mc-tabla">
              <thead>
                <tr>
                  <th>Reserva</th>
                  <th>Habitación</th>
                  <th>Check-in</th>
                  <th>Check-out</th>
                  <th>Duración</th>
                  <th>Estado</th>
                </tr>
              </thead>
              <tbody>
                {m.historial.map((h) => (
                  <tr key={h.reserva}>
                    <td>{h.reserva}</td>
                    <td>{h.habitacion}</td>
                    <td>{h.checkIn}</td>
                    <td>{h.checkOut}</td>
                    <td>{h.duracion}</td>
                    <td>
                      <span className={`mc-badge mc-badge--${h.color}`}>{h.estado}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mc-tarjeta mc-bloque">
          <h2>Servicios Utilizados</h2>
          <ul className="mc-lista">
            {m.servicios.map((s) => (
              <li key={s.nombre} className="mc-servicio">
                <span>{s.nombre}</span>
                <strong>{s.detalle}</strong>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Las reservas las maneja otro módulo, por eso llevan a /reservas */}
      <div className="mc-acciones">
        <Link to="/reservas" className="mc-btn mc-btn--borde">
          Editar Reserva
        </Link>
        <Link to="/reservas" className="mc-btn mc-btn--primario">
          <Plus size={18} /> Nueva Reserva
        </Link>
      </div>
    </section>
  );
}


