import styles from '../TarjetaProducto/TarjetaProducto.module.css'
import Contador from '../Contador/Contador'
import Favorito from '../Favorito/Favorito'
import { Link } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import { useState } from 'react'

const TarjetaProducto = ({id,imagen,nombre,tipo,descripcion,precio,precioOferta,stock}) => {
  
  const producto = {id,imagen,nombre,tipo,descripcion,precio,precioOferta,stock};

  const {cart,addToCart,getCantidadActual} = useCart();

  const [cantidad,setCantidad] = useState(1);  
  const cantidadActual = getCantidadActual(producto.id);
  
    const incrementar = () =>{
          if (cantidad<stock){
              setCantidad(cantidad+1);
          }
    }
  
    const decrementar = () =>{
        if (cantidad>0){
              setCantidad(cantidad-1);
          }
    }



  const handleAddToCart = ()=>{
      addToCart(
            {id, nombre, precio, precioOferta, imagen, stock},
            cantidad
        );
      setCantidad(1); // Reset de cantidad en card
  }

  return (
    <>
        <article key={id} className={styles.tarjeta}>
            <img src={imagen} alt={descripcion} />
            <div className={styles.contenidoTarjeta}>
                <p className={styles.tipoProducto}>{tipo}</p>
                <p className={styles.nombreProducto}>{nombre}</p>
                {(!precioOferta || precioOferta >= precio) ? (

                  <div className={styles.preciosProducto}>
                    <p className={styles.sinPrecioOferta}>X</p>
                    <p className={styles.precioFinal}>${precio.toLocaleString("es-AR")}</p>
                  </div>
                ) : (
                  <div className={styles.preciosProducto}>
                    <p className={styles.precioLista}>${precio.toLocaleString("es-AR")}</p>
                    <p className={styles.precioFinal}>${precioOferta.toLocaleString("es-AR")}</p>
                  </div>
                )}
                <div className={styles.featuresProducto}>
                      <div className={styles.contador}>
                              <button onClick={decrementar} disabled={stock <= 0 || cantidad == 0 || cantidadActual>=stock}>-</button>        
                              <p>{cantidad}</p>
                              <button onClick={incrementar} disabled={stock <= 0 || stock == cantidad || cantidadActual>=stock}>+</button>
                      </div>  
                   {/*<Contador stock={stock}/>*/}
                  <Favorito/>
                </div>
                <p className={styles.cantDisponibles}>{stock} disponibles</p>
                <span>{(cantidadActual>0)?`En el carrito ${cantidadActual} productos`:`Aún no agregaste productos al carrito.`}</span>
                <button type="button" onClick={handleAddToCart} disabled={stock<=0 || cantidad === 0 || cantidadActual>=stock}>{(stock>0)?"Agregar al Carrito 🛒": "Agotado 🚫"}</button>
                <Link to={`/productos/${id}`}>
                  <button type="button" className={styles.btnDetalles}>Ver Detalles 🔎</button>
                </Link>
            </div>
        </article>
    </>
  )
}

export default TarjetaProducto