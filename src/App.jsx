import Layout from './components/Layout/Layout'
import './App.css'
import TarjetaProductoContainer from './components/TarjetaProductoContainer/TarjetaProductoContainer';
import FormularioContainer from './components/FormularioABMProducto/FormularioContainer/FormularioContainer';
import TarjetaContactoContainer from './components/Secciones/Contactos/TarjetaContactoContainer/TarjetaContactoContainer';
import { Routes, Route } from 'react-router-dom';
import Inicio from './components/Secciones/Inicio/Inicio';
import PaginaNoEncontrada from './components/Secciones/PaginaNoEncontrada/PaginaNoEncontrada';
import DetalleProducto from './components/DetalleProducto/DetalleProducto';
import FormularioContacto from './components/FormularioContacto/FormularioContacto';
import Cart from './components/Cart/Cart';
import Gestion from './components/Gestion/Gestion';
import GestionCupones from './components/GestionCupones/GestionCupones';
import Login from './components/Login/Login';
import ProtectedRoute from './components/ProtectedRoute/ProtectedRoute';

function App() {

  return (

    <Routes>
      <Route element={<Layout/>}>
        <Route path="/" element={<Inicio />} />
        <Route path="/productos" element={<TarjetaProductoContainer />} />
        <Route path="/nuevo" element={<FormularioContainer />} />
        <Route
          path="/gestion"
          element={
            <ProtectedRoute rolesPermitidos={["admin"]}>
              <Gestion />
            </ProtectedRoute>
          }
        />
        <Route
          path="/cupones"
          element={
            <ProtectedRoute rolesPermitidos={["admin"]}>
              <GestionCupones />
            </ProtectedRoute>
          }
        />
        <Route path="/contacto" element={<FormularioContacto />} />
        <Route path="/nosotros" element={<TarjetaContactoContainer />} />
        <Route path="/productos/:id" element={<DetalleProducto />} />
        <Route path="/login" element={<Login />} />
        <Route path="/carrito" element={<Cart />} />
        <Route path="*" element={<PaginaNoEncontrada />} />
      </Route>
    </Routes>
  )
}

export default App
