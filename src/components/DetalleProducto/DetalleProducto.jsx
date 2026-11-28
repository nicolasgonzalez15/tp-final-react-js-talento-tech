import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import styles from "../DetalleProducto/DetalleProducto.module.css";
import PaginaNoEncontrada from "../Secciones/PaginaNoEncontrada/PaginaNoEncontrada";
import Cargando from "../Secciones/Cargando/Cargando";
import { readProductoById } from "../../services/productosServices";

const DetalleProducto = () => {
  const { id } = useParams();
  const [producto, setProducto] = useState(null);
  const [error, setError] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    let activo = true;

    const obtenerProducto = async () => {
      setCargando(true);
      setError(null);
      setProducto(null);

      try {
        const data = await readProductoById(id);
        if (!activo) return;

        if (!data) {
          setError({
            codError: 404,
            tituloError: "Producto no encontrado",
            msjError: "El producto que buscás no existe o fue eliminado.",
          });
          return;
        }

        setProducto(data);
      } catch (err) {
        if (!activo) return;
        setError({
          codError: 500,
          tituloError: "Error al cargar el producto",
          msjError: err?.message || "Ocurrió un error inesperado.",
        });
      } finally {
        if (activo) {
          setCargando(false);
        }
      }
    };

    obtenerProducto();

    return () => {
      activo = false;
    };
  }, [id]);

  if (cargando) {
    return <Cargando />;
  }

  if (error) {
    return (
      <PaginaNoEncontrada
        codError={error.codError}
        tituloError={error.tituloError}
        msjError={error.msjError}
      />
    );
  }

  const precioMostrado =
    producto?.precioOferta != null &&
    producto?.precio != null &&
    producto.precioOferta < producto.precio
      ? producto.precioOferta
      : producto?.precio;

  return (
    <div className={styles.page}>
      <Link to="/productos" className={styles.btnReturn}>
        ← Volver a Catálogo
      </Link>

      <div className={styles.detailLayout}>
        <div className={styles.detailCover}>
          {producto?.imagen ? (
            <img src={producto.imagen} alt={producto?.nombre ?? "Producto"} />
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
              <p>{producto?.nombre ?? "?"}</p>
            </div>
          </div>

          <div className={styles.detailSection}>
            <h3>Tipo</h3>
            <div className={styles.detailDimensions}>
              <p>{producto?.tipo ?? "?"}</p>
            </div>
          </div>

          <div className={styles.detailSection}>
            <h3>Precio</h3>
            <div className={styles.detailDimensions}>
              <p>
                {precioMostrado != null ? (
                  <span
                    className={
                      precioMostrado === producto?.precioOferta
                        ? styles.precioOferta
                        : undefined
                    }
                  >
                    ${precioMostrado.toLocaleString("es-AR")}
                  </span>
                ) : (
                  "?"
                )}
              </p>
            </div>
          </div>

          <div className={styles.detailSection}>
            <h3>Detalles</h3>
            <div className={styles.detailDimensions}>
              <p>{producto?.descripcion ?? "?"}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetalleProducto;