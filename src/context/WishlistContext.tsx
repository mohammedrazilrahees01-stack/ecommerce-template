import { createContext, useContext, useEffect, useState } from "react";
import type { Product } from "../data/products";

type WishlistContextType = {
    wishlist: Product[];
    toggleWishlist: (product: Product) => void;
    isInWishlist: (id: string) => boolean;
};

const WishlistContext = createContext<WishlistContextType | null>(null);

export function WishlistProvider({
    children,
}: {
    children: React.ReactNode;
}) {
    // ✅ Lazy initializer (NO useEffect needed for initial load)
    const [wishlist, setWishlist] = useState<Product[]>(() => {
        const stored = localStorage.getItem("wishlist");
        return stored ? JSON.parse(stored) : [];
    });

    // ✅ Persist to localStorage safely
    useEffect(() => {
        localStorage.setItem("wishlist", JSON.stringify(wishlist));
    }, [wishlist]);

    function toggleWishlist(product: Product) {
        setWishlist(prev => {
            const exists = prev.some(p => p.id === product.id);
            if (exists) {
                return prev.filter(p => p.id !== product.id);
            }
            return [...prev, product];
        });
    }

    function isInWishlist(id: string) {
        return wishlist.some(p => p.id === id);
    }

    return (
        <WishlistContext.Provider
            value={{
                wishlist,
                toggleWishlist,
                isInWishlist,
            }}
        >
            {children}
        </WishlistContext.Provider>
    );
}

export function useWishlist() {
    const context = useContext(WishlistContext);
    if (!context) {
        throw new Error(
            "useWishlist must be used inside WishlistProvider"
        );
    }
    return context;
}
