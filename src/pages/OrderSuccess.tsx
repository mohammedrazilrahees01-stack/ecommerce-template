import { useNavigate } from "react-router-dom";
import { FaCheckCircle } from "react-icons/fa";

export default function OrderSuccess() {
    const navigate = useNavigate();

    return (
        <div className="min-h-[70vh] flex items-center justify-center px-4">
            <div className="max-w-md w-full text-center border rounded-2xl p-10 shadow-sm bg-white">

                {/* Icon */}
                <FaCheckCircle
                    size={64}
                    className="mx-auto mb-6 text-green-500"
                />

                {/* Title */}
                <h1 className="text-2xl font-bold mb-3">
                    Order Placed Successfully
                </h1>

                {/* Message */}
                <p className="text-gray-500 mb-8">
                    Thank you for your purchase. Your order has been confirmed and is
                    being processed. A confirmation email will be sent shortly.
                </p>

                {/* Actions */}
                <div className="flex flex-col gap-3">
                    <button
                        onClick={() => navigate("/orders")}
                        className="bg-black text-white py-3 rounded font-medium hover:opacity-90"
                    >
                        View My Orders
                    </button>

                    <button
                        onClick={() => navigate("/products")}
                        className="border border-black py-3 rounded hover:bg-black hover:text-white transition"
                    >
                        Continue Shopping
                    </button>
                </div>

                {/* Trust note */}
                <p className="text-xs text-gray-400 mt-6">
                    If you have any questions, our support team is here to help.
                </p>
            </div>
        </div>
    );
}
