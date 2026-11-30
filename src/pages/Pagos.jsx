import { Routes, Route } from 'react-router-dom';
import ListaPagos from '../modules/pagos/ListaPagos.jsx';
import DetallePago from '../modules/pagos/DetallePago';
import '../modules/pagos/Pagos.css';

// Módulo Pagos: muestra una pantalla u otra según la dirección:
//   /pagos             -> historial de pagos
//   /pagos/PAG-003     -> detalle del pago
export default function Pagos() {
  return (
    <Routes>
      <Route index element={<ListaPagos />} />
      <Route path=":id" element={<DetallePago />} />
    </Routes>
  );
}