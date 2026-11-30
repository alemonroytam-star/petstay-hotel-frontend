import { BrowserRouter, Routes, Route } from 'react-router-dom';

import MainLayout from './layouts/MainLayout';
import Inicio from './pages/Inicio';
import Usuarios from './pages/Usuarios';
import Mascotas from './pages/Mascotas';
import Habitaciones from './pages/Habitaciones';
import Reservas from './pages/Reservas';
import Servicios from './pages/Servicios';
import Pagos from './pages/Pagos';

import './App.css';

// Configuración de las rutas principales de PetStay Hotel.
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Inicio />} />
          {/* El "/*" permite que cada módulo tenga sus propias subpáginas */}
          <Route path="usuarios/*" element={<Usuarios />} />
          <Route path="mascotas/*" element={<Mascotas />} />
          <Route path="habitaciones" element={<Habitaciones />} />
          <Route path="reservas" element={<Reservas />} />
          <Route path="servicios/*" element={<Servicios />} />
          <Route path="pagos/*" element={<Pagos />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;