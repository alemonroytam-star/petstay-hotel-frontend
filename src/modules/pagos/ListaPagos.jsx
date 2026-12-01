import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { obtenerPagos, moneda, calcularTotales } from './datos';

// Pestañas para filtrar la tabla. "estado" vacío significa "mostrar todos".
const FILTROS = [
  { etiqueta: 'Todos', estado: '' },
  { etiqueta: 'Pagados', estado: 'Pagado' },
  { etiqueta: 'Pendientes', estado: 'Pendiente' }
];

// Pantalla 1: historial de pagos en una tabla con filtros.
export default function ListaPagos() {
  // Guarda qué pestaña está activa; al cambiarla, React vuelve a dibujar la tabla.
  const [filtro, setFiltro] = useState('');

  // Solo los pagos que coinciden con la pestaña activa.
  const pagos = obtenerPagos();
  const visibles = pagos.filter((p) => filtro === '' || p.estado === filtro);

  // "Registrar Pago" lleva al primer pago pendiente, que es el que tiene el formulario de pago.
  const primeraPendiente = pagos.find((p) => p.estado === 'Pendiente');

  return (
    <section className="pg-page">
      <header className="pg-cabecera">
        <div>
          <h1>Pagos</h1>
          <p>Consulta y gestiona el historial de pagos y transacciones.</p>
        </div>
        <Link
          to={primeraPendiente ? `/pagos/${primeraPendiente.id}` : '/pagos'}
          className="pg-btn pg-btn--primario"
        >
          <Plus size={18} /> Registrar Pago
        </Link>
      </header>

      {/* Pestañas: Todos / Pagados / Pendientes */}
      <div className="pg-filtros">
        {FILTROS.map((f) => (
          <button
            key={f.etiqueta}
            type="button"
            className={filtro === f.estado ? 'pg-filtro pg-filtro--activo' : 'pg-filtro'}
            aria-pressed={filtro === f.estado}
            onClick={() => setFiltro(f.estado)}
          >
            {f.etiqueta}
          </button>
        ))}
      </div>

      <div className="pg-tarjeta pg-tabla-contenedor">
        <table className="pg-tabla">
          <thead>
            <tr>
              <th>ID Pago</th>
              <th>Mascota</th>
              <th>Reserva</th>
              <th>Fecha</th>
              <th>Monto</th>
              <th>Método de Pago</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            {visibles.map((p) => (
              <tr key={p.id}>
                <td>
                  {/* Lleva al detalle de este pago */}
                  <Link to={`/pagos/${p.id}`} className="pg-id">
                    {p.id}
                  </Link>
                </td>
                <td>{p.mascota}</td>
                <td>{p.reserva}</td>
                <td>{p.fechaEmision}</td>
                <td className="pg-monto">{moneda(calcularTotales(p).total)}</td>
                <td>{p.metodo}</td>
                <td>
                  <span className={`pg-badge pg-badge--${p.estado === 'Pagado' ? 'verde' : 'amarillo'}`}>
                    {p.estado}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

