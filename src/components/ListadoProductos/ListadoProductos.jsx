import styles from './ListadoProductos.module.css';

const ListadoProductos = ({ productos, onEditar, onEliminar }) => {
  if (!productos || productos.length === 0) {
    return <p className={styles.vacio}>No hay productos disponibles.</p>;
  }

  return (
    <section className={styles.contenedor}>
      <h3 className={styles.subtitulo}>Listado de Productos</h3>

      <ul className={styles.listadoProductos}>
        {productos.map((producto) => {
          const precioLista =
            producto?.precio != null
              ? `$${Number(producto.precio).toLocaleString('es-AR')}`
              : 'No disponible';

          const precioOferta =
            producto?.precioOferta != null && producto.precioOferta !== ''
              ? `$${Number(producto.precioOferta).toLocaleString('es-AR')}`
              : 'No disponible';

          return (
            <li key={producto.id} className={styles.productoItem}>
              <div className={styles.imagenBox}>
                {producto?.imagen ? (
                  <img
                    src={producto.imagen}
                    alt={producto?.nombre || 'Producto'}
                    className={styles.imagen}
                  />
                ) : (
                  <div className={styles.sinImagen}>
                    <span>Sin imagen</span>
                  </div>
                )}
              </div>

              <div className={styles.detallesBox}>
                <h4 className={styles.nombre}>
                  {producto?.nombre || 'Sin nombre'}
                </h4>

                <dl className={styles.listaDatos}>
                  <div className={styles.datoFila}>
                    <dt>Tipo:</dt>
                    <dd>{producto?.tipo || '—'}</dd>
                  </div>

                  <div className={styles.datoFila}>
                    <dt>Precio Lista:</dt>
                    <dd className={styles.precioLista}>{precioLista}</dd>
                  </div>

                  <div className={styles.datoFila}>
                    <dt>Precio Oferta:</dt>
                    <dd
                      className={
                        precioOferta !== 'No disponible'
                          ? styles.precioOferta
                          : styles.noDisponible
                      }
                    >
                      {precioOferta}
                    </dd>
                  </div>

                  <div className={styles.datoFila}>
                    <dt>Stock:</dt>
                    <dd>{producto?.stock ?? 0}</dd>
                  </div>
                </dl>

                <div className={styles.accionesBox}>
                  <button
                    type="button"
                    className={`${styles.btnListado} ${styles.btnEditar}`}
                    onClick={() => onEditar?.(producto)}
                  >
                    Editar
                  </button>
                  <button
                    type="button"
                    className={`${styles.btnListado} ${styles.btnEliminar}`}
                    onClick={() => onEliminar?.(producto.id)}
                  >
                    Eliminar
                  </button>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default ListadoProductos;