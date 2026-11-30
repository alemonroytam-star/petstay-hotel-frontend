// Pagos de ejemplo del módulo Pagos (no hay base de datos).
// Cada pago trae sus "conceptos"; el subtotal, el IGV y el total se calculan con calcularTotales().

// Porcentaje de impuesto que se suma al subtotal (18 %).
const IGV = 0.18;

// Opciones del selector "Método de pago".
export const METODOS = ['Tarjeta Visa', 'Tarjeta Mastercard', 'Transferencia', 'Efectivo', 'Yape'];

// Convierte un número en pesos con puntos: 1091500 -> "$1.091.500"
export const moneda = (valor) => `$${valor.toLocaleString('es-CO')}`;

// Suma los conceptos de un pago y calcula el IGV y el total.
export function calcularTotales(pago) {
  const subtotal = pago.conceptos.reduce((suma, concepto) => suma + concepto.monto, 0);
  const igv = Math.round(subtotal * IGV);
  return { subtotal, igv, total: subtotal + igv };
}

export const pagos = [
  {
    id: 'PAG-001',
    mascota: 'Luna',
    especie: 'Perro',
    raza: 'Golden Retriever',
    propietario: 'Carlos Mendoza',
    reserva: 'RES-1024',
    habitacion: 'Suite Premium 101',
    fechaEmision: '16/08/2026',
    fechaVencimiento: '23/08/2026',
    metodo: 'Tarjeta Visa',
    estado: 'Pagado',
    conceptos: [
      { nombre: 'Hospedaje Suite Premium (2 noches x $120.000)', monto: 240000 },
      { nombre: 'Grooming y Baño', monto: 45000 },
      { nombre: 'Paseos Diarios (2 x $15.000)', monto: 30000 }
    ]
  },
  {
    id: 'PAG-002',
    mascota: 'Max',
    especie: 'Gato',
    raza: 'Siamés',
    propietario: 'Laura Gómez',
    reserva: 'RES-1025',
    habitacion: 'Habitación Estándar 204',
    fechaEmision: '16/08/2026',
    fechaVencimiento: '23/08/2026',
    metodo: 'Transferencia',
    estado: 'Pagado',
    conceptos: [
      { nombre: 'Hospedaje Habitación Estándar (3 noches x $50.000)', monto: 150000 },
      { nombre: 'Alimentación Premium (3 x $25.000)', monto: 75000 }
    ]
  },
  {
    id: 'PAG-003',
    mascota: 'Milo',
    especie: 'Perro',
    raza: 'Beagle',
    propietario: 'Andrés Rojas',
    reserva: 'RES-1026',
    habitacion: 'Suite Deluxe 103',
    fechaEmision: '18/08/2026',
    fechaVencimiento: '25/08/2026',
    metodo: 'Tarjeta Mastercard',
    estado: 'Pendiente',
    conceptos: [
      { nombre: 'Hospedaje Suite Deluxe (4 noches x $180.000)', monto: 720000 },
      { nombre: 'Grooming y Baño', monto: 45000 },
      { nombre: 'Paseos Diarios (4 x $15.000)', monto: 60000 },
      { nombre: 'Alimentación Premium (4 x $25.000)', monto: 100000 }
    ]
  },
  {
    id: 'PAG-004',
    mascota: 'Luna',
    especie: 'Perro',
    raza: 'Golden Retriever',
    propietario: 'Carlos Mendoza',
    reserva: 'RES-1027',
    habitacion: 'Suite Premium 101',
    fechaEmision: '19/08/2026',
    fechaVencimiento: '26/08/2026',
    metodo: 'Efectivo',
    estado: 'Pagado',
    conceptos: [{ nombre: 'Hospedaje Suite Premium (1 noche x $100.000)', monto: 100000 }]
  },
  {
    id: 'PAG-005',
    mascota: 'Max',
    especie: 'Gato',
    raza: 'Siamés',
    propietario: 'Laura Gómez',
    reserva: 'RES-1028',
    habitacion: 'Habitación Estándar 204',
    fechaEmision: '20/08/2026',
    fechaVencimiento: '27/08/2026',
    metodo: 'Yape',
    estado: 'Pendiente',
    conceptos: [
      { nombre: 'Grooming y Baño', monto: 45000 },
      { nombre: 'Paseos Diarios (1 x $15.000)', monto: 15000 }
    ]
  },
  {
    id: 'PAG-006',
    mascota: 'Milo',
    especie: 'Perro',
    raza: 'Beagle',
    propietario: 'Andrés Rojas',
    reserva: 'RES-1029',
    habitacion: 'Suite Deluxe 105',
    fechaEmision: '21/08/2026',
    fechaVencimiento: '28/08/2026',
    metodo: 'Tarjeta Visa',
    estado: 'Pagado',
    conceptos: [
      { nombre: 'Hospedaje Suite Deluxe (1 noche x $180.000)', monto: 180000 },
      { nombre: 'Servicio Veterinario', monto: 80000 }
    ]
  },
  {
    id: 'PAG-007',
    mascota: 'Luna',
    especie: 'Perro',
    raza: 'Golden Retriever',
    propietario: 'Carlos Mendoza',
    reserva: 'RES-1030',
    habitacion: 'Suite Premium 101',
    fechaEmision: '22/08/2026',
    fechaVencimiento: '29/08/2026',
    metodo: 'Transferencia',
    estado: 'Pendiente',
    conceptos: [
      { nombre: 'Hospedaje Suite Premium (1 noche x $120.000)', monto: 120000 },
      { nombre: 'Alimentación Premium (1 x $25.000)', monto: 25000 }
    ]
  }
];
