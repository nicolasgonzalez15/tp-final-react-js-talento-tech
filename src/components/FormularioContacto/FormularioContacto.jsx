import { useState } from "react";
import styles from "./FormularioContacto.module.css";

const estadoInicial = {
  nombre: "",
  apellido: "",
  mail: "",
  motivo: "consulta",
  mensaje: "",
};

const motivosValidos = ["consulta", "sugerencia", "reclamo", "otro"];

const FormularioContacto = () => {
  const [formData, setFormData] = useState(estadoInicial);
  const [errores, setErrores] = useState({});
  const [enviando, setEnviando] = useState(false);
  const [mensajeExito, setMensajeExito] = useState("");

  const manejarCambio = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (mensajeExito) {
      setMensajeExito("");
    }

    if (errores[name]) {
      setErrores((prev) => {
        const copia = { ...prev };
        delete copia[name];
        return copia;
      });
    }
  };

  const validar = (datos) => {
    const nuevosErrores = {};
    const nombreLimpio = datos.nombre.trim();
    const apellidoLimpio = datos.apellido.trim();
    const mailLimpio = datos.mail.trim();
    const mensajeLimpio = datos.mensaje.trim();

    if (!nombreLimpio) {
      nuevosErrores.nombre = "El nombre es obligatorio.";
    } else if (nombreLimpio.length < 2) {
      nuevosErrores.nombre = "El nombre debe tener al menos 2 caracteres.";
    }

    if (!apellidoLimpio) {
      nuevosErrores.apellido = "El apellido es obligatorio.";
    } else if (apellidoLimpio.length < 2) {
      nuevosErrores.apellido = "El apellido debe tener al menos 2 caracteres.";
    }

    if (!mailLimpio) {
      nuevosErrores.mail = "El correo electrónico es obligatorio.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mailLimpio)) {
      nuevosErrores.mail = "Ingresá un correo electrónico válido.";
    }

    if (!motivosValidos.includes(datos.motivo)) {
      nuevosErrores.motivo = "Seleccioná un motivo de contacto válido.";
    }

    if (!mensajeLimpio) {
      nuevosErrores.mensaje = "El mensaje es obligatorio.";
    } else if (mensajeLimpio.length < 10) {
      nuevosErrores.mensaje = "El mensaje debe tener al menos 10 caracteres.";
    }

    return nuevosErrores;
  };

  const manejarEnvio = (e) => {
    e.preventDefault();

    const erroresDetectados = validar(formData);
    setErrores(erroresDetectados);

    if (Object.keys(erroresDetectados).length > 0) {
      return;
    }

    const payload = {
      nombre: formData.nombre.trim(),
      apellido: formData.apellido.trim(),
      mail: formData.mail.trim(),
      motivo: formData.motivo,
      mensaje: formData.mensaje.trim(),
    };

    setEnviando(true);
    setMensajeExito("");

    setTimeout(() => {
      console.log("Formulario de contacto enviado (simulado):", payload);
      setEnviando(false);
      setFormData(estadoInicial);
      setErrores({});
      setMensajeExito(
        `¡Gracias, ${payload.nombre}! Tu mensaje fue enviado correctamente.`
      );
    }, 900);
  };

  const manejarLimpiar = () => {
    setFormData(estadoInicial);
    setErrores({});
    setMensajeExito("");
  };

  return (
    <section id="contacto" className={styles.formContainer}>
      <h2 className={styles.titulo}>Contacto</h2>
      <h3 className={styles.subtitulo}>
        Envianos tu mensaje y nos comunicaremos a la brevedad
      </h3>

      <form
        onSubmit={manejarEnvio}
        onReset={manejarLimpiar}
        className={styles.formContacto}
        noValidate
      >
        <div className={styles.campoGrupo}>
          <div className={styles.formItem}>
            <label htmlFor="nombre">Nombre</label>
            <input
              type="text"
              name="nombre"
              id="nombre"
              value={formData.nombre}
              onChange={manejarCambio}
              placeholder="Ingresa tu nombre..."
              aria-invalid={Boolean(errores.nombre)}
            />
          </div>
          {errores.nombre && (
            <span className={styles.errorTexto}>{errores.nombre}</span>
          )}
        </div>

        <div className={styles.campoGrupo}>
          <div className={styles.formItem}>
            <label htmlFor="apellido">Apellido</label>
            <input
              type="text"
              name="apellido"
              id="apellido"
              value={formData.apellido}
              onChange={manejarCambio}
              placeholder="Ingresa tu apellido..."
              aria-invalid={Boolean(errores.apellido)}
            />
          </div>
          {errores.apellido && (
            <span className={styles.errorTexto}>{errores.apellido}</span>
          )}
        </div>

        <div className={styles.campoGrupo}>
          <div className={styles.formItem}>
            <label htmlFor="mail">Mail</label>
            <input
              type="email"
              name="mail"
              id="mail"
              value={formData.mail}
              onChange={manejarCambio}
              placeholder="Ej: nombre@dominio.com"
              aria-invalid={Boolean(errores.mail)}
            />
          </div>
          {errores.mail && (
            <span className={styles.errorTexto}>{errores.mail}</span>
          )}
        </div>

        <div className={styles.campoGrupo}>
          <div className={styles.formItem}>
            <label htmlFor="motivo">Motivo de contacto</label>
            <select
              name="motivo"
              id="motivo"
              value={formData.motivo}
              onChange={manejarCambio}
              aria-invalid={Boolean(errores.motivo)}
            >
              <option value="consulta">Consulta</option>
              <option value="sugerencia">Sugerencia</option>
              <option value="reclamo">Reclamo</option>
              <option value="otro">Otro</option>
            </select>
          </div>
          {errores.motivo && (
            <span className={styles.errorTexto}>{errores.motivo}</span>
          )}
        </div>

        <div className={styles.campoGrupo}>
          <div className={styles.formMensaje}>
            <label htmlFor="mensaje">Mensaje</label>
            <textarea
              name="mensaje"
              id="mensaje"
              rows="10"
              value={formData.mensaje}
              onChange={manejarCambio}
              placeholder="Ingrese su consulta..."
              aria-invalid={Boolean(errores.mensaje)}
            />
          </div>
          {errores.mensaje && (
            <span className={styles.errorTexto}>{errores.mensaje}</span>
          )}
        </div>

        {mensajeExito && (
          <p className={styles.exitoTexto} role="status">
            {mensajeExito}
          </p>
        )}

        <div className={styles.formItem}>
          <button
            className={styles.botonPrimario}
            type="submit"
            disabled={enviando}
          >
            {enviando ? "Enviando..." : "Enviar"}
          </button>
          <button
            className={styles.botonPrimario}
            type="reset"
            disabled={enviando}
          >
            Limpiar
          </button>
        </div>
      </form>
    </section>
  );
};

export default FormularioContacto;