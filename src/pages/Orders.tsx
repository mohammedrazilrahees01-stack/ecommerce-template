import { Link } from "react-router-dom";
import { useOrders } from "../context/OrdersContext";

export default function Orders() {
    const { orders } = useOrders();

    if (orders.length === 0) {
        return (
            <div className="py-32 text-center">
                <h2 className="text-xl font-semibold mb-4">No orders yet</h2>
                <Link to="/products" className="btn-primary">
                    Start Shopping
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-5xl mx-auto px-6 py-12 space-y-8">
            <h1 className="text-2xl font-bold">My Orders</h1>

            {orders.map((order) => (
                <div
                    key={order.id}
                    className="border rounded-lg p-6 space-y-4"
                >
                    <div className="flex justify-between text-sm text-gray-500">
                        <span>
                            Order ID: <b>{order.id.slice(0, 8)}</b>
                        </span>
                        <span>
                            {new Date(order.createdAt).toLocaleString()}
                        </span>
                    </div>

                    <div className="space-y-2">
                        {order.items.map((item) => (
                            <div
                                key={item.id}
                                className="flex justify-between text-sm"
                            >
                                <span>
                                    {item.name} × {item.quantity}
                                </span>
                                <span>${item.price * item.quantity}</span>
                            </div>
                        ))}
                    </div>

                    <div className="border-t pt-4 text-sm">
                        <p>
                            <b>Delivery:</b> {order?.address?.name},{" "}
                            {order?.address?.phone}
                        </p>
                        <p>{order?.address?.address}</p>
                        <p className="mt-1">
                            <b>Payment:</b>{" "}
                            {order?.payment === "cod"
                                ? "Cash on Delivery"
                                : "Card (Demo)"}
                        </p>
                    </div>

                    <div className="flex justify-between items-center font-semibold">
                        <span>Total</span>
                        <span>${order.total}</span>
                    </div>
                </div>
            ))}
        </div>
    );
}
