import { useState, useEffect } from 'react';
import logoPetstay from '../assets/logo-petstay.png';
import { NavLink, Outlet, Link, useLocation } from 'react-router-dom';
import {
  PawPrint,
  House,
  Users,
  Dog,
  BedDouble,
  CalendarDays,
  Sparkles,
  Wallet,
  Camera,
  Gamepad2,
  Heart,
  ChevronRight
} from 'lucide-react';

// Navegacion administrativa del hotel.
const menu = [
  { nombre: 'Usuarios', ruta: '/usuarios', icono: Users, color: '#a8d9e8' },
  { nombre: 'Mascotas', ruta: '/mascotas', icono: Dog, color: '#f4cf75' },
  { nombre: 'Habitaciones', ruta: '/habitaciones', icono: BedDouble, color: '#b5dfbd' },
  { nombre: 'Reservas', ruta: '/reservas', icono: CalendarDays, color: '#f4b69f' },
  { nombre: 'Servicios', ruta: '/servicios', icono: Sparkles, color: '#e1c7f1' },
  { nombre: 'Pagos', ruta: '/pagos', icono: Wallet, color: '#f4cf75' }
];

const frases = [
  'El amor tiene cuatro patas.',
  'Cada patita deja una huella en el corazón.',
  'Más aventuras, más colitas felices.',
  'Su felicidad es nuestra mejor recompensa.',
  'Un segundo hogar para cada mascota.'
];

function MainLayout() {
  const [frase, setFrase] = useState(0);
  const location = useLocation();

  // Mensajes rotativos de bienvenida.
  useEffect(() => {
    const reloj = setInterval(() => {
      setFrase(prev => (prev + 1) % frases.length);
    }, 6500);

    return () => clearInterval(reloj);
  }, []);

  // Navegacion hacia las secciones de Inicio.
  useEffect(() => {
    if (location.pathname !== '/') return;

    if (!location.hash) {
      window.scrollTo({ top: 0 });
      return;
    }

    const tarea = setTimeout(() => {
      const elemento = document.getElementById(
        location.hash.slice(1)
      );

      elemento?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }, 150);

    return () => clearTimeout(tarea);
  }, [location.pathname, location.hash, location.key]);

  return (
    <div className="app-layout">
      <aside className="sidebar sidebar-petstay">

        <div className="brand">
          <div className="brand-icon">
            <img
              src={logoPetstay}
              alt="Logo PetStay Hotel"
              className="brand-logo"
            />
          </div>
          <div>
            <h2>PetStay</h2>
            <span>HOTEL & RESORT</span>
          </div>
        </div>

        <div className="sidebar-bienvenida">
          <div className="sidebar-huellita">
            <PawPrint size={22} />
          </div>
          <strong>¡Bienvenido!</strong>
          <p>Hoy es un buen día para mover la colita.</p>
        </div>

        <nav className="navigation" aria-label="Menú principal">

          <p className="menu-label">DESCUBRE PETSTAY</p>

          <Link
            to="/"
            className={`nav-link ${
              location.pathname === '/' && !location.hash
                ? 'active' : ''
            }`}
          >
            <House size={21} style={{color:'#f4cf91'}} />
            <span>Inicio</span>
            <ChevronRight size={15} className="nav-flecha" />
          </Link>

          <Link
            to="/#album-petstay"
            className={`nav-link ${
              location.hash === '#album-petstay'
                ? 'active' : ''
            }`}
          >
            <Camera size={21} style={{color:'#f4b69f'}} />
            <span>Álbum de recuerdos</span>
            <ChevronRight size={15} className="nav-flecha" />
          </Link>

          <Link
            to="/#juegos-petstay"
            className={`nav-link ${
              location.hash === '#juegos-petstay'
                ? 'active' : ''
            }`}
          >
            <Gamepad2 size={21} style={{color:'#b8d9ef'}} />
            <span>Fun Zone</span>
            <ChevronRight size={15} className="nav-flecha" />
          </Link>

          <div className="sidebar-separador" />

          <p className="menu-label">GESTIÓN DEL HOTEL</p>

          {menu.map(({ nombre, ruta, icono: Icono, color }) => (
            <NavLink
              key={ruta}
              to={ruta}
              className={({ isActive }) =>
                `nav-link ${isActive ? 'active' : ''}`
              }
            >
              <Icono size={21} style={{color}} />
              <span>{nombre}</span>
              <ChevronRight size={15} className="nav-flecha" />
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-foto">
            <img
              src="/recuerdos/perrito.jpg"
              alt="Perrito feliz"
            />
            <span><Heart size={14} fill="currentColor" /></span>
          </div>

          <div className="sidebar-frase">
            <strong>Huellitas de felicidad</strong>
            <p key={frase}>{frases[frase]}</p>

            <div className="sidebar-puntos">
              {frases.map((texto, i) => (
                <button
                  key={texto}
                  type="button"
                  className={frase === i ? 'activo' : ''}
                  aria-label={`Mostrar frase ${i + 1}`}
                  aria-pressed={frase === i}
                  onClick={() => setFrase(i)}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="sidebar-amor">
          Hecho con amor <Heart size={13} fill="currentColor" />
        </div>

      </aside>

      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}

export default MainLayout;
