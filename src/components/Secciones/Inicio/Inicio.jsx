import styles from './Inicio.module.css'
import { Link } from 'react-router-dom';
import TarjetaProductoContainer from '../../TarjetaProductoContainer/TarjetaProductoContainer';
import TarjetaProductoList from '../../TarjetaProductoList/TarjetaProductoList';
import { useState, useEffect } from 'react';
import {collection, getDocs} from 'firebase/firestore'
import {db} from '../../../firestore/config'

const Inicio = () => {

    const [productos, setProductos] = useState([]);
    const [error, setError] = useState(null);
    const [cargando, setCargando] = useState(true);
   
  useEffect(() => {
    const productosDB = collection(db,"productos");

      getDocs(productosDB).then((resp)=>{

        setProductos(resp.docs.map(doc => {
          
          return {...doc.data(),id:doc.id}}))
      })

      .catch((error) => {
        setError(error.message);
      })
      .finally(() => {
        setCargando(false);
      });
  }, []);

  const productosDestacados = productos.filter(producto => producto.destacado === true);

  return (
    <div className={styles.inicioContainer}>
      {/* Sección de Bienvenida */}
      <section className={styles.inicioHero}>
        <div className={styles.inicioHeroContent}>
          <h1>¡Bienvenidos a Nuestra Tienda!</h1>
          <p>Descubrí las últimas novedades y los mejores productos seleccionados para vos.</p>
          <div className={styles.inicioHeroLinks}>
            <Link to="/productos" className={styles.btnMain}>Ver Catálogo</Link>
            <Link to="/nuevo" className={styles.btnOutline}>Alta Producto</Link>
            <Link to="/contacto" className={styles.btnOutline}>Contacto</Link>
          </div>
        </div>
      </section>

      {/* Sección de Productos Destacados */}
      <section className={styles.inicioDestacados}>
        <div className={styles.sectionTitle}>
          <span className={styles.destacadoTag}>⭐ Destacados</span>
          <h2>Nuestros Productos</h2>
        </div>
        
        {/* Reutiliza el componente del catálogo */}
        <TarjetaProductoList productos={productosDestacados} />
      </section>
    </div>
  );
};

export default Inicio