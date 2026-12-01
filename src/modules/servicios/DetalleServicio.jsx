import { useState } from 'react';
import { obtenerReservas, obtenerPagos, asignarServicio } from '../pagos/datos';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check } from 'lucide-react';
import { servicios } from './datos';

// Pantalla 2: detalles de un servicio.
// (El prototipo solo tiene la lista; esta pantalla es sencilla y de ejemplo.)
export default function DetalleServicio() {
  const [reserva, setReserva] = useState('');
  const [cantidad, setCantidad] = useState(1);
  const [mensaje, setMensaje] = useState('');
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
        <div style={{marginTop:24,padding:22,background:'#e7f3ec',borderRadius:16}}>
          <h2>Contratar servicio</h2>
          <p>Agrega este servicio a una reserva existente.</p>

          <form onSubmit={e => {
            e.preventDefault();
            try {
              asignarServicio(reserva, s, Number(cantidad));
              setMensaje('Servicio agregado correctamente. Consulta el nuevo total en Pagos.');
            } catch (error) {
              setMensaje(error.message);
            }
          }}>

            <label htmlFor="sv-reserva">Reserva</label>
            <select id="sv-reserva" required value={reserva}
              onChange={e => {setReserva(e.target.value);setMensaje('');}}
              style={{display:'block',width:'100%',padding:12,margin:'8px 0 18px',borderRadius:10,border:'1px solid #b7d5c4'}}>
              <option value="">Seleccionar reserva</option>
              {obtenerReservas().filter(r =>
                r.estado !== 'Cancelada' &&
                !obtenerPagos().some(p => p.reserva === (r.codigo ?? r.id) && p.estado === 'Pagado')
              ).map(r =>
                <option key={r.codigo ?? r.id} value={r.codigo ?? r.id}>
                  {r.codigo ?? r.id} - {r.mascota} - {r.propietario}
                </option>
              )}
            </select>

            <label htmlFor="sv-cantidad">Cantidad de dias, sesiones o servicios</label>
            <input id="sv-cantidad" type="number" min="1" max="100" required
              value={cantidad} onChange={e => setCantidad(e.target.value)}
              style={{display:'block',width:120,padding:12,margin:'8px 0 18px',borderRadius:10,border:'1px solid #b7d5c4'}}/>

            <button type="submit" style={{background:'#24594d',color:'white',padding:'12px 22px',border:0,borderRadius:12,cursor:'pointer'}}>
              Agregar a la reserva
            </button>
          </form>

          {mensaje && <p role="status">{mensaje}</p>}

          <Link to="/pagos" style={{display:'inline-block',marginTop:16,color:'#24594d',fontWeight:700}}>
            Consultar pagos
          </Link>
        </div>

      </div>
    </section>
  );
}

