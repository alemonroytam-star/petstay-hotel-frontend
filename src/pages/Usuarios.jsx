import { Routes, Route } from 'react-router-dom';
import ListaUsuarios from '../modules/usuarios/ListaUsuarios';
import FormularioUsuario from '../modules/usuarios/FormularioUsuario';
import '../modules/usuarios/Usuarios.css';

// Módulo Usuarios: muestra una pantalla u otra según la dirección:
//   /usuarios              -> lista de usuarios
//   /usuarios/nuevo        -> registrar nuevo usuario
//   /usuarios/u1/editar    -> editar el usuario
export default function Usuarios() {
  return (
    <Routes>
      <Route index element={<ListaUsuarios />} />
      <Route path="nuevo" element={<FormularioUsuario />} />
      <Route path=":id/editar" element={<FormularioUsuario />} />
    </Routes>
  );
}