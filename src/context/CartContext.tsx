import {
    createContext,
    useContext,
    useEffect,
    useState,
} from "react";
import { Product } from "../data/products";

export type CartItem = Product & {
    quantity: number;
};

type CartContextType = {
    cart: CartItem[];
    addToCart: (product: Product) => void;
    removeFromCart: (id: string) => void;
    clearCart: () => void;
};

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
    // ✅ LOAD FROM LOCALSTORAGE SAFELY
    const [cart, setCart] = useState<CartItem[]>(() => {
        const stored = localStorage.getItem("cart");
        return stored ? JSON.parse(stored) : [];
    });

    // ✅ PERSIST
    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(cart));
    }, [cart]);

    function addToCart(product: Product) {
        setCart((prev) => {
            const existing = prev.find((i) => i.id === product.id);

            if (existing) {
                return prev.map((i) =>
                    i.id === product.id
                        ? { ...i, quantity: i.quantity + 1 }
                        : i
                );
            }

            return [
                ...prev,
                {
                    ...product, // image included
                    quantity: 1,
                },
            ];
        });
    }

    function removeFromCart(id: string) {
        setCart((prev) => prev.filter((i) => i.id !== id));
    }

    function clearCart() {
        setCart([]);
    }

    return (
        <CartContext.Provider
            value={{ cart, addToCart, removeFromCart, clearCart }}
        >
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const ctx = useContext(CartContext);
    if (!ctx) {
        throw new Error("useCart must be used inside CartProvider");
    }
    return ctx;
}
