import { createContext, useContext, useState } from "react";
import type { Product } from "../data/products";

type RecentContextType = {
    recent: Product[];
    addRecent: (product: Product) => void;
};

const RecentContext = createContext<RecentContextType | null>(null);

export function RecentProvider({
    children,
}: {
    children: React.ReactNode;
}) {
    // ✅ Lazy initialization (NO useEffect, NO warning)
    const [recent, setRecent] = useState<Product[]>(() => {
        const stored = localStorage.getItem("recent");
        return stored ? (JSON.parse(stored) as Product[]) : [];
    });

    function addRecent(product: Product) {
        setRecent(prev => {
            const updated: Product[] = [
                product,
                ...prev.filter(p => p.id !== product.id),
            ].slice(0, 5);

            localStorage.setItem("recent", JSON.stringify(updated));
            return updated;
        });
    }

    return (
        <RecentContext.Provider value={{ recent, addRecent }}>
            {children}
        </RecentContext.Provider>
    );
}

export function useRecent(): RecentContextType {
    const context = useContext(RecentContext);

    if (!context) {
        throw new Error(
            "useRecent must be used inside RecentProvider"
        );
    }

    return context;
}
