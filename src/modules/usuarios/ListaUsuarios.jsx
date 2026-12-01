import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { obtenerUsuarios, COLORES_ROL } from './datos';

// Pantalla 1: lista de usuarios en una tabla.
export default function ListaUsuarios() {
  const usuarios = obtenerUsuarios();
  return (
    <section className="us-page">
      <header className="us-cabecera">
        <div>
          <h1>Usuarios</h1>
          <p>Administra las personas que usan PetStay Hotel.</p>
        </div>
        {/* Lleva a la pantalla de registro */}
        <Link to="/usuarios/nuevo" className="us-btn us-btn--primario">
          <Plus size={18} /> Agregar Usuario
        </Link>
      </header>

      <div className="us-tarjeta us-tabla-contenedor">
        <table className="us-tabla">
          <thead>
            <tr>
              <th>Usuario</th>
              <th>Correo</th>
              <th>Teléfono</th>
              <th>Rol</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {/* Una fila por cada usuario del arreglo */}
            {usuarios.map((u) => (
              <tr key={u.id}>
                <td>
                  <span className="us-nombre">
                    {/* Círculo con la inicial del nombre */}
                    <span className="us-inicial" aria-hidden="true">
                      {u.nombre.charAt(0)}
                    </span>
                    {u.nombre}
                  </span>
                </td>
                <td>{u.email}</td>
                <td>{u.telefono}</td>
                <td>
                  <span className={`us-badge us-badge--${COLORES_ROL[u.rol]}`}>{u.rol}</span>
                </td>
                <td>
                  <span className={`us-badge us-badge--${u.estado === 'Activo' ? 'verde' : 'gris'}`}>
                    {u.estado}
                  </span>
                </td>
                <td>
                  <Link to={`/usuarios/${u.id}/editar`} className="us-btn us-btn--suave">
                    Editar
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

