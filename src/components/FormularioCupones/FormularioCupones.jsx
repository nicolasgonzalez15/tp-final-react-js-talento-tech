import { useEffect } from "react";
import styles from "./FormularioCupones.module.css";

function FormularioCupones({
    datosForm,
    manejarCambio,
    manejarEnvio
}) {
    
    return (
        <>
        <h3 className={styles.subtitulo}>
            Agregar nuevo cupón
        </h3>
        <form onSubmit={manejarEnvio} className={styles.formCupon}>

            <div className={styles.formItem}>
                <label htmlFor="id">ID:</label>
                <input
                    id="id"
                    type="text"
                    name="id"
                    value={datosForm.id}
                    onChange={manejarCambio}
                    placeholder="Ingrese un ID único"
                    required
                />
            </div>

            <div className={styles.formItem}>
                <label htmlFor="codigo">Código:</label>
                <input
                    id="codigo"
                    type="text"
                    name="codigo"
                    value={datosForm.codigo}
                    onChange={manejarCambio}
                    placeholder="Ingrese el código del cupón"
                    required
                />
            </div>

            <div className={styles.formItem}>
                <label htmlFor="descuento">Descuento:</label>
                <input
                    id="descuento"
                    type="number"
                    name="descuento"
                    value={datosForm.descuento}
                    onChange={manejarCambio}
                    placeholder="Ingrese el descuento del cupón"
                    min="0.01"
                    step="0.01"
                    required
                />
            </div>
            <button className={styles.botonPrimario} type="submit">
               Guardar cupón
            </button>

        </form>
        </>
    );
}

export default FormularioCupones;