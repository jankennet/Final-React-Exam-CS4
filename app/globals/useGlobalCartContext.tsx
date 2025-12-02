// state/useGlobalCartContext.tsx
'use client';

import { createContext, useContext, useState, useMemo, ReactNode } from "react";
import initialProducts from "../../app/database/products";
import { Product } from "../../app/database/products";

export interface CartMap {
    [productId: number]: number;
}

interface GlobalCartContextType {
    products: Product[];
    cart: CartMap;
    cartItemsData: any[];
    handleUpdateCart: (productId: number, qty: number) => void;
    overallTotal: number;
    totalCartItems: number;
    addProduct: (p: Product) => void;
}

export const calculateSubtotal = (price: number, quantity: number) => price * quantity;

const GlobalCartContext = createContext<GlobalCartContextType | null>(null);

export function GlobalCartProvider({ children }: { children: ReactNode }) {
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

    const value: GlobalCartContextType = {
        products,
        cart,
        cartItemsData,
        handleUpdateCart,
        overallTotal,
        totalCartItems,
        addProduct
    };

    return (
        <GlobalCartContext.Provider value={value}>
            {children}
        </GlobalCartContext.Provider>
    );
}

export function useGlobalCart() {
    const context = useContext(GlobalCartContext);
    if (!context) throw new Error("useGlobalCart must be used within a GlobalCartProvider");
    return context;
}
