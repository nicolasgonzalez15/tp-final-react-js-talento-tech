import styles from './Gestion.module.css';
import { useState,useEffect } from 'react'
import { readProductos } from '../../services/productosServices';
import TarjetaProductoList from '../TarjetaProductoList/TarjetaProductoList';
import ListadoProductos from '../ListadoProductos/ListadoProductos';

const Gestion = () => {
    const [productos,setProductos] = useState([]);
    const [cargando,setCargando] = useState(true);
    const [error,setError] = useState(null);

    useEffect(()=>{
        const cargarProductos = async () =>{
            try{
                const datos = await readProductos();
                setProductos(datos);
            }catch(error){
                setError(error);
            }finally{
                setCargando(false); 
            }
        }
        cargarProductos();
    },[]);



  return (
    <div>
        {cargando && <p>Cargando productos...</p>}
        {error && <p>Error al cargar productos: {error.message}</p>}
        {!cargando && !error && (
            <>
            <section className={styles.gestionContainer}>
                <h2 className={styles.titulo}>Gestión de Productos</h2>
                <ListadoProductos productos={productos} />
            </section>
            </>
        )}
    </div>
  )
}

export default Gestion