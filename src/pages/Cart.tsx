import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Cart() {
    const { cart, removeFromCart } = useCart();

    if (cart.length === 0) {
        return (
            <div className="py-32 text-center">
                <h2 className="text-xl font-semibold mb-4">Your cart is empty</h2>
                <Link to="/products" className="underline">
                    Browse products
                </Link>
            </div>
        );
    }

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    return (
        <div className="max-w-4xl mx-auto px-6 py-12">
            <h1 className="text-3xl font-bold mb-8">Shopping cart</h1>

            <div className="space-y-6">
                {cart.map(item => (
                    <div
                        key={item.id}
                        className="flex gap-4 border rounded-lg p-4 items-center"
                    >
                        <img
                            src={item.image}
                            alt={item.name}
                            className="w-24 h-24 object-cover rounded"
                        />

                        <div className="flex-1">
                            <h3 className="font-medium">{item.name}</h3>
                            <p className="text-sm text-gray-500">${item.price}</p>
                            <p className="text-sm">Qty: {item.quantity}</p>
                        </div>

                        <button
                            onClick={() => removeFromCart(item.id)}
                            className="text-sm underline"
                        >
                            Remove
                        </button>
                    </div>
                ))}
            </div>

            <div className="flex justify-between items-center mt-10">
                <p className="text-xl font-semibold">Total: ${total}</p>

                <Link
                    to="/checkout"
                    className="bg-black text-white px-6 py-3 rounded"
                >
                    Proceed to checkout
                </Link>
            </div>
        </div>
    );
}
