import logoPetstay from '../assets/logo-petstay.png';
import { NavLink, Outlet } from 'react-router-dom';
import {
  PawPrint,
  House,
  Users,
  Dog,
  BedDouble,
  CalendarDays,
  Sparkles,
  Wallet
} from 'lucide-react';

// Opciones de navegación de la plataforma.
const menu = [
  { nombre: 'Inicio', ruta: '/', icono: House },
  { nombre: 'Usuarios', ruta: '/usuarios', icono: Users },
  { nombre: 'Mascotas', ruta: '/mascotas', icono: Dog },
  { nombre: 'Habitaciones', ruta: '/habitaciones', icono: BedDouble },
  { nombre: 'Reservas', ruta: '/reservas', icono: CalendarDays },
  { nombre: 'Servicios', ruta: '/servicios', icono: Sparkles },
  { nombre: 'Pagos', ruta: '/pagos', icono: Wallet }
];

// Estructura visual compartida por todos los módulos.
function MainLayout() {
  return (
    <div className="app-layout">
      <aside className="sidebar">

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

        <p className="menu-label">EXPLORAR</p>

        <nav className="navigation">
          {menu.map(({ nombre, ruta, icono: Icono }) => (
            <NavLink
              key={ruta}
              to={ruta}
              end={ruta === '/'}
              className={({ isActive }) =>
                `nav-link ${isActive ? 'active' : ''}`
              }
            >
              <Icono size={21} />
              <span>{nombre}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <PawPrint size={22} />
          <p>Un segundo hogar para cada mascota.</p>
        </div>

      </aside>

      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}

export default MainLayout;
