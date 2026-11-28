import Header from "../Header/Header"
import Footer from "../Footer/Footer"
import Principal from "../Secciones/Principal/Principal"
import { Outlet } from 'react-router-dom';
import FloatingCart from "../Secciones/FloatingCart/FloatingCart";

const Layout = () => {
  return (
    <>
            <Header titulo="TECHMARKET"/>
            <main>
              <Principal titulo="TECHMARKET" subtitulo="Encontrá todos los productos que necesitás"/>
              <Outlet/>
            </main>
            <FloatingCart />
            <Footer/>
    </>
  )
}

export default Layout