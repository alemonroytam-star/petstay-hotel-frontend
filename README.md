# PetStay Hotel & Resort

## Proyecto formativo SENA

Tecnologia en Analisis y Desarrollo de Software.

Evidencia GA7-220501096-AA4-EV03.
Codificacion del front-end del proyecto formativo.

## Descripcion

PetStay Hotel & Resort es una aplicacion web orientada
a la gestion de un hotel para mascotas, que combina
funcionalidades administrativas con una experiencia
visual e interactiva mediante escenarios tridimensionales.

## Modulos desarrollados

- Inicio: presentacion del hotel y navegacion interactiva.
- Usuarios: listado, registro y edicion.
- Mascotas: registro, perfiles, edicion y fotografias.
- Habitaciones: registro, edicion, disponibilidad y tarifas.
- Reservas: gestion de estadias y calculo de costos.
- Servicios: consulta y asignacion a reservas.
- Pagos: consulta de cuentas y registro de pagos simulados.

## Experiencia interactiva 3D

El resort permite explorar ocho instalaciones:

- Recepcion.
- Zona canina.
- Zona felina.
- Spa y peluqueria.
- Enfermeria.
- Alimentacion.
- Zona recreativa.
- Piscina.

## Funcionalidades adicionales

- Album de recuerdos con filtros y favoritos.
- Aventura Canina con controles de movimiento.
- Memoria de Patitas.
- Peludito Virtual con personalizacion, cuidados,
  monedas, niveles, accesorios y tienda virtual.
- Almacenamiento local de datos y progreso.
- Navegacion adaptable a diferentes pantallas.

## Tecnologias utilizadas

- React.
- JavaScript.
- HTML5 y CSS3.
- Vite.
- Three.js.
- React Three Fiber y Drei.
- React Router.
- Motion.
- Lucide React.
- Git y GitHub.

## Instalacion y ejecucion

Requisitos:

- Node.js compatible con Vite 8.
- NPM.
- Navegador compatible con WebGL.

Instalar las dependencias:

    npm ci

Ejecutar el proyecto:

    npm run dev

En Windows PowerShell tambien se puede utilizar:

    npm.cmd ci
    npm.cmd run dev

Abrir la direccion indicada en la terminal.

## Verificacion del codigo

    npm run lint
    npm run build

## Organizacion del proyecto

- src/components: componentes interactivos.
- src/pages: paginas principales.
- src/modules: modulos administrativos.
- src/three: escenarios tridimensionales.
- src/styles: estilos visuales.
- src/layouts: estructura de navegacion.
- public: recursos graficos.

## Alcance y limitaciones

Esta version corresponde al desarrollo del front-end
del proyecto formativo.

La aplicacion utiliza datos de demostracion y
almacenamiento local del navegador. No requiere
una conexion activa con el backend para su ejecucion.

Los pagos son simulados y no representan transacciones
bancarias reales.

Las fotografias y testimonios del album son ilustrativos.
Las fotografias cargadas por el usuario se almacenan
localmente en su navegador.

Los escenarios 3D pueden requerir mayores recursos
graficos dependiendo del equipo utilizado.

## Control de versiones

El desarrollo se realizo mediante Git y GitHub,
utilizando ramas individuales e integracion de cambios.

Repositorio:
https://github.com/alemonroytam-star/petstay-hotel-frontend

## Equipo del proyecto

- Alejandra Monroy.
- Santiago.
- Duban.
- Duvan.

## Aportes al desarrollo

- Alejandra: interfaz general, resort 3D, habitaciones,
  album, minijuegos e integracion de funcionalidades.
- Santiago: modulos de usuarios, mascotas, servicios y pagos.
- Duban: modulo de reservas.

Servicio Nacional de Aprendizaje - SENA.
2026.
