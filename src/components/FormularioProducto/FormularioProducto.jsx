import { useEffect } from "react";
import styles from "./FormularioProducto.module.css";

function FormularioProducto({
    datosForm,
    manejarCambio,
    manejarEnvio,
    manejarCambioImagen,
    modoEdicion = false,
    onCancelar
}) {
    
    return (
        <>
        <h3 className={styles.subtitulo}>
            {modoEdicion ? "Editar producto" : "Agregar nuevo producto"}
        </h3>
        <form onSubmit={manejarEnvio} className={styles.formProducto}>

            <div className={styles.formItem}>
                <label htmlFor="id">ID:</label>
                <input
                    id="id"
                    type="text"
                    name="id"
                    value={datosForm.id}
                    onChange={manejarCambio}
                    disabled={modoEdicion}
                    placeholder="Ingrese un ID único"
                    required
                />
            </div>

            <div className={styles.formItem}>
                <label htmlFor="nombre">Nombre:</label>
                <input
                    id="nombre"
                    type="text"
                    name="nombre"
                    value={datosForm.nombre}
                    onChange={manejarCambio}
                    placeholder="Ingrese el nombre del producto"
                    required
                />
            </div>
            <div className={styles.formItem}>
                <label htmlFor="tipo">Tipo:</label>
                <input
                    id="tipo"
                    type="text"
                    name="tipo"
                    value={datosForm.tipo}
                    onChange={manejarCambio}
                    placeholder="Ingrese el tipo de producto"
                    required
                />
            </div>

            <div className={styles.formItem}>
                <label htmlFor="precio">Precio:</label>
                <input
                    id="precio"
                    type="number"
                    name="precio"
                    value={datosForm.precio}
                    onChange={manejarCambio}
                    placeholder="Ingrese el precio del producto"
                    min="0.01"
                    step="0.01"
                    required
                />
            </div>

            <div className={styles.formItem}>
                <label htmlFor="stock">Stock:</label>
                <input
                    id="stock"
                    type="number"
                    name="stock"
                    value={datosForm.stock}
                    onChange={manejarCambio}
                    placeholder="Ingrese la cantidad en stock"
                    min="0"
                    step="1"
                    required
                />
            </div>

            <div className={styles.formItem}>
                <label htmlFor="imagen">Imagen (URL):</label>
                <input
                    id="imagen"
                    type="file"
                    name="imagen"
                    onChange={manejarCambioImagen}
                />
            </div>

            <div className={styles.formMensaje}>
                <label htmlFor="descripcion">Descripción:</label>
                <textarea
                    id="descripcion"
                    name="descripcion"
                    value={datosForm.descripcion}
                    onChange={manejarCambio}
                    placeholder="Ingrese una descripción del producto"
                />
            </div>

            <div className={styles.formItem}>
                <label htmlFor="destacado">Destacado:</label>
                <input
                    id="destacado"
                    type="checkbox"
                    name="destacado"
                    checked={datosForm.destacado}
                    onChange={manejarCambio}
                    className={styles.checkbox}
                />
            </div>

            <button className={styles.botonPrimario} type="submit">
                {modoEdicion ? "Actualizar producto" : "Guardar producto"}
            </button>

            {modoEdicion && (
                <button className={styles.botonPrimario} type="button" onClick={onCancelar}>
                    Cancelar edición
                </button>
            )}

        </form>
        </>
    );
}

export default FormularioProducto;