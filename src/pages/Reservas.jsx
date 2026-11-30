// Importamos useState para controlar los cambios en la interfaz.
import { useState } from 'react';
//Importamos el archivo de estilos CSS del modulom de reservas.
import"./Reservas.css";

//Creamos el componente principal de la pagina de reservas.
export default function Reservas () {
  // Estado que almacena todas las reservas registradas.
  //useState permite agregar y actualizar reservas.
  const [reservas, setReservas] = useState([
    {
      id:"RES-001",
      propietario:"Duban Josa",
      mascota:"luna",
      habitacion:"Suite canina VIP",
      ingreso: "28/11/2026",
      salida: "30/11/2026",
      estado:"Confirmada"
    },
    {
      id:"RES-002",
      propietario:"Alejandra Monrroy",
      mascota:"Viajero",
      habitacion: "Suite felina premium",
      ingreso: "29/11/2026",
      salida: "02/12/2026",
      estado: "Pendiente"
    }
  ]);
  //Estado que almacena el texto escrito en el buscador.
  const[busqueda, setBusqueda]= useState("");
  //Estado que almacena el filtro seleccinado.
  const[filtroEstado, setFiltroEstado] = useState("Todos");
  //Estado que controla si el formulario de nueva reserva está visible.
  const[mostrarFormulario, setMostrarFormulario] = useState(false);
  //Estado que almacena los datos de la nueva reserva
  const [nuevaReserva, setNuevaReserva] =useState({
    propietario:"",
    mascota: "",
    habitacion: "",
    ingreso: "",
    salida:"",
    estado: "Pendiente",
  });

  //Filtramos las reservas según la búsqueda y el estado.
  const reservasFiltradas = reservas.filter((reserva) => {

    // Convertimos la búsqueda a minúsculas.
    const texto = busqueda.toLowerCase();

    // Comprobamos si coincide con el texto buscado.
    const coincideBusqueda =
      reserva.id.toLowerCase().includes(texto) ||
      reserva.propietario.toLowerCase().includes(texto) ||
      reserva.mascota.toLowerCase().includes(texto);

    // Comprobamos si coincide con el estado seleccionado.
    const coincideEstado =
      filtroEstado === "Todos" ||
      reserva.estado === filtroEstado;

    // Devolvemos las reservas que cumplen ambas condiciones.
    return coincideBusqueda && coincideEstado;
  });

  // Función para guardar una nueva reserva.
  const guardarReserva = (e) => {

    // Evitamos que el formulario recargue la página.
    e.preventDefault();

    // Verificamos que los campos estén completos.
    if (
      !nuevaReserva.propietario.trim() ||
      !nuevaReserva.mascota.trim() ||
      !nuevaReserva.habitacion ||
      !nuevaReserva.ingreso ||
      !nuevaReserva.salida
    ) {
      alert("Por favor, completa todos los campos.");
      return;
    }

    // Verificamos que la salida sea posterior al ingreso.
    if (nuevaReserva.salida <= nuevaReserva.ingreso) {
      alert("La fecha de salida debe ser posterior a la fecha de ingreso.");
      return;
    }

    // Generamos el siguiente número de reserva.
    const numero = Math.max(
      0,
      ...reservas.map(r => Number(r.id.split("-")[1]))
    ) + 1;

    // Creamos el código de la reserva.
    const codigo = `RES-${String(numero).padStart(3, "0")}`;

    // Creamos el nuevo registro.
    const registro = {
      ...nuevaReserva,
      id: codigo,
      ingreso: nuevaReserva.ingreso.split("-").reverse().join("/"),
      salida: nuevaReserva.salida.split("-").reverse().join("/")
    };

    // Agregamos la reserva sin eliminar las anteriores.
    setReservas(anteriores => [...anteriores, registro]);

    // Limpiamos los filtros.
    setBusqueda("");
    setFiltroEstado("Todos");

    // Limpiamos los campos.
    setNuevaReserva({
      propietario: "",
      mascota: "",
      habitacion: "",
      ingreso: "",
      salida: "",
      estado: "Pendiente"
    });

    // Cerramos el formulario.
    setMostrarFormulario(false);

    // Confirmamos el registro.
    alert("Reserva registrada correctamente.");
  };
  //El renturn contiene los elementos que se mostrarán en pantalla.
  return (
    // Contenedor principal del módulo de reservas.
    <section className="ps-reservas">
      {/*Encabezado principal de la pagina */}
      <header className="reservas-encabezado">
        {/* Contenedor del titulo y la descripcion*/}
        <div>
          {/*Titulo principal del modulo*/}
          <h1>Reservas</h1>
          {/*Descripción del módulo */}
          <p>Gestiona las estadías de nuestras mascotas.</p>
        </div>
        {/*Botón para abrir el formulario de nueva reserva*/}
        <button
         className="btn-nueva-reserva"
         onClick={() => setMostrarFormulario(true)}
        >
          + Nueva reserva
        </button>
      </header>
      {/*Formulario para registrar una nueva reserva*/}
      {mostrarFormulario && (
      <div className="formulario-reserva">
        <h2>Nueva reserva</h2>
       <p>Completa la información de la estadía.</p>
       <form onSubmit={guardarReserva}>
         <div className="campos-reserva">
           <div className="campo-reserva">
             <label>Nombre del propietario</label>
             <input
                type="text"
                placeholder="Nombre completo"
                value={nuevaReserva.propietario}
                onChange={(e) => setNuevaReserva({
                 ...nuevaReserva,
                 propietario: e.target.value
                })}
              />
            </div>

            <div className="campo-reserva">
             <label>Nombre de la mascota</label>
             <input
               type="text"
               placeholder="Nombre de la mascota"
               value={nuevaReserva.mascota}
               onChange={(e) => setNuevaReserva({
                 ...nuevaReserva,
                 mascota: e.target.value
                })}
              />
            </div>

            <div className="campo-reserva">
             <label>Habitación</label>
             <select
               value={nuevaReserva.habitacion}
               onChange={(e) => setNuevaReserva({
                 ...nuevaReserva,
                  habitacion: e.target.value
                })}
              >
                <option value="">Seleccionar habitación</option>
                <option value="Suite canina VIP">Suite canina VIP</option>
                <option value="Suite felina Premium">Suite felina Premium</option>
                <option value="Habitación canina estándar">Habitación canina estándar</option>
              </select>
            </div>

            <div className="campo-reserva">
             <label>Fecha de ingreso</label>
             <input
               type="date"
               value={nuevaReserva.ingreso}
               onChange={(e) => setNuevaReserva({
                  ...nuevaReserva,
                  ingreso: e.target.value
                })}
              />
            </div>

            <div className="campo-reserva">
              <label>Fecha de salida</label>
              <input
               type="date"
               value={nuevaReserva.salida}
               onChange={(e) => setNuevaReserva({
                 ...nuevaReserva,
                 salida: e.target.value
                })}
              />
            </div>

           <div className="campo-reserva">
             <label>Estado de la reserva</label>
             <select
                value={nuevaReserva.estado}
                onChange={(e) => setNuevaReserva({
                 ...nuevaReserva,
                 estado: e.target.value
                })}
              >
               <option value="Pendiente">Pendiente</option>
               <option value="Confirmada">Confirmada</option>
              </select>
            </div>

          </div>

          <div className="acciones-formulario">
            <button type="submit" className="btn-guardar">
              Guardar reserva
            </button>

            <button
             type="button"
             className="btn-cancelar"
             onClick={() => setMostrarFormulario(false)}
            >
             Cancelar
            </button> 
          </div>

        </form>
      </div>
      )}
       
      {/*Tarjetas de resumen de las reservas*/}
      <div className="resumen-reservas">
        {/*Total de reservas registradas*/}
        <div className="tarjeta-resumen">
          <p>Total de reservas</p>
          <h2>{reservas.length}</h2>
        </div>
        {/*Cantidad de reservas confirmadas*/}
        <div className="tarjeta-resumen">
          <p>Confirmadas</p>
          <h2>
            {reservas.filter(r=>r.estado ==="Confirmada").length}
          </h2>
        </div>
        {/*Cantidad de reservas pendientes*/}
        <div className="tarjeta-resumen">
          <p>Pendientes</p>
          <h2>
            {reservas.filter(r => r.estado === "Pendiente").length}
          </h2>
        </div>
      </div>
      {/*Listado de reservas regístradas*/}
      <div className="tabla-reservas">
        {/*Título de la tabla*/}
        <h2>Listado de reservas</h2>

        {/*Buscador y filtros de reserva*/}
        <div className="filtros-reservas">
          {/*campo para buscar reserva*/}
          <input
           type ="search"
           placeholder="Buscar por código, propietario o mascota"
           value={busqueda}
           onChange={(e) => setBusqueda(e.target.value)}
          />
         {/*filtro segun el estado de la reserva*/}
         <select
           value={filtroEstado}
           onChange={(e) => setFiltroEstado(e.target.value)}
         >
           <option value="Todos">Todos los estados</option>
           <option value="Confirmada">Confirmadas</option>
           <option value="Pendiente">Pendientes</option>
         </select>
          {/*Botón para limpiar los filtros*/}
          <button
           className="btn-limpiar"
           onClick={() => {
            setBusqueda("");
            setFiltroEstado("Todos");
            }}
          >
            Limpiar
          </button>
        </div>
        <table>
          {/*Encabezados de las columnas*/}
          <thead>
            <tr>
              <th>Códigos</th>
              <th>Propietario</th>
              <th>Mascota</th>
              <th>Habitación</th>
              <th>Ingreso</th>
              <th>Salida</th>
              <th>Estado</th>
            </tr>
          </thead>
          {/*Recorrido de las reservas de prueba*/}
          <tbody>
            {reservasFiltradas.map((reserva) =>(
              <tr key={reserva.id}>
                <td>{reserva.id}</td>
                <td>{reserva.propietario}</td>
                <td>{reserva.mascota}</td>
                <td>{reserva.habitacion}</td>
                <td>{reserva.ingreso}</td>
                <td>{reserva.salida}</td>

                {/*Indicador visual del estado*/}
                <td>
                  <span className={`estado ${reserva.estado.toLowerCase()}`}>
                    {reserva.estado}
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