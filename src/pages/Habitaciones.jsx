
import { useState, useEffect } from 'react';
import {
  BedDouble,
  PawPrint,
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  CheckCircle,
  Wrench
} from 'lucide-react';

import '../styles/Habitaciones.css';

const habitacionesIniciales = [
  {
    id: 1,
    codigo: 'CAN-001',
    nombre: 'Suite canina VIP',
    mascota: 'Perro',
    tipo: 'VIP',
    capacidad: 2,
    precio: 80000,
    estado: 'Disponible',
    descripcion: 'Suite amplia con cama, jardín y zona de descanso.'
  },
  {
    id: 2,
    codigo: 'CAN-002',
    nombre: 'Habitación canina estándar',
    mascota: 'Perro',
    tipo: 'Estándar',
    capacidad: 1,
    precio: 40000,
    estado: 'Disponible',
    descripcion: 'Espacio individual, cómodo y ventilado.'
  },
  {
    id: 3,
    codigo: 'FEL-001',
    nombre: 'Suite felina Premium',
    mascota: 'Gato',
    tipo: 'Premium',
    capacidad: 2,
    precio: 60000,
    estado: 'Ocupada',
    descripcion: 'Habitación con plataformas y zonas de descanso.'
  },
  {
    id: 4,
    codigo: 'FEL-002',
    nombre: 'Habitación felina estándar',
    mascota: 'Gato',
    tipo: 'Estándar',
    capacidad: 1,
    precio: 35000,
    estado: 'Mantenimiento',
    descripcion: 'Espacio tranquilo con cama y rascador.'
  },
  {
    id: 5,
    codigo: 'CAN-003',
    nombre: 'Suite canina Premium',
    mascota: 'Perro',
    tipo: 'Premium',
    capacidad: 2,
    precio: 65000,
    estado: 'Disponible',
    descripcion: 'Alojamiento con espacio recreativo privado.'
  },
  {
    id: 6,
    codigo: 'FEL-003',
    nombre: 'Suite felina VIP',
    mascota: 'Gato',
    tipo: 'VIP',
    capacidad: 2,
    precio: 75000,
    estado: 'Disponible',
    descripcion: 'Suite con juguetes, plataformas y área de descanso.'
  }
];

const formularioVacio = {
  codigo: '',
  nombre: '',
  mascota: 'Perro',
  tipo: 'Estándar',
  capacidad: 1,
  precio: '',
  estado: 'Disponible',
  descripcion: ''
};

const clave = 'petstay-habitaciones-v1';

function cargarHabitaciones() {
  try {
    const datos = JSON.parse(localStorage.getItem(clave));

    return Array.isArray(datos)
      ? datos
      : habitacionesIniciales;
  } catch {
    return habitacionesIniciales;
  }
}

function formatoPrecio(precio) {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0
  }).format(precio);
}

export default function Habitaciones() {
  const [habitaciones, setHabitaciones] =
    useState(cargarHabitaciones);

  const [busqueda, setBusqueda] = useState('');
  const [filtroMascota, setFiltroMascota] = useState('Todas');
  const [filtroEstado, setFiltroEstado] = useState('Todos');
  const [filtroTipo, setFiltroTipo] = useState('Todos');

  const [modal, setModal] = useState(false);
  const [editando, setEditando] = useState(null);
  const [formulario, setFormulario] = useState(formularioVacio);
  const [mensaje, setMensaje] = useState('');
  const [error, setError] = useState('');
  const [errorAlmacenamiento, setErrorAlmacenamiento] =
    useState('');

  // Sincroniza las habitaciones con el almacenamiento local.
  useEffect(() => {
    const tarea = setTimeout(() => {
      try {
        localStorage.setItem(
          clave,
          JSON.stringify(habitaciones)
        );
        setErrorAlmacenamiento('');
      } catch {
        setErrorAlmacenamiento(
          'No se pudieron guardar los cambios en el navegador.'
        );
      }
    }, 0);

    return () => clearTimeout(tarea);
  }, [habitaciones]);

  useEffect(() => {
    if (!mensaje) return;

    const tiempo = setTimeout(() => {
      setMensaje('');
    }, 3500);

    return () => clearTimeout(tiempo);
  }, [mensaje]);

  const disponibles = habitaciones.filter(
    h => h.estado === 'Disponible'
  ).length;

  const ocupadas = habitaciones.filter(
    h => h.estado === 'Ocupada'
  ).length;

  const mantenimiento = habitaciones.filter(
    h => h.estado === 'Mantenimiento'
  ).length;

  const habitacionesFiltradas = habitaciones.filter(h => {
    const texto = busqueda.trim().toLowerCase();

    const coincideBusqueda =
      h.nombre.toLowerCase().includes(texto) ||
      h.codigo.toLowerCase().includes(texto);

    const coincideMascota =
      filtroMascota === 'Todas' ||
      h.mascota === filtroMascota;

    const coincideEstado =
      filtroEstado === 'Todos' ||
      h.estado === filtroEstado;

    const coincideTipo =
      filtroTipo === 'Todos' ||
      h.tipo === filtroTipo;

    return (
      coincideBusqueda &&
      coincideMascota &&
      coincideEstado &&
      coincideTipo
    );
  });

  function nuevaHabitacion() {
    setEditando(null);
    setFormulario({ ...formularioVacio });
    setError('');
    setModal(true);
  }

  function editarHabitacion(habitacion) {
    setEditando(habitacion.id);
    setFormulario({ ...habitacion });
    setError('');
    setModal(true);
  }

  function cerrarModal() {
    setModal(false);
    setEditando(null);
    setError('');
  }

  function actualizarCampo(event) {
    const { name, value } = event.target;

    setFormulario(anterior => ({
      ...anterior,
      [name]: value
    }));
  }

  function guardarHabitacion(event) {
    event.preventDefault();

    const codigo = formulario.codigo.trim().toUpperCase();
    const nombre = formulario.nombre.trim();
    const precio = Number(formulario.precio);
    const capacidad = Number(formulario.capacidad);

    if (!codigo || !nombre) {
      setError('Completa el código y el nombre.');
      return;
    }

    if (
      !Number.isFinite(precio) ||
      precio <= 0 ||
      !Number.isInteger(capacidad) ||
      capacidad < 1
    ) {
      setError('Ingresa una tarifa y capacidad válidas.');
      return;
    }

    const codigoRepetido = habitaciones.some(
      h =>
        h.codigo.toUpperCase() === codigo &&
        h.id !== editando
    );

    if (codigoRepetido) {
      setError('Ya existe una habitación con ese código.');
      return;
    }

    const habitacion = {
      ...formulario,
      codigo,
      nombre,
      precio,
      capacidad,
      id: editando ?? crypto.randomUUID()
    };

    if (editando !== null) {
      setHabitaciones(anterior =>
        anterior.map(h =>
          h.id === editando ? habitacion : h
        )
      );

      setMensaje('Habitación actualizada correctamente.');
    } else {
      setHabitaciones(anterior => [
        ...anterior,
        habitacion
      ]);

      setMensaje('Habitación registrada correctamente.');
    }

    cerrarModal();
  }

  function eliminarHabitacion(habitacion) {
    if (habitacion.estado === 'Ocupada') {
      window.alert(
        'No puedes eliminar una habitación ocupada.'
      );
      return;
    }

    const confirmar = window.confirm(
      `¿Deseas eliminar ${habitacion.nombre}?`
    );

    if (!confirmar) return;

    setHabitaciones(anterior =>
      anterior.filter(h => h.id !== habitacion.id)
    );

    setMensaje('Habitación eliminada correctamente.');
  }

  function limpiarFiltros() {
    setBusqueda('');
    setFiltroMascota('Todas');
    setFiltroEstado('Todos');
    setFiltroTipo('Todos');
  }

  return (
    <section className="hab-pagina">

      {/* Encabezado */}
      <header className="hab-encabezado">
        <div>
          <span className="hab-etiqueta">
            PETSTAY HOTEL & RESORT
          </span>

          <h1>Habitaciones</h1>

          <p>
            Administra los espacios de alojamiento
            y descanso de nuestras mascotas.
          </p>
        </div>

        <button
          className="hab-btn-principal"
          onClick={nuevaHabitacion}
        >
          <Plus size={20} />
          Nueva habitación
        </button>
      </header>

      {/* Notificaciones */}
      {mensaje && (
        <div className="hab-notificacion" role="status">
          <CheckCircle size={20} />
          {mensaje}
        </div>
      )}

      {errorAlmacenamiento && (
        <div className="hab-error" role="alert">
          {errorAlmacenamiento}
        </div>
      )}

      {/* Estadísticas */}
      <div className="hab-estadisticas">

        <div className="hab-estadistica">
          <div className="hab-icono verde">
            <BedDouble size={24} />
          </div>
          <div>
            <span>Total habitaciones</span>
            <strong>{habitaciones.length}</strong>
          </div>
        </div>

        <div className="hab-estadistica">
          <div className="hab-icono disponible">
            <CheckCircle size={24} />
          </div>
          <div>
            <span>Disponibles</span>
            <strong>{disponibles}</strong>
          </div>
        </div>

        <div className="hab-estadistica">
          <div className="hab-icono ocupada">
            <PawPrint size={24} />
          </div>
          <div>
            <span>Ocupadas</span>
            <strong>{ocupadas}</strong>
          </div>
        </div>

        <div className="hab-estadistica">
          <div className="hab-icono mantenimiento">
            <Wrench size={24} />
          </div>
          <div>
            <span>Mantenimiento</span>
            <strong>{mantenimiento}</strong>
          </div>
        </div>

      </div>

      {/* Filtros */}
      <div className="hab-filtros">

        <div className="hab-buscador">
          <Search size={19} />

          <input
            type="search"
            placeholder="Buscar por nombre o código..."
            aria-label="Buscar habitaciones"
            value={busqueda}
            onChange={e => setBusqueda(e.target.value)}
          />
        </div>

        <select
          aria-label="Filtrar por mascota"
          value={filtroMascota}
          onChange={e => setFiltroMascota(e.target.value)}
        >
          <option value="Todas">Todas las mascotas</option>
          <option value="Perro">Perros</option>
          <option value="Gato">Gatos</option>
        </select>

        <select
          aria-label="Filtrar por estado"
          value={filtroEstado}
          onChange={e => setFiltroEstado(e.target.value)}
        >
          <option value="Todos">Todos los estados</option>
          <option>Disponible</option>
          <option>Ocupada</option>
          <option>Mantenimiento</option>
        </select>

        <select
          aria-label="Filtrar por categoría"
          value={filtroTipo}
          onChange={e => setFiltroTipo(e.target.value)}
        >
          <option value="Todos">Todas las categorías</option>
          <option>Estándar</option>
          <option>Premium</option>
          <option>VIP</option>
        </select>

        <button
          className="hab-btn-secundario"
          onClick={limpiarFiltros}
        >
          Limpiar
        </button>
      </div>

      <div className="hab-resultados">
        {habitacionesFiltradas.length} habitaciones encontradas
      </div>

      {/* Tarjetas */}
      <div className="hab-grid">

        {habitacionesFiltradas.map(habitacion => (
          <article
            className="hab-tarjeta"
            key={habitacion.id}
          >

            <div className={
              `hab-portada ${
                habitacion.mascota === 'Perro'
                  ? 'hab-canina'
                  : 'hab-felina'
              }`
            }>

              <span className="hab-categoria">
                {habitacion.tipo}
              </span>

              <span className="hab-animal">
                {habitacion.mascota === 'Perro'
                  ? '🐶'
                  : '🐱'}
              </span>

              <span className="hab-zona">
                ZONA {habitacion.mascota === 'Perro'
                  ? 'CANINA'
                  : 'FELINA'}
              </span>

            </div>

            <div className="hab-contenido">

              <div className="hab-fila">
                <span className="hab-codigo">
                  {habitacion.codigo}
                </span>

                <span className={
                  `hab-estado ${
                    habitacion.estado.toLowerCase()
                  }`
                }>
                  {habitacion.estado}
                </span>
              </div>

              <h3>{habitacion.nombre}</h3>

              <p>{habitacion.descripcion}</p>

              <div className="hab-capacidad">
                <PawPrint size={17} />
                Capacidad: {habitacion.capacidad}
                {' '}
                {habitacion.capacidad === 1
                  ? 'mascota'
                  : 'mascotas'}
              </div>

              <div className="hab-precio">
                <strong>
                  {formatoPrecio(habitacion.precio)}
                </strong>
                <span> / noche</span>
              </div>

              <div className="hab-acciones">

                <button
                  className="hab-btn-editar"
                  onClick={() =>
                    editarHabitacion(habitacion)
                  }
                >
                  <Pencil size={16} />
                  Editar
                </button>

                <button
                  className="hab-btn-eliminar"
                  title="Eliminar habitación"
                  aria-label={
                    `Eliminar ${habitacion.nombre}`
                  }
                  disabled={habitacion.estado === 'Ocupada'}
                  onClick={() =>
                    eliminarHabitacion(habitacion)
                  }
                >
                  <Trash2 size={17} />
                </button>

              </div>
            </div>
          </article>
        ))}

      </div>

      {/* Sin resultados */}
      {habitacionesFiltradas.length === 0 && (
        <div className="hab-vacio">
          <BedDouble size={48} />
          <h3>No encontramos habitaciones</h3>
          <p>Prueba cambiando los filtros de búsqueda.</p>

          <button
            className="hab-btn-principal"
            onClick={limpiarFiltros}
          >
            Limpiar filtros
          </button>
        </div>
      )}

      {/* Formulario */}
      {modal && (
        <div
          className="hab-modal-fondo"
          onClick={cerrarModal}
        >
          <div
            className="hab-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="hab-modal-titulo"
            onClick={e => e.stopPropagation()}
            onKeyDown={e => {
              if (e.key === 'Escape') cerrarModal();
            }}
          >

            <div className="hab-modal-encabezado">
              <div>
                <h2 id="hab-modal-titulo">
                  {editando !== null
                    ? 'Editar habitación'
                    : 'Nueva habitación'}
                </h2>

                <p>Completa la información del alojamiento.</p>
              </div>

              <button
                type="button"
                className="hab-cerrar"
                aria-label="Cerrar formulario"
                onClick={cerrarModal}
              >
                <X size={23} />
              </button>
            </div>

            <form onSubmit={guardarHabitacion}>

              {error && (
                <div className="hab-error" role="alert">
                  {error}
                </div>
              )}

              <div className="hab-form-grid">

                <label>
                  Código
                  <input
                    name="codigo"
                    value={formulario.codigo}
                    onChange={actualizarCampo}
                    placeholder="CAN-004"
                    autoFocus
                    required
                  />
                </label>

                <label>
                  Nombre
                  <input
                    name="nombre"
                    value={formulario.nombre}
                    onChange={actualizarCampo}
                    placeholder="Suite canina"
                    required
                  />
                </label>

                <label>
                  Tipo de mascota
                  <select
                    name="mascota"
                    value={formulario.mascota}
                    onChange={actualizarCampo}
                  >
                    <option>Perro</option>
                    <option>Gato</option>
                  </select>
                </label>

                <label>
                  Categoría
                  <select
                    name="tipo"
                    value={formulario.tipo}
                    onChange={actualizarCampo}
                  >
                    <option>Estándar</option>
                    <option>Premium</option>
                    <option>VIP</option>
                  </select>
                </label>

                <label>
                  Capacidad
                  <input
                    type="number"
                    name="capacidad"
                    min="1"
                    step="1"
                    value={formulario.capacidad}
                    onChange={actualizarCampo}
                    required
                  />
                </label>

                <label>
                  Tarifa por noche (COP)
                  <input
                    type="number"
                    name="precio"
                    min="1"
                    step="1"
                    value={formulario.precio}
                    onChange={actualizarCampo}
                    placeholder="50000"
                    required
                  />
                </label>

                <label className="hab-campo-completo">
                  Estado
                  <select
                    name="estado"
                    value={formulario.estado}
                    onChange={actualizarCampo}
                  >
                    <option>Disponible</option>
                    <option>Ocupada</option>
                    <option>Mantenimiento</option>
                  </select>
                </label>

                <label className="hab-campo-completo">
                  Descripción
                  <textarea
                    name="descripcion"
                    rows="4"
                    value={formulario.descripcion}
                    onChange={actualizarCampo}
                    placeholder="Características de la habitación..."
                  />
                </label>

              </div>

              <div className="hab-modal-acciones">

                <button
                  type="button"
                  className="hab-btn-secundario"
                  onClick={cerrarModal}
                >
                  Cancelar
                </button>

                <button
                  type="submit"
                  className="hab-btn-principal"
                >
                  <CheckCircle size={18} />
                  Guardar habitación
                </button>

              </div>
            </form>
          </div>
        </div>
      )}

    </section>
  );
}

