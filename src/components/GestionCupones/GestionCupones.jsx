import styles from './GestionCupones.module.css';
import { useState, useEffect } from 'react';
import {
  readCupones,
  crearCupon,
  eliminarCupon
} from '../../services/cuponesServices';
import ListadoCupones from '../ListadoCupones/ListadoCupones';
import FormularioCupones from '../FormularioCupones/FormularioCupones';
import Cargando from '../Secciones/Cargando/Cargando';
import PaginaNoEncontrada from '../Secciones/PaginaNoEncontrada/PaginaNoEncontrada';

const estadoInicialForm = {
  id: '',
  codigo: '',
  descuento: '',
};

const GestionCupones = () => {
  const [datosForm, setDatosForm] = useState(estadoInicialForm);
  const [cupones, setCupones] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [enviando, setEnviando] = useState(false);

  useEffect(() => {
    const fetchCupones = async () => {
      setCargando(true);
      try {
        const data = await readCupones();
        setCupones(data);
      } catch (error) {
        setError(error);
      } finally {
        setCargando(false);
      }
    };
    fetchCupones();
  }, []);

  const manejarCambio = (e) => {
    const { name, value } = e.target;
    setDatosForm((prev) => ({ ...prev, [name]: value }));
  };

    const manejarEnvio = async (e) => {
        e.preventDefault();
        setEnviando(true);
        try {
            const nuevoCupon = await crearCupon(datosForm);
            if (nuevoCupon) {
            setCupones((prev) => [...prev, nuevoCupon]);
            }
            setDatosForm(estadoInicialForm);
        } catch (error) {
            setError(error);
        } finally {
            setEnviando(false);
        }
    };

const manejarEliminar = async (id) => {

    const confirmar = window.confirm(
        "¿Desea eliminar este cupón? Esta acción no se puede deshacer."
    );

    if (!confirmar) {
        return;
    }

    try {
        await eliminarCupon(id);

        setCupones((prev) =>
            prev.filter((cupon) => cupon.id !== id)
        );

        alert("Cupón eliminado correctamente.");

    } catch (error) {
        console.error(error);
        alert("No se pudo eliminar el cupón.");
    }
};


  if (cargando) return <Cargando />;
  if (error) return <PaginaNoEncontrada />;

  return (
    <div className={styles.gestionCupones}>
      <h2 className={styles.titulo}>Gestión de Cupones</h2>
      <FormularioCupones
        datosForm={datosForm}
        manejarCambio={manejarCambio}
        manejarEnvio={manejarEnvio}
      />
      <ListadoCupones
        cupones={cupones}
        onEliminar={manejarEliminar}
      />
    </div>
  );
};

export default GestionCupones;