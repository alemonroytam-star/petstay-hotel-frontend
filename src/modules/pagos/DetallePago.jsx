import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Dog, Cat, Receipt } from 'lucide-react';
import { obtenerPagos, registrarPago, moneda, calcularTotales, METODOS } from './datos';

// Pantalla 2: detalle de un pago (información, desglose, formulario e historial).
export default function DetallePago() {
  const { id } = useParams(); // el id viene de la dirección: /pagos/PAG-003
  const navigate = useNavigate();
  const p = obtenerPagos().find((pago) => pago.id === id);

  // Si el id no existe, se muestra un mensaje y un enlace para volver.
  if (!p) {
    return (
      <section className="pg-page">
        <Link to="/pagos" className="pg-volver">
          <ArrowLeft size={16} /> Volver a Pagos
        </Link>
        <p>No encontramos este pago.</p>
      </section>
    );
  }

  const { subtotal, igv, total } = calcularTotales(p);
  const pendiente = p.estado === 'Pendiente';
  const claseEstado = pendiente ? 'amarillo' : 'verde';
  const Icono = p.especie === 'Gato' ? Cat : Dog;

  // Si ya está pagado, hay una transacción en el historial; si no, la lista queda vacía.
  const transacciones = pendiente ? [] : [{ fecha: p.fechaPago ?? p.fechaEmision, metodo: p.metodo, monto: total }];

  // No se guarda nada (no hay base de datos): solo se vuelve a la lista.
  const confirmar = (evento) => {
    evento.preventDefault();
    const formulario = evento.currentTarget;
    const metodo = formulario.querySelector('#pg-metodo').value;
    const referencia = formulario.querySelector('#pg-referencia').value;
    const notas = formulario.querySelector('#pg-notas').value;

    try {
      registrarPago(p.id, metodo, referencia, notas);
      navigate('/pagos');
    } catch {
      alert('No fue posible guardar el pago.');
    }
  };

  return (
    <section className="pg-page">
      <Link to="/pagos" className="pg-volver">
        <ArrowLeft size={16} /> Volver a Pagos
      </Link>

      <header className="pg-cabecera">
        <div className="pg-titulo">
          <h1>Pago {p.id}</h1>
          <span className={`pg-badge pg-badge--${claseEstado}`}>{p.estado}</span>
        </div>
        <div className="pg-acciones-cabecera">
          {/* window.print() abre el cuadro de impresión del navegador */}
          <button type="button" className="pg-btn pg-btn--borde" onClick={() => window.print()}>
            Imprimir Comprobante
          </button>
          {/* Solo si está pendiente: baja hasta el formulario de pago */}
          {pendiente && (
            <a href="#registrar-pago" className="pg-btn pg-btn--primario">
              Registrar Pago
            </a>
          )}
        </div>
      </header>

      <div className="pg-grid">
        {/* Columna izquierda: información del pago */}
        <section className="pg-tarjeta pg-bloque">
          <h2>Información del Pago</h2>
          <p className="pg-dato">ID Pago<strong>{p.id}</strong></p>
          <p className="pg-dato">
            Mascota
            <strong className="pg-mascota">
              <span className="pg-avatar" aria-hidden="true">
                <Icono size={16} />
              </span>
              {p.mascota} ({p.raza})
            </strong>
          </p>
          <p className="pg-dato">Propietario<strong>{p.propietario}</strong></p>
          <p className="pg-dato">Reserva asociada<strong>{p.reserva}</strong></p>
          <p className="pg-dato">Habitación<strong>{p.habitacion}</strong></p>
          <p className="pg-dato">Fecha de emisión<strong>{p.fechaEmision}</strong></p>
          <p className="pg-dato">Fecha de vencimiento<strong>{p.fechaVencimiento}</strong></p>
          <p className="pg-dato">
            Estado
            <span className={`pg-badge pg-badge--${claseEstado}`}>{p.estado}</span>
          </p>
        </section>

        {/* Columna derecha: desglose y formulario */}
        <div className="pg-columna">
          <section className="pg-tarjeta pg-bloque">
            <h2>Desglose del Pago</h2>
            <ul className="pg-desglose">
              {p.conceptos.map((c) => (
                <li key={c.nombre}>
                  <span>{c.nombre}</span>
                  <span>{moneda(c.monto)}</span>
                </li>
              ))}
              <li>
                <span>Subtotal</span>
                <span>{moneda(subtotal)}</span>
              </li>
              <li>
                <span>Impuestos no aplicados</span>
                <span>{moneda(igv)}</span>
              </li>
            </ul>
            <p className="pg-total">
              Total <strong>{moneda(total)}</strong>
            </p>
            <p className={pendiente ? 'pg-saldo pg-saldo--pendiente' : 'pg-saldo'}>
              Monto pendiente <strong>{moneda(pendiente ? total : 0)}</strong>
            </p>
          </section>

          {/* El formulario solo aparece si el pago está pendiente */}
          {pendiente && (
            <form id="registrar-pago" className="pg-tarjeta pg-bloque pg-formulario" onSubmit={confirmar}>
              <h2>Registrar Pago</h2>

              <div className="pg-campo">
                <label className="pg-label" htmlFor="pg-metodo">Método de pago</label>
                <select id="pg-metodo" className="pg-input" defaultValue="" required>
                  <option value="">Seleccionar método (Visa, Mastercard, Nequi...)</option>
                  {METODOS.map((metodo) => (
                    <option key={metodo}>{metodo}</option>
                  ))}
                </select>
              </div>

              <div className="pg-campo">
                <label className="pg-label" htmlFor="pg-referencia">Número de referencia</label>
                <input id="pg-referencia" className="pg-input" placeholder="Número de operación o referencia" />
              </div>

              <div className="pg-campo">
                <label className="pg-label" htmlFor="pg-monto">Monto a pagar</label>
                <input id="pg-monto" className="pg-input" value={moneda(total)} readOnly />
              </div>

              <div className="pg-campo">
                <label className="pg-label" htmlFor="pg-notas">Notas</label>
                <input id="pg-notas" className="pg-input" placeholder="Observaciones del pago..." />
              </div>

              <button type="submit" className="pg-btn pg-btn--primario pg-btn--ancho">
                Confirmar Pago
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Historial de transacciones: vacío si el pago está pendiente */}
      <section className="pg-tarjeta pg-bloque pg-historial">
        <h2>Historial de Transacciones</h2>
        {transacciones.length === 0 ? (
          <div className="pg-vacio">
            <span className="pg-vacio-icono">
              <Receipt size={22} />
            </span>
            <p>No se han registrado pagos para esta factura.</p>
          </div>
        ) : (
          <div className="pg-tabla-contenedor">
            <table className="pg-tabla">
              <thead>
                <tr>
                  <th>Fecha</th>
                  <th>Método de Pago</th>
                  <th>Monto</th>
                </tr>
              </thead>
              <tbody>
                {transacciones.map((t) => (
                  <tr key={t.fecha}>
                    <td>{t.fecha}</td>
                    <td>{t.metodo}</td>
                    <td className="pg-monto">{moneda(t.monto)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </section>
  );
}

