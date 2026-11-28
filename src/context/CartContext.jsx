import { createContext, useState, useContext } from "react";

// Contexto para el carrito de compras
export const CartContext = createContext();

//Consumer
export const useCart = () => {// custom hook

    const context = useContext(CartContext);

    if (!context) {
        throw new Error('useCart debe ser usado dentro de un CartProvider');
    }

    return context;

};
//Provider
export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState([]);

    const addToCart = (producto, cantidad) => {
        const productoExistente = cart.find((item) => item.id === producto.id);
        
        // validar que la cantidad a agregar no supere el stock disponible
        if (productoExistente && productoExistente.cantidad + cantidad > producto.stock) {
            alert(`No puedes agregar más de ${producto.stock} unidades de este producto.`);
            return;
        }

        if (productoExistente) {
            const actualizarCarrito = cart.map((item) =>
                item.id === producto.id ? { ...item, cantidad: item.cantidad + cantidad } : item // agrego todos los datos de mi producto y le sumo la cantidad que ya tenia mas la nueva cantidad que estoy agregando, sino retorno el item tal cual estaba
            );
            setCart(actualizarCarrito);
        } else {
            setCart(carritoPrevio => [...carritoPrevio, { ...producto, cantidad }]); // agrego todos los datos de mi producto y le agrego la cantidad que estoy agregando
        }
    }

    const removeFromCart = (productoId) => {
        const productoExistente = cart.find((item) => item.id === productoId);
        if (productoExistente) {
            if (productoExistente.cantidad === 1) {
                const actualizarCarrito = cart.filter((item) => item.id !== productoId);
                setCart(actualizarCarrito);
            } else {
                const actualizarCarrito = cart.map((item) =>
                    item.id === productoId ? { ...item, cantidad: item.cantidad - 1 } : item
                );
                setCart(actualizarCarrito);
            }
        }
    }

    const clearCart = () => {
        setCart([]);
    }

    const getCartQuantity = () => {
        return cart.reduce((acc, item) => acc + item.cantidad, 0);
    }

    const getCartTotal = () => {
        return cart.reduce((acc, item) => acc + item.precio * item.cantidad,
        0);
    };

    const getCantidadActual = (productId) => {
        const item = cart.find(item => item.id === productId);
        return item ? item.cantidad : 0;
    };

    return (
        <CartContext.Provider value={{ cart, 
            addToCart, 
            removeFromCart, 
            clearCart,
            getCartQuantity, 
            getCartTotal,
            getCantidadActual}}>
            {children}
        </CartContext.Provider>
        );


}

