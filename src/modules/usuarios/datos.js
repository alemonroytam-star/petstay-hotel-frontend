// Datos de ejemplo del módulo Usuarios (no hay base de datos).

// Roles disponibles y el color de su etiqueta en el CSS (us-badge--azul, etc.).
export const COLORES_ROL = {
  Administrador: 'azul',
  Recepcionista: 'amarillo',
  Cliente: 'verde'
};

// Lista de roles para el selector del formulario.
export const ROLES = Object.keys(COLORES_ROL);

export const usuarios = [
  {
    id: 'u1',
    nombre: 'Carlos Mendoza',
    email: 'carlos.mendoza@petstay.com',
    telefono: '+57 987 654 321',
    direccion: 'Cra. 7 #71-21, Chapinero, Bogotá',
    rol: 'Administrador',
    estado: 'Activo'
  },
  {
    id: 'u2',
    nombre: 'Valentina Torres',
    email: 'valentina.torres@petstay.com',
    telefono: '+57 312 555 0101',
    direccion: 'Calle 53 #13-40, Teusaquillo, Bogotá',
    rol: 'Recepcionista',
    estado: 'Activo'
  },
  {
    id: 'u3',
    nombre: 'Laura Gómez',
    email: 'laura.gomez@petstay.com',
    telefono: '+57 311 456 7890',
    direccion: 'Calle 127 #15-30, Usaquén, Bogotá',
    rol: 'Cliente',
    estado: 'Activo'
  },
  {
    id: 'u4',
    nombre: 'Andrés Rojas',
    email: 'andres.rojas@petstay.com',
    telefono: '+57 320 987 6543',
    direccion: 'Carrera 20 #45-10, Teusaquillo, Bogotá',
    rol: 'Cliente',
    estado: 'Activo'
  },
  {
    id: 'u5',
    nombre: 'Camilo Pérez',
    email: 'camilo.perez@petstay.com',
    telefono: '+57 301 222 3344',
    direccion: 'Avenida 68 #24-15, Fontibón, Bogotá',
    rol: 'Cliente',
    estado: 'Inactivo'
  }
];

export function obtenerUsuarios() {
  try {
    const datos = JSON.parse(localStorage.getItem('petstay-usuarios-v1'));
    return Array.isArray(datos) ? datos : usuarios;
  } catch {
    return usuarios;
  }
}

export function guardarUsuarios(datos) {
  localStorage.setItem('petstay-usuarios-v1', JSON.stringify(datos));
}
