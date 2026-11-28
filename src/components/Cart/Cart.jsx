import React from 'react';
import { useCart } from '../../context/CartContext';
import { Link } from 'react-router-dom';
import styles from '../Cart/Cart.module.css';

const Cart = () => {
  const {
      cart,
      clearCart,
      getCartTotal,
      addToCart,
      removeFromCart
  } = useCart();

  // Si el carrito está vacío, mostramos un mensaje centrado con link al catálogo
  if (cart.length === 0) {
      return (
          <div className={styles.emptyCartContainer}>
              <h2>Tu carrito está vacío 🛒</h2>
              <p>¿No sabés qué comprar? ¡Explora nuestro catálogo y descubrí ofertas increíbles!</p>
              <Link to="/productos" className={styles.btnCatalogo}>
                  Ver Catálogo
              </Link>
          </div>
      );
  }

  // Si hay productos, los mostramos con detalles y controles completos
  return (
    <div className={styles.cartContainer}>
      <h1>Carrito de Compras</h1>
      
      <div className={styles.cartList}>
          {cart.map(item => {
              const cantidad = item.cantidad || 0;
              const precio = item.precio || 0;
              const subtotal = precio * cantidad;

              return (
                  <div key={item.id} className={styles.cartItem}>
                      <img src={item.imagen} alt={item.descripcion || item.nombre} className={styles.itemImg} />
                      
                      <div className={styles.itemInfo}>
                          <span className={styles.itemType}>{item.tipo}</span>
                          <h4 className={styles.itemName}>{item.nombre}</h4>
                          <p className={styles.itemPrice}>Precio unitario: ${precio.toLocaleString("es-AR")}</p>
                      </div>

                      <div className={styles.itemControls}>
                          <div className={styles.quantityControls}>
                              <button onClick={() => removeFromCart(item.id)}>-</button>
                              <span>{cantidad}</span>
                              <button 
                                  onClick={() => addToCart(item, 1)} 
                                  disabled={cantidad >= item.stock}
                              >
                                  +
                              </button>
                          </div>
                      </div>

                      <div className={styles.itemSubtotal}>
                          <p className={styles.subtotalLabel}>Subtotal</p>
                          <p className={styles.subtotalValue}>${subtotal.toLocaleString("es-AR")}</p>
                      </div>
                  </div>
              );
          })}
      </div>

      <div className={styles.cartSummary}>
          <div className={styles.totalSection}>
              <h3>Total a pagar:</h3>
              <h2>${getCartTotal().toLocaleString("es-AR")}</h2>
          </div>
          <div className={styles.cartActions}>
              <button onClick={clearCart} className={styles.btnClear}>Vaciar Carrito</button>
              {/* Aquí puedes agregar un Link o botón para finalizar compra si lo deseas */}
          </div>
      </div>
    </div>
  );
};

export default Cart;