
import { motion } from 'motion/react';
import { PawPrint, BedDouble, CalendarDays, Sparkles, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import '../styles/Inicio.css';
import HotelScene from '../three/HotelScene';

export default function Inicio() {
  const accesos = [
    {
      titulo: 'Mascotas',
      descripcion: 'Conoce a nuestros huéspedes.',
      icono: PawPrint,
      ruta: '/mascotas'
    },
    {
      titulo: 'Habitaciones',
      descripcion: 'Explora nuestros espacios.',
      icono: BedDouble,
      ruta: '/habitaciones'
    },
    {
      titulo: 'Reservas',
      descripcion: 'Organiza las próximas estancias.',
      icono: CalendarDays,
      ruta: '/reservas'
    },
    {
      titulo: 'Servicios',
      descripcion: 'Bienestar, cuidado y diversión.',
      icono: Sparkles,
      ruta: '/servicios'
    }
  ];

  return (
    <section className="petstay-inicio">

      <motion.div
        className="inicio-hero"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <div className="hero-contenido">
          <span className="hero-etiqueta">
            PETSTAY HOTEL & RESORT
          </span>

          <h1>Un mundo de bienestar para cada mascota.</h1>

          <p>
            Descubre una nueva experiencia de alojamiento,
            cuidado y diversión para quienes hacen
            especial nuestra vida.
          </p>

          <Link to="/reservas" className="hero-boton">
            Explorar reservas
            <ArrowRight size={20} />
          </Link>
        </div>

        <div className="hero-escena">
  <HotelScene />
</div>
      </motion.div>

      <div className="inicio-seccion">
        <h2>Explora PetStay</h2>
        <p>Todo lo que necesitas, en un solo lugar.</p>
      </div>

      <div className="inicio-tarjetas">
        {accesos.map(({ titulo, descripcion, icono: Icono, ruta }, index) => (
          <motion.div
            key={titulo}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.12 }}
            whileHover={{ y: -6 }}
          >
            <Link to={ruta} className="inicio-tarjeta">
              <div className="tarjeta-icono">
                <Icono size={28} />
              </div>
              <h3>{titulo}</h3>
              <p>{descripcion}</p>
              <ArrowRight size={18} />
            </Link>
          </motion.div>
        ))}
      </div>

    </section>
  );
}
