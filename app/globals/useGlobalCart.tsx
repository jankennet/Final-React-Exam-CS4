// state/useGlobalCart.ts
import { useState, useMemo } from "react";
import initialProducts from "../../app/database/products";

export interface Product {
    id: number;
    name: string;
    price: number;
    quantity: number;
    category: string;
    image: string;
    description?: string;
    isNew?: boolean;
}

export interface CartMap {
    [productId: number]: number;
}

export const calculateSubtotal = (price: number, quantity: number) => price * quantity;

export const useGlobalCart = () => {
    const [products, setProducts] = useState<Product[]>(initialProducts);
    const [cart, setCart] = useState<CartMap>({});

    const addProduct = (newProduct: Product) => {
        setProducts(prev => [newProduct, ...prev]);
    };

    const handleUpdateCart = (productId: number, newQuantity: number) => {
        setCart(prev => {
            if (newQuantity === 0) {
                const { [productId]: removed, ...rest } = prev;
                return rest;
            }
            return { ...prev, [productId]: newQuantity };
        });
    };

    const cartItemsData = useMemo(() => {
        return products
            .filter(p => cart[p.id] > 0)
            .map(p => ({
                ...p,
                stockLevel: p.quantity,
                cartQuantity: cart[p.id],
                subtotal: calculateSubtotal(p.price, cart[p.id])
            }));
    }, [products, cart]);

    const overallTotal = useMemo(() => {
        return cartItemsData.reduce((acc, item) => acc + item.subtotal, 0);
    }, [cartItemsData]);

    const totalCartItems = useMemo(() => {
        return Object.values(cart).reduce((sum, qty) => sum + qty, 0);
    }, [cart]);

    return {
        products,
        cart,
        cartItemsData,
        handleUpdateCart,
        overallTotal,
        totalCartItems,
        addProduct
    };
};
