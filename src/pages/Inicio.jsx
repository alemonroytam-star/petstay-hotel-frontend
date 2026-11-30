import PetStayJuegos from '../components/PetStayJuegos';

import { motion } from 'motion/react';
import {
  PawPrint,
  BedDouble,
  CalendarDays,
  Sparkles,
  ArrowRight
} from 'lucide-react';

import { Link } from 'react-router-dom';
import '../styles/Inicio.css';
import HotelScene from '../three/HotelScene';
import ExperienciaPetStay from '../components/ExperienciaPetStay';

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

      {/* Bienvenida */}
      <motion.div
        className="inicio-hero hero-ampliado"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <div className="hero-contenido">
          <span className="hero-etiqueta">
            PETSTAY HOTEL & RESORT
          </span>

          <h1>
            Sus vacaciones, tu tranquilidad.
          </h1>

          <p>
            Un mundo de aventuras, amor y patitas felices. Porque quienes llenan nuestra vida de alegria tambien merecen unas vacaciones inolvidables.
          </p>

          <Link to="/reservas" className="hero-boton">
            Explorar reservas
            <ArrowRight size={20} />
          </Link>
        </div>
      </motion.div>

      {/* Experiencia interactiva del hotel */}
      <motion.section
        className="hotel-explorador"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <div className="hotel-encabezado">
          <span className="hotel-etiqueta">
            EXPERIENCIA INTERACTIVA 3D
          </span>

          <h2>Explora nuestro hotel</h2>

          <p>
            Descubre cada espacio diseñado para el
            descanso, cuidado y diversión de las mascotas.
          </p>
        </div>

        <div className="hotel-visor">
          <HotelScene />
        </div>

        <div className="hotel-instrucciones">
          <span>🖱️ Arrastra para girar</span>
          <span>🔍 Desplaza para acercarte</span>
          <span>🐾 Selecciona un área</span>
        </div>
      </motion.section>

      {/* Accesos a los módulos */}
      <div className="inicio-seccion">
        <h2>Explora PetStay</h2>
        <p>Todo lo que necesitas, en un solo lugar.</p>
      </div>

      <div className="inicio-tarjetas">
        {accesos.map(
          ({ titulo, descripcion, icono: Icono, ruta }, index) => (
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
          )
        )}
      </div>

    <ExperienciaPetStay />
      <PetStayJuegos />
    </section>
  );
}


