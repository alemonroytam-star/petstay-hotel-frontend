import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, CloudUpload } from 'lucide-react';
import { obtenerMascotas, guardarMascotas } from './datos';
import { obtenerUsuarios } from '../usuarios/datos';

// Etiqueta + campo. Evita repetir el mismo bloque en cada campo.
function Campo({ id, etiqueta, children }) {
  return (
    <div className="mc-campo">
      <label className="mc-label" htmlFor={id}>
        {etiqueta}
      </label>
      {children}
    </div>
  );
}

// Pantallas 3 y 4: "Registrar nueva mascota" y "Editar perfil de mascota".
// Es el mismo formulario: si la dirección trae un id (/mascotas/m1/editar)
// se llena con los datos de esa mascota; si no (/mascotas/nueva) queda vacío.
export default function FormularioMascota() {
  const { id } = useParams();
  const navigate = useNavigate();

  const mascotas = obtenerMascotas();
  const usuarios = obtenerUsuarios();
  const propietarios = [...new Set([
    ...usuarios.filter(u => u.rol === 'Cliente' && u.estado === 'Activo').map(u => u.nombre),
    ...mascotas.map(m => m.propietario?.nombre).filter(Boolean)
  ])];
  const editando = Boolean(id);
  const m = mascotas.find((mascota) => mascota.id === id) ?? {}; // {} = formulario vacío
  const volver = editando ? `/mascotas/${id}` : '/mascotas';

  // Guarda las mascotas en el almacenamiento local.
  const guardar = (evento) => {
    evento.preventDefault();

    const campo = nombre =>
      evento.currentTarget.querySelector('#mc-' + nombre).value.trim();

    const nombrePropietario = campo('propietario');
    const usuario = usuarios.find(u => u.nombre === nombrePropietario);

    const registro = {
      ...m,
      id: id ?? crypto.randomUUID(),
      nombre: campo('nombre'),
      especie: campo('especie'),
      raza: campo('raza'),
      edad: campo('edad'),
      peso: campo('peso'),
      sexo: campo('sexo'),
      propietario: {
        ...m.propietario,
        id: usuario?.id ?? m.propietario?.id ?? null,
        nombre: nombrePropietario,
        telefono: campo('telefono') || usuario?.telefono || '',
        email: usuario?.email ?? '',
        direccion: usuario?.direccion ?? '',
        emergencia: m.propietario?.emergencia ?? ''
      },
      alergias: campo('alergias'),
      medicacion: campo('medicacion'),
      vacunas: evento.currentTarget.querySelector('#mc-vacunas').checked,
      ultimaVisita: campo('visita'),
      notas: campo('notas'),
      estado: m.estado ?? 'Registrada',
      color: m.color ?? 'verde',
      historial: m.historial ?? [],
      servicios: m.servicios ?? []
    };

    if (!registro.nombre || !registro.raza || !nombrePropietario) {
      alert('Completa los campos obligatorios.');
      return;
    }

    const actualizadas = editando
      ? mascotas.map(item => item.id === id ? registro : item)
      : [...mascotas, registro];

    try {
      guardarMascotas(actualizadas);
      navigate(volver);
    } catch {
      alert('No fue posible guardar la mascota.');
    }
  };

  return (
    <section className="mc-page">
      <Link to={volver} className="mc-volver">
        <ArrowLeft size={16} />
        {editando ? 'Volver al Perfil de Mascota' : 'Volver a Mascotas'}
      </Link>

      <header className="mc-cabecera">
        <div>
          <h1>{editando ? 'Editar Perfil de Mascota' : 'Registrar Nueva Mascota'}</h1>
          <p>
            {editando
              ? 'Modifica la información de la mascota en el sistema.'
              : 'Completa la información para registrar una nueva mascota en el sistema.'}
          </p>
        </div>
      </header>

      {/* key: reinicia el formulario si cambia de mascota. defaultValue: valor inicial de cada campo */}
      <form key={id} onSubmit={guardar}>
        <div className="mc-form-grid">
          {/* Columna izquierda: datos básicos */}
          <section className="mc-tarjeta mc-bloque">
            <h2>Datos de la Mascota</h2>

            <Campo id="mc-nombre" etiqueta="Nombre">
              <input id="mc-nombre" className="mc-input" placeholder="Nombre de la mascota" defaultValue={m.nombre} required />
            </Campo>

            <Campo id="mc-especie" etiqueta="Especie">
              <select id="mc-especie" className="mc-input" defaultValue={m.especie ?? ''} required>
                <option value="">Seleccionar especie</option>
                <option>Perro</option>
                <option>Gato</option>
                <option>Otro</option>
              </select>
            </Campo>

            <Campo id="mc-raza" etiqueta="Raza">
              <input id="mc-raza" className="mc-input" placeholder="Ej: Golden Retriever, Siamés…" defaultValue={m.raza} required />
            </Campo>

            <div className="mc-fila-campos">
              <Campo id="mc-edad" etiqueta="Edad">
                <input id="mc-edad" className="mc-input" placeholder="Ej: 2 años" defaultValue={m.edad} />
              </Campo>
              <Campo id="mc-peso" etiqueta="Peso">
                <input id="mc-peso" className="mc-input" placeholder="Ej: 28 kg" defaultValue={m.peso} />
              </Campo>
            </div>

            <Campo id="mc-sexo" etiqueta="Sexo">
              <select id="mc-sexo" className="mc-input" defaultValue={m.sexo ?? ''}>
                <option value="">Seleccionar</option>
                <option>Hembra</option>
                <option>Macho</option>
              </select>
            </Campo>

            <Campo id="mc-propietario" etiqueta="Propietario">
              <select id="mc-propietario" className="mc-input" defaultValue={m.propietario?.nombre ?? ''} required>
                <option value="">Seleccionar propietario</option>
                {propietarios.map((nombre) => (
                  <option key={nombre}>{nombre}</option>
                ))}
              </select>
            </Campo>

            <Campo id="mc-telefono" etiqueta="Teléfono de contacto">
              <input id="mc-telefono" className="mc-input" placeholder="+57 300 000 0000" defaultValue={m.propietario?.telefono} />
            </Campo>
          </section>

          {/* Columna derecha: foto y observaciones médicas */}
          <div className="mc-columna">
            <section className="mc-tarjeta mc-bloque">
              <h2>Foto de la Mascota</h2>
              <label className="mc-zona-foto">
                <input type="file" accept="image/png, image/jpeg" className="mc-sr-only" />
                <CloudUpload size={32} />
                <strong>Arrastra una imagen o haz clic para subir</strong>
                <small>Formatos: JPG, PNG. Tamaño máximo: 5MB</small>
              </label>
            </section>

            <section className="mc-tarjeta mc-bloque">
              <h2>Observaciones Médicas</h2>

              <Campo id="mc-alergias" etiqueta="Alergias">
                <textarea id="mc-alergias" className="mc-input" placeholder="Indicar alergias conocidas…" defaultValue={m.alergias} />
              </Campo>

              <Campo id="mc-medicacion" etiqueta="Medicación actual">
                <textarea id="mc-medicacion" className="mc-input" placeholder="Medicamentos y frecuencia…" defaultValue={m.medicacion} />
              </Campo>

              <div className="mc-interruptor">
                <div>
                  <label className="mc-label" htmlFor="mc-vacunas">Vacunas al día</label>
                  <small>La cartilla de vacunación física ha sido verificada.</small>
                </div>
                <input id="mc-vacunas" type="checkbox" role="switch" className="mc-switch" defaultChecked={m.vacunas} />
              </div>

              <Campo id="mc-visita" etiqueta="Última visita veterinaria">
                <input id="mc-visita" type="date" className="mc-input" defaultValue={m.ultimaVisita} />
              </Campo>

              <Campo id="mc-notas" etiqueta="Notas adicionales">
                <textarea id="mc-notas" className="mc-input" placeholder="Temperamento, necesidades especiales, preferencias…" defaultValue={m.notas} />
              </Campo>
            </section>
          </div>
        </div>

        <div className="mc-acciones">
          <Link to={volver} className="mc-btn mc-btn--borde">
            Cancelar
          </Link>
          <button type="submit" className="mc-btn mc-btn--primario">
            {editando ? 'Guardar Cambios' : 'Registrar Mascota'}
          </button>
        </div>
      </form>
    </section>
  );
}

