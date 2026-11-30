import { useState } from 'react'
import logo from '/images/logo/logo-techmarket.jpg'
import styles from '../Header/Header.module.css'
import { Link } from 'react-router-dom'
import { useCart } from '../../context/CartContext'

const Header = ({titulo}) => {
  const {getCartQuantity} = useCart();
  const totalItems = getCartQuantity();

  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <>
        <header className={styles.header}>
            <div className={styles.headerContainer}>
                <div className={styles.headerLogo}>
                    <img src={logo} className={styles.logoImg} alt="Logo Tech Market" />
                    <a href="#" className={styles.logoTitle}>{titulo}</a>
                </div>

                {/* Botón Hamburguesa (solo visible en mobile) */}
                <button 
                    className={`${styles.hamburger} ${isOpen ? styles.open : ''}`} 
                    onClick={toggleMenu}
                    aria-label="Abrir menú de navegación"
                >
                    <span className={styles.bar}></span>
                    <span className={styles.bar}></span>
                    <span className={styles.bar}></span>
                </button>
            </div>

            {/* Navegación */}
            <nav className={`${styles.navContainer} ${isOpen ? styles.active : ''}`}>
                <ul className={styles.navStyle}>
                    <li className="nav-item"><Link to="/" className={styles.linkStyle} onClick={closeMenu}>Inicio</Link></li>
                    <li className="nav-item"><Link to="/productos" className={styles.linkStyle} onClick={closeMenu}>Catálogo</Link></li>
                    <li className="nav-item"><Link to="/gestion" className={styles.linkStyle} onClick={closeMenu}>Gestión</Link></li>
                    <li className="nav-item"><Link to="/cupones" className={styles.linkStyle} onClick={closeMenu}>Cupones</Link></li>
                    <li className="nav-item"><Link to="/nosotros" className={styles.linkStyle} onClick={closeMenu}>Nosotros</Link></li>
                    <li className="nav-item"><Link to="/contacto" className={styles.linkStyle} onClick={closeMenu}>Contacto</Link></li>
                    <li className="nav-item">
                        <Link to="/carrito" className={styles.linkStyle} onClick={closeMenu}>
                            Carrito 🛒 
                            {totalItems > 0 && (
                                <span className={styles.cartBadge}>{totalItems}</span>
                            )}
                        </Link>
                    </li>
                </ul>
            </nav>
        </header>
    </>
  )
}

export default Header