import { Users, Scissors, Footprints, Stethoscope, Utensils } from 'lucide-react';

// Servicios de ejemplo del módulo Servicios (no hay base de datos).
// "icono" es el componente de lucide-react que se dibuja en cada tarjeta.
// "incluye" es texto de ejemplo para la pantalla de detalles.
export const servicios = [
  {
    id: 's1',
    nombre: 'Guardería',
    descripcion: 'Cuidado diario supervisado con actividades recreativas y socialización.',
    precio: '$35.000 / día',
    icono: Users,
    incluye: [
      'Cuidado supervisado durante todo el día',
      'Juegos y actividades recreativas',
      'Socialización con otras mascotas'
    ]
  },
  {
    id: 's2',
    nombre: 'Grooming y Baño',
    descripcion: 'Baño completo, corte de pelo, limpieza de oídos y uñas.',
    precio: '$45.000 / sesión',
    icono: Scissors,
    incluye: [
      'Baño completo con shampoo especial',
      'Corte de pelo y de uñas',
      'Limpieza de oídos'
    ]
  },
  {
    id: 's3',
    nombre: 'Paseos',
    descripcion: 'Paseos diarios al aire libre en áreas seguras y supervisadas.',
    precio: '$15.000 / paseo',
    icono: Footprints,
    incluye: [
      'Recorridos en áreas seguras',
      'Supervisión de un cuidador',
      'Agua y descanso durante el paseo'
    ]
  },
  {
    id: 's4',
    nombre: 'Servicio Veterinario',
    descripcion: 'Atención médica preventiva y de emergencia 24/7.',
    precio: '$80.000 / consulta',
    icono: Stethoscope,
    incluye: [
      'Consulta médica preventiva',
      'Atención de emergencias las 24 horas',
      'Seguimiento de vacunas y medicación'
    ]
  },
  {
    id: 's5',
    nombre: 'Alimentación Especial',
    descripcion: 'Dietas personalizadas según las necesidades de cada mascota.',
    precio: '$25.000 / día',
    icono: Utensils,
    incluye: [
      'Dieta personalizada para cada mascota',
      'Respeto de alergias y restricciones',
      'Porciones y horarios definidos'
    ]
  }
];
