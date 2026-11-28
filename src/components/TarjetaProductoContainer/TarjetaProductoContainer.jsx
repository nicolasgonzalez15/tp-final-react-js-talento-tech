import TarjetaProductoList from '../TarjetaProductoList/TarjetaProductoList'
import PaginaNoEncontrada from '../Secciones/PaginaNoEncontrada/PaginaNoEncontrada'
import Cargando from '../Secciones/Cargando/Cargando'
import { useState,useEffect } from 'react'
import { readProductos } from '../../services/productosServices'

const TarjetaProductoContainer = () => {

  const [productos, setProductos] = useState([]);
  const [error, setError] = useState(null);
  const [cargando, setCargando] = useState(true);
 
  useEffect(() => {
    readProductos()
    .then((datos) => setProductos(datos))
      .catch((error) => {
        setError(error.message);
      })
      .finally(() => {
        setCargando(false);
      });
  }, []);

  if (cargando) {
    return <Cargando />;
  }

  if (error) {
    return (
        <>
            <PaginaNoEncontrada
                codError={error.codError}
                tituloError={error.tituloError}
                msjError={error.msjError}
            />
        </>
    );
  }

  return (
    <>
    <TarjetaProductoList productos={productos} />
    </>
  )
}

export default TarjetaProductoContainer