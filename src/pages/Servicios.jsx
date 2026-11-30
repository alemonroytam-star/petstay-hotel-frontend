import { Routes, Route } from 'react-router-dom';
import ListaServicios from '../modules/servicios/ListaServicios';
import DetalleServicio from '../modules/servicios/DetalleServicio';
import '../modules/servicios/Servicios.css';

// Módulo Servicios donde muestra una pantalla u otra según la dirección:
//   /servicios        -> lista de servicios
//   /servicios/s1     -> detalles del servicio
export default function Servicios() {
  return (
    <Routes>
      <Route index element={<ListaServicios />} />
      <Route path=":id" element={<DetalleServicio />} />
    </Routes>
  );
}