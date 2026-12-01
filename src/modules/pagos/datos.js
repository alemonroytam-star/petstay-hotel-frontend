// Pagos de ejemplo del módulo Pagos (no hay base de datos).
// Cada pago trae sus "conceptos"; el subtotal, el IGV y el total se calculan con calcularTotales().

// Porcentaje de impuesto que se suma al subtotal (18 %).
const IGV = 0;

// Opciones del selector "Método de pago".
export const METODOS = ['Tarjeta Visa', 'Tarjeta Mastercard', 'Transferencia', 'Efectivo', 'Nequi', 'Daviplata'];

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
    metodo: 'Nequi',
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


function leerLocal(clave, inicial = []) {
  try {
    const datos = JSON.parse(localStorage.getItem(clave));
    return Array.isArray(datos) ? datos : inicial;
  } catch {
    return inicial;
  }
}

export function obtenerReservas() {
  return leerLocal('petstay-reservas-v1');
}

export function obtenerPagos() {
  const guardados = leerLocal('petstay-pagos-v1', pagos);
  const adicionales = leerLocal('petstay-servicios-v1');
  const mascotas = leerLocal('petstay-mascotas-v1');
  const habitaciones = leerLocal('petstay-habitaciones-v1');

  const tarifas = {
    'CAN-001': 80000,
    'CAN-002': 40000,
    'CAN-003': 65000,
    'FEL-001': 60000,
    'FEL-002': 35000,
    'FEL-003': 75000
  };

  const generados = obtenerReservas()
    .filter(r => r.estado !== 'Cancelada')
    .map(r => {
      const codigo = r.codigo ?? r.id;
      const id = `PAG-${codigo}`;
      const anterior = guardados.find(p => p.id === id);

      if (anterior?.estado === 'Pagado') return anterior;

      const mascota = mascotas.find(m => m.id === r.mascotaId);
      const habitacion = habitaciones.find(h =>
        h.codigo === r.habitacionCodigo || h.nombre === r.habitacion
      );

      const iso = f => String(f ?? '').includes('/')
        ? f.split('/').reverse().join('-')
        : f;

      const noches = Number(r.noches) ||
        Math.max(0, (Date.parse(iso(r.salida)) - Date.parse(iso(r.ingreso))) / 86400000) || 0;

      const tarifa = Number(r.precioNoche ?? habitacion?.precio ??
        tarifas[r.habitacionCodigo] ?? 0);

      const hospedaje = Number(r.total ?? noches * tarifa);

      return {
        id,
        reserva: codigo,
        mascota: r.mascota,
        propietario: r.propietario,
        especie: mascota?.especie ?? 'Mascota',
        raza: mascota?.raza ?? 'Sin especificar',
        habitacion: r.habitacion,
        fechaEmision: r.ingreso,
        fechaVencimiento: r.salida,
        metodo: 'Por definir',
        estado: 'Pendiente',
        conceptos: [
          {nombre: `Hospedaje (${noches} noches)`, monto: hospedaje},
          ...adicionales
            .filter(s => s.reserva === codigo)
            .map(s => ({
              nombre: `${s.nombre} (${s.cantidad})`,
              monto: s.precio * s.cantidad
            }))
        ]
      };
    });

  return [
    ...generados,
    ...guardados.filter(p => !generados.some(g => g.id === p.id))
  ];
}

export function registrarPago(id, metodo, referencia, notas) {
  const fechaPago = new Date().toLocaleDateString('es-CO');

  const actualizados = obtenerPagos().map(p =>
    p.id === id && p.estado === 'Pendiente'
      ? {...p, estado:'Pagado', metodo, referencia, notas, fechaPago}
      : p
  );

  localStorage.setItem('petstay-pagos-v1', JSON.stringify(actualizados));
}

export function asignarServicio(reserva, servicio, cantidad) {
  const pago = obtenerPagos().find(p => p.reserva === reserva);

  if (pago?.estado === 'Pagado') {
    throw new Error('Esta reserva ya fue pagada.');
  }

  const registro = obtenerReservas().find(r =>
    (r.codigo ?? r.id) === reserva && r.estado !== 'Cancelada'
  );

  if (!registro || !Number.isInteger(cantidad) || cantidad < 1) {
    throw new Error('Selecciona una reserva y una cantidad valida.');
  }

  const precio = Number(servicio.precio.split('/')[0].replace(/\D/g, ''));

  const actuales = leerLocal('petstay-servicios-v1');
  const existente = actuales.find(s =>
    s.reserva === reserva && s.servicioId === servicio.id
  );

  const nuevos = existente
    ? actuales.map(s => s === existente
        ? {...s, cantidad: s.cantidad + cantidad}
        : s)
    : [...actuales, {
        id: crypto.randomUUID(),
        reserva,
        servicioId: servicio.id,
        nombre: servicio.nombre,
        precio,
        cantidad
      }];

  localStorage.setItem('petstay-servicios-v1', JSON.stringify(nuevos));
}
