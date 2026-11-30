import styles from './ListadoCupones.module.css';

const ListadoCupones = ({ cupones, onEliminar }) => {
  if (!cupones || cupones.length === 0) {
    return <p className={styles.vacio}>No hay cupones disponibles.</p>;
  }

  return (
    <section className={styles.contenedor}>
      <h3 className={styles.subtitulo}>Listado de Cupones</h3>

      <ul className={styles.listadoCupones}>
        {cupones.map((cupon) => (
          <li key={cupon.id} className={styles.cuponItem}>
            <div className={styles.detallesBox}>
              <h4 className={styles.titulo}>{cupon?.titulo || cupon?.id || 'Sin título'}</h4>
              <p className={styles.codigo}>
                {cupon?.codigo || 'Sin código'}
              </p>
              <p className={styles.descuento}>
                {cupon?.descuento || 'Sin descuento'}
              </p>
            </div>

            <div className={styles.accionesBox}>
              <button
                type="button"
                className={`${styles.btnListado} ${styles.btnEliminar}`}
                onClick={() => onEliminar?.(cupon.id)}
              >
                Eliminar
              </button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default ListadoCupones;