import { Routes, Route } from 'react-router-dom';
import ListaMascotas from '../modules/mascotas/ListaMascotas';
import PerfilMascota from '../modules/mascotas/PerfilMascota';
import FormularioMascota from '../modules/mascotas/FormularioMascota';
import '../modules/mascotas/Mascotas.css';

// Módulo Mascotas: muestra una pantalla u otra según la dirección:
//   /mascotas              -> lista de mascotas
//   /mascotas/nueva        -> registrar nueva mascota
//   /mascotas/m1           -> perfil de la mascota
//   /mascotas/m1/editar    -> editar la mascota
export default function Mascotas() {
  return (
    <Routes>
      <Route index element={<ListaMascotas />} />
      <Route path="nueva" element={<FormularioMascota />} />
      <Route path=":id" element={<PerfilMascota />} />
      <Route path=":id/editar" element={<FormularioMascota />} />
    </Routes>
  );
}