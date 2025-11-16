import { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const useCart = () => {
    return useContext(CartContext);
};

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState(() => {
        const localData = localStorage.getItem('cartItems');
        return localData ? JSON.parse(localData) : [];
    });

    useEffect(() => {
        localStorage.setItem('cartItems', JSON.stringify(cartItems));
    }, [cartItems]);

    // เพิ่มสินค้าลงตะกร้า
    const addToCart = (product) => {
        let added = false;
        setCartItems(currentItems => {
            const existingItem = currentItems.find(item => item.id === product.id);
            if (existingItem) {
                // don't exceed stock
                if (existingItem.quantity >= (product.stock || Infinity)) {
                    return currentItems;
                }
                added = true;
                return currentItems.map(item =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }
            added = true;
            return [...currentItems, { ...product, quantity: 1 }];
        });
        return added;
    };

    // ลบสินค้าออกจากตะกร้า
    const removeFromCart = (productId) => {
        setCartItems(currentItems => 
            currentItems.filter(item => item.id !== productId)
        );
    };

    // ปรับจำนวนสินค้า
    const updateQuantity = (productId, newQuantity) => {
        if (newQuantity < 1) {
            removeFromCart(productId);
            return;
        }

        setCartItems(currentItems =>
            currentItems.map(item =>
                item.id === productId
                    ? { ...item, quantity: Math.min(newQuantity, item.stock || newQuantity) }
                    : item
            )
        );
    };

    // ล้างตะกร้า (ใช้หลัง checkout)
    const clearCart = () => {
        setCartItems([]);
    };

    // คำนวณราคารวม
    const getTotalPrice = () => {
        return cartItems.reduce(
            (total, item) => total + (item.price * item.quantity),
            0
        );
    };

    // นับจำนวนสินค้าในตะกร้า
    const getCartCount = () => {
        return cartItems.reduce(
            (total, item) => total + item.quantity,
            0
        );
    };

    const value = {
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        getTotalPrice,
        getCartCount
        , clearCart
    };

    return (
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    );
};