import styles from './Gestion.module.css';
import { useState, useEffect } from 'react';
import {
  readProductos,
  crearProducto,
  actualizarProducto,
  eliminarProducto
} from '../../services/productosServices';
import ListadoProductos from '../ListadoProductos/ListadoProductos';
import FormularioProducto from '../FormularioProducto/FormularioProducto';
import Cargando from '../Secciones/Cargando/Cargando';
import PaginaNoEncontrada from '../Secciones/PaginaNoEncontrada/PaginaNoEncontrada';

const estadoInicialForm = {
  id: '',
  nombre: '',
  tipo: '',
  precio: '',
  stock: '',
  imagen: '',
  descripcion: '',
  destacado: true,
};

const Gestion = () => {
  const [datosForm, setDatosForm] = useState(estadoInicialForm);
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [enviando, setEnviando] = useState(false);
  const [imagenFile, setImagenFile] = useState(null);
  const [productoAEditar, setProductoAEditar] = useState(null);

  useEffect(() => {
    const cargarProductos = async () => {
      try {
        const datos = await readProductos();
        setProductos(datos);
      } catch (err) {
        setError(err);
      } finally {
        setCargando(false);
      }
    };

    cargarProductos();
  }, []);

  const manejarCambio = (evento) => {
    const { name, value, type, checked } = evento.target;

    setDatosForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const manejarEditar = (producto) => {
    setProductoAEditar({ ...producto });
    setDatosForm({
      id: producto.id ?? '',
      nombre: producto.nombre ?? '',
      tipo: producto.tipo ?? '',
      precio: producto.precio ?? '',
      stock: producto.stock ?? '',
      imagen: producto.imagen ?? '',
      descripcion: producto.descripcion ?? '',
      destacado: Boolean(producto.destacado),
    });
    setImagenFile(null);
  };

  const cancelarEdicion = () => {
    setProductoAEditar(null);
    setDatosForm(estadoInicialForm);
    setImagenFile(null);
  };

  const manejarEnvio = async (evento) => {
    evento.preventDefault();

    const precioTexto = String(datosForm.precio).trim();
    const stockTexto = String(datosForm.stock).trim();

    const producto = {
      id: String(datosForm.id).trim(),
      nombre: String(datosForm.nombre).trim(),
      tipo: String(datosForm.tipo).trim(),
      precio: Number(precioTexto),
      stock: Number(stockTexto),
      imagen: String(datosForm.imagen).trim(),
      descripcion: String(datosForm.descripcion).trim(),
      destacado: Boolean(datosForm.destacado),
    };

    if (
      !producto.id ||
      !producto.nombre ||
      !producto.tipo ||
      precioTexto === '' ||
      !Number.isFinite(producto.precio) ||
      producto.precio <= 0 ||
      stockTexto === '' ||
      !Number.isInteger(producto.stock) ||
      producto.stock < 0
    ) {
      alert('Verifique los datos ingresados.');
      return;
    }

    if (!imagenFile && !producto.imagen) {
      alert('Por favor, selecciona o indica una imagen para el producto.');
      return;
    }

    const apiKey = import.meta.env.VITE_API_KEY_IMGBB;
    if (imagenFile && !apiKey) {
      alert('Falta configurar VITE_API_KEY_IMGBB en las variables de entorno.');
      return;
    }

    try {
      setEnviando(true);

      let urlImagenFinal = producto.imagen;

      if (imagenFile) {
        const formData = new FormData();
        formData.append('image', imagenFile);

        const respuestaImgbb = await fetch(
          `https://api.imgbb.com/1/upload?key=${apiKey}`,
          {
            method: 'POST',
            body: formData,
          }
        );

        if (!respuestaImgbb.ok) {
          throw new Error('Error de red al subir la imagen a ImgBB.');
        }

        const datosImgbb = await respuestaImgbb.json();

        if (!datosImgbb.success || !datosImgbb.data?.url) {
          throw new Error('La subida de la imagen a ImgBB falló.');
        }

        urlImagenFinal = datosImgbb.data.url;
      }

      const productoConImagen = {
        ...producto,
        imagen: urlImagenFinal,
      };

      if (productoAEditar) {
        const actualizado = await actualizarProducto(productoConImagen);

        setProductos((prev) =>
          prev.map((item) => (item.id === actualizado.id ? actualizado : item))
        );
        setProductoAEditar(null);
        setDatosForm(estadoInicialForm);
        setImagenFile(null);
        alert('Producto actualizado correctamente.');
      } else {
        const creado = await crearProducto(productoConImagen);

        if (!creado) {
          alert('Ya existe un producto con ese ID.');
          return;
        }

        setProductos((prev) => [...prev, creado]);
        setDatosForm(estadoInicialForm);
        setImagenFile(null);
        alert('Producto creado correctamente.');
      }
    } catch (err) {
      console.error(err);
      alert(err?.message || 'No se pudo completar la operación.');
    } finally {
      setEnviando(false);
    }
  };

  const manejarCambioImagen = (e) => {
    const file = e.target.files?.[0] || null;
    setImagenFile(file);
  };

  const manejarEliminar = async (id) => {

    const confirmar = window.confirm(
        "¿Desea eliminar este producto? Esta acción no se puede deshacer."
    );

    if (!confirmar) {
        return;
    }

    try {
        await eliminarProducto(id);

        setProductos((prev) =>
            prev.filter((prod) => prod.id !== id)
        );

        if (productoAEditar?.id === id) {
            setProductoAEditar(null);
            setDatosForm(estadoInicialForm);
            setImagenFile(null);
        }

        alert("Producto eliminado correctamente.");

    } catch (error) {
        console.error(error);
        alert("No se pudo eliminar el producto.");
    }
};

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

  return (
    <div>
      <section className={styles.gestionContainer}>
        <h2 className={styles.titulo}>Gestión de Productos</h2>

        <FormularioProducto
          datosForm={datosForm}
          manejarCambio={manejarCambio}
          manejarEnvio={manejarEnvio}
          manejarCambioImagen={manejarCambioImagen}
          modoEdicion={Boolean(productoAEditar)}
          onCancelar={cancelarEdicion}
        />

        <ListadoProductos
          productos={productos}
          onEditar={manejarEditar}
          onEliminar={manejarEliminar}
        />
      </section>
    </div>
  );
};

export default Gestion;