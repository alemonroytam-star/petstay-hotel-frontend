// Datos de ejemplo para el módulo de Mascotas (ya que no hay base de datos).
// "color" define el color de la etiqueta de estado en el CSS.

// Opciones del selector "Propietario" del formulario.
export const propietarios = ['Carlos Mendoza', 'Laura Gómez', 'Andrés Rojas'];

export const mascotas = [
  {
    id: 'm1',
    nombre: 'Luna',
    especie: 'Perro',
    raza: 'Golden Retriever',
    edad: '2 años',
    peso: '28 kg',
    sexo: 'Hembra',
    estado: 'Hospedado',
    color: 'verde',
    propietario: {
      nombre: 'Carlos Mendoza',
      telefono: '+57 987 654 321',
      email: 'carlos.mendoza@gmail.com',
      direccion: 'Cra. 7 #71-21, Chapinero, Bogotá',
      emergencia: 'María Mendoza – +57 912 345 678'
    },
    alergias: 'Alérgica al pollo – usar alimentación especial sin pollo.',
    medicacion: 'Antiparasitario cada 3 meses (último: junio 2026).',
    cuidados: 'Requiere paseo mínimo 2 veces al día.',
    notas: 'Temperamento: Sociable, se lleva bien con otros perros.',
    vacunas: true,
    ultimaVisita: '2026-06-15',
    historial: [
      { reserva: 'RES-1024', habitacion: 'Suite Premium 101', checkIn: '10/07/2026', checkOut: '15/07/2026', duracion: '5 noches', estado: 'Completada', color: 'gris' },
      { reserva: 'RES-1030', habitacion: 'Suite Premium 101', checkIn: '15/08/2026', checkOut: '20/08/2026', duracion: '5 noches', estado: 'En curso', color: 'verde' },
      { reserva: 'RES-1045', habitacion: 'Suite Deluxe 103', checkIn: '01/09/2026', checkOut: '05/09/2026', duracion: '4 noches', estado: 'Programada', color: 'azul' }
    ],
    servicios: [
      { nombre: 'Grooming y Baño', detalle: '3 veces' },
      { nombre: 'Paseos Diarios', detalle: '12 sesiones' },
      { nombre: 'Veterinario – Vacunación', detalle: '1 vez' },
      { nombre: 'Alimentación Premium', detalle: 'Activo' }
    ]
  },
  {
    id: 'm2',
    nombre: 'Max',
    especie: 'Gato',
    raza: 'Siamés',
    edad: '1 año',
    peso: '4 kg',
    sexo: 'Macho',
    estado: 'Guardería',
    color: 'amarillo',
    propietario: {
      nombre: 'Laura Gómez',
      telefono: '+57 311 456 7890',
      email: 'laura.gomez@gmail.com',
      direccion: 'Calle 127 #15-30, Usaquén, Bogotá',
      emergencia: 'Pedro Gómez – +57 300 111 2233'
    },
    alergias: '',
    medicacion: '',
    cuidados: 'Prefiere un lugar tranquilo y con poca luz.',
    notas: 'Temperamento: Tímido al inicio, luego muy cariñoso.',
    vacunas: true,
    ultimaVisita: '2026-05-20',
    historial: [
      { reserva: 'RES-1051', habitacion: 'Habitación Estándar 204', checkIn: '24/11/2026', checkOut: '27/11/2026', duracion: '3 noches', estado: 'En curso', color: 'verde' }
    ],
    servicios: [
      { nombre: 'Alimentación Premium', detalle: 'Activo' },
      { nombre: 'Grooming y Baño', detalle: '1 vez' }
    ]
  }
];

export function obtenerMascotas() {
  try {
    const datos = JSON.parse(localStorage.getItem('petstay-mascotas-v1'));
    return Array.isArray(datos) ? datos : mascotas;
  } catch {
    return mascotas;
  }
}

export function guardarMascotas(datos) {
  localStorage.setItem('petstay-mascotas-v1', JSON.stringify(datos));
}
