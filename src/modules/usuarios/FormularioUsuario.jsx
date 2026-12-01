import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { obtenerUsuarios, guardarUsuarios, ROLES } from './datos';

// Etiqueta + campo. Evita repetir el mismo bloque en cada campo.
function Campo({ id, etiqueta, children }) {
  return (
    <div className="us-campo">
      <label className="us-label" htmlFor={id}>
        {etiqueta}
      </label>
      {children}
    </div>
  );
}

// Pantallas 2 y 3: "Registrar nuevo usuario" y "Editar usuario".
// Es el mismo formulario: si la dirección trae un id (/usuarios/u1/editar)
// se llena con los datos de ese usuario; si no (/usuarios/nuevo) queda vacío.
export default function FormularioUsuario() {
  const { id } = useParams();
  const navigate = useNavigate();

  const usuarios = obtenerUsuarios();
  const editando = Boolean(id);
  const u = usuarios.find((usuario) => usuario.id === id) ?? {}; // {} = formulario vacío

  // Guarda los registros en el almacenamiento local.
  const guardar = (evento) => {
    evento.preventDefault();

    const campo = nombre =>
      evento.currentTarget.querySelector('#us-' + nombre).value.trim();

    const registro = {
      ...u,
      id: id ?? crypto.randomUUID(),
      nombre: campo('nombre'),
      email: campo('email'),
      telefono: campo('telefono'),
      direccion: campo('direccion'),
      rol: campo('rol'),
      estado: campo('estado')
    };

    if (!registro.nombre || !registro.email) {
      alert('Completa los campos obligatorios.');
      return;
    }

    if (usuarios.some(usuario =>
      usuario.id !== registro.id &&
      usuario.email.toLowerCase() === registro.email.toLowerCase()
    )) {
      alert('Este correo ya esta registrado.');
      return;
    }

    const actualizados = editando
      ? usuarios.map(usuario => usuario.id === id ? registro : usuario)
      : [...usuarios, registro];

    try {
      guardarUsuarios(actualizados);
      navigate('/usuarios');
    } catch {
      alert('No fue posible guardar el usuario.');
    }
  };

  return (
    <section className="us-page">
      <Link to="/usuarios" className="us-volver">
        <ArrowLeft size={16} /> Volver a Usuarios
      </Link>

      <header className="us-cabecera">
        <div>
          <h1>{editando ? 'Editar Usuario' : 'Registrar Nuevo Usuario'}</h1>
          <p>
            {editando
              ? 'Modifica la información del usuario en el sistema.'
              : 'Completa la información para registrar un nuevo usuario en el sistema.'}
          </p>
        </div>
      </header>

      {/* key: reinicia el formulario si cambia de usuario. defaultValue: valor inicial de cada campo */}
      <form key={id} onSubmit={guardar}>
        <section className="us-tarjeta us-bloque">
          <h2>Datos del Usuario</h2>

          <div className="us-form-grid">
            <Campo id="us-nombre" etiqueta="Nombre completo">
              <input id="us-nombre" className="us-input" placeholder="Nombre y apellido" defaultValue={u.nombre} required />
            </Campo>

            <Campo id="us-email" etiqueta="Correo electrónico">
              <input id="us-email" type="email" className="us-input" placeholder="correo@ejemplo.com" defaultValue={u.email} required />
            </Campo>

            <Campo id="us-telefono" etiqueta="Teléfono">
              <input id="us-telefono" type="tel" className="us-input" placeholder="+57 300 000 0000" defaultValue={u.telefono} />
            </Campo>

            <Campo id="us-direccion" etiqueta="Dirección">
              <input id="us-direccion" className="us-input" placeholder="Calle, barrio, ciudad" defaultValue={u.direccion} />
            </Campo>

            <Campo id="us-rol" etiqueta="Rol">
              <select id="us-rol" className="us-input" defaultValue={u.rol ?? ''} required>
                <option value="">Seleccionar rol</option>
                {ROLES.map((rol) => (
                  <option key={rol}>{rol}</option>
                ))}
              </select>
            </Campo>

            <Campo id="us-estado" etiqueta="Estado">
              <select id="us-estado" className="us-input" defaultValue={u.estado ?? 'Activo'}>
                <option>Activo</option>
                <option>Inactivo</option>
              </select>
            </Campo>
          </div>
        </section>

        <div className="us-acciones">
          <Link to="/usuarios" className="us-btn us-btn--borde">
            Cancelar
          </Link>
          <button type="submit" className="us-btn us-btn--primario">
            {editando ? 'Guardar Cambios' : 'Registrar Usuario'}
          </button>
        </div>
      </form>
    </section>
  );
}

