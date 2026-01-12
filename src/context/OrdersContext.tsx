import {
    createContext,
    useContext,
    useEffect,
    useState,
} from "react";
import type { Product } from "../data/products";

/* =======================
   TYPES
======================= */

export type OrderItem = Product & {
    quantity: number;
};

export type Address = {
    name: string;
    phone: string;
    address: string;
};

export type Payment = "cod" | "card";

export type Order = {
    id: string;
    items: OrderItem[];
    total: number;
    address: Address;
    payment: Payment;
    createdAt: string;
};

type OrdersContextType = {
    orders: Order[];
    placeOrder: (
        items: OrderItem[],
        total: number,
        address: Address,
        payment: Payment
    ) => void;
};

/* =======================
   CONTEXT
======================= */

const OrdersContext = createContext<OrdersContextType | null>(null);

/* =======================
   PROVIDER
======================= */

export function OrdersProvider({
    children,
}: {
    children: React.ReactNode;
}) {
    const [orders, setOrders] = useState<Order[]>(() => {
        const stored = localStorage.getItem("orders");
        return stored ? JSON.parse(stored) : [];
    });

    /* Persist orders */
    useEffect(() => {
        localStorage.setItem("orders", JSON.stringify(orders));
    }, [orders]);

    function placeOrder(
        items: OrderItem[],
        total: number,
        address: Address,
        payment: Payment
    ) {
        const newOrder: Order = {
            id: crypto.randomUUID(),
            items,
            total,
            address,
            payment,
            createdAt: new Date().toISOString(),
        };

        setOrders((prev) => [newOrder, ...prev]);
    }

    return (
        <OrdersContext.Provider value={{ orders, placeOrder }}>
            {children}
        </OrdersContext.Provider>
    );
}

/* =======================
   HOOK
======================= */

export function useOrders() {
    const ctx = useContext(OrdersContext);
    if (!ctx) {
        throw new Error("useOrders must be used inside OrdersProvider");
    }
    return ctx;
}
