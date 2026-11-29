import { useState,useEffect } from "react"
import TarjetaContactoList from "../TarjetaContactoList/TarjetaContactoList"
import { readContactos } from "../../../../services/contactosServices";
import PaginaNoEncontrada from "../../PaginaNoEncontrada/PaginaNoEncontrada";
import Cargando from "../../Cargando/Cargando";

const TarjetaContactoContainer = () => {

    const [contactos, setContactos] = useState([]);
    const [error, setError] = useState(null);
    const [cargando, setCargando] = useState(true);

    useEffect(() => {
        readContactos()
        .then((datos) => setContactos(datos))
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
        <TarjetaContactoList contactos={contactos}/>
    </>
  )
}

export default TarjetaContactoContainer