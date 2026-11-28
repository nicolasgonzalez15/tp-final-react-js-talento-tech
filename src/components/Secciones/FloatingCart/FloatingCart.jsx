import { Link } from 'react-router-dom';
import { useCart } from '../../../context/CartContext';
import styles from '../FloatingCart/FloatingCart.module.css';

const FloatingCart = () => {
    const { getCartQuantity } = useCart();
    const totalItems = getCartQuantity();

    // Si el carrito está vacío, no mostramos el botón flotante
    if (totalItems === 0) return null;

    return (
        <Link to="/carrito" className={styles.floatingBtn}>
            <span className={styles.icon}>🛒</span>
            <span className={styles.badge}>{totalItems}</span>
        </Link>
    );
};

export default FloatingCart;