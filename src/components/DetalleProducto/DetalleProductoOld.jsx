import { useState,useEffect } from 'react';
import { useParams } from 'react-router-dom';
import styles from '../DetalleProducto/DetalleProducto.module.css';
import PaginaNoEncontrada from '../Secciones/PaginaNoEncontrada/PaginaNoEncontrada';
import { Link } from 'react-router-dom';
import Cargando from '../Secciones/Cargando/Cargando';

const DetalleProducto = () => {

  const {id} = useParams();
  const [producto, setProducto] = useState(null);
  const [error, setError] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const obtenerProducto = async () => {
      try {
        const response = await fetch('/data/productos.json');
        if (!response.ok) {
          throw new Error('Error al obtener el producto');
        }
        const data = await response.json();
        const productoEncontrado = data.find((p) => p.id === parseInt(id));
        if (!productoEncontrado) {
          throw new Error('Producto no encontrado');
        }
        setProducto(productoEncontrado);
      } catch (error) {
        setError(error.message);
      } finally {
        setCargando(false);
      }
    };

    obtenerProducto();
  }, [id]);

    if (cargando) {
    return (
      <>
        <Cargando />
      </>
    );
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
<div className={styles.page}>

      <Link to="/productos" className={styles.btnReturn}>
        Volver a Catálogo
      </Link>

      <div className={styles.detailLayout}>
        <div className={styles.detailCover}>
          {producto?.imagen ? (
            <img src={producto?.imagen} alt={producto?.nombre} />
          ) : (
            <div className={styles.coverPlaceholder}>
              <span>{producto?.nombre ? producto.nombre.charAt(0) : "?"}</span>
            </div>
          )}
        </div>

        <div className={styles.detailInfo}>
          <h2 className={styles.detailTitle}>Detalles del Producto</h2>

          <div className={styles.detailSection}>
            <h3>Nombre</h3>
            <div className={styles.detailDimensions}>
              <p>
                {producto?.nombre ?? "?"}
              </p>
            </div>
          </div>

          <div className={styles.detailSection}>
            <h3>Tipo</h3>
            <div className={styles.detailDimensions}>
              <p>
                {producto?.tipo ?? "?"}
              </p>
            </div>
          </div>

          <div className={styles.detailSection}>
            <h3>Precio</h3>
            <div className={styles.detailDimensions}>
              <p>
                {(producto?.precioOferta && producto.precioOferta < producto.precio) ? (
                  <span className={styles.precioOferta}>${producto.precioOferta.toLocaleString("es-AR")}</span>
                ) : (
                  <span>${producto.precio.toLocaleString("es-AR")}</span>
                )}
              </p>
            </div>
          </div>

        <div className={styles.detailSection}>
            <h3>Detalles</h3>
            <div className={styles.detailDimensions}>
              <p>
                {producto?.descripcion ?? "?"}
              </p>
            </div>
          </div>
          </div>
      </div>

</div>
    </>
  )
}

export default DetalleProducto