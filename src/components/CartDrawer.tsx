import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useOrders } from "../context/OrdersContext";

type Step = 1 | 2 | 3;

export default function Checkout() {
    const navigate = useNavigate();
    const { cart, clearCart } = useCart();
    const { placeOrder } = useOrders();

    const [step, setStep] = useState<Step>(1);

    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [address, setAddress] = useState("");
    const [payment, setPayment] = useState<"cod" | "card">("cod");

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    if (cart.length === 0) {
        return (
            <div className="py-32 text-center">
                <h2 className="text-xl font-semibold mb-4">
                    Your cart is empty
                </h2>
                <button
                    onClick={() => navigate("/products")}
                    className="btn-primary"
                >
                    Go Shopping
                </button>
            </div>
        );
    }

    function submitOrder() {
        placeOrder(
            cart,
            total,
            { name, phone, address },
            payment
        );
        clearCart();
        navigate("/order-success");
    }

    return (
        <div className="max-w-4xl mx-auto px-6 py-12">
            <h1 className="text-2xl font-bold mb-8">Checkout</h1>

            {/* STEP INDICATOR */}
            <div className="flex gap-4 mb-10">
                {[1, 2, 3].map((s) => (
                    <div
                        key={s}
                        className={`flex-1 text-center py-2 rounded ${step === s
                                ? "bg-black text-white"
                                : "bg-gray-100"
                            }`}
                    >
                        Step {s}
                    </div>
                ))}
            </div>

            {/* STEP 1 — ADDRESS */}
            {step === 1 && (
                <div className="space-y-4">
                    <input
                        className="input"
                        placeholder="Full Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                    <input
                        className="input"
                        placeholder="Phone Number"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                    />
                    <textarea
                        className="input"
                        placeholder="Full Address"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                    />

                    <button
                        disabled={!name || !phone || !address}
                        onClick={() => setStep(2)}
                        className="btn-primary mt-4"
                    >
                        Continue to Payment
                    </button>
                </div>
            )}

            {/* STEP 2 — PAYMENT */}
            {step === 2 && (
                <div className="space-y-6">
                    <label className="flex items-center gap-3">
                        <input
                            type="radio"
                            checked={payment === "cod"}
                            onChange={() => setPayment("cod")}
                        />
                        Cash on Delivery
                    </label>

                    <label className="flex items-center gap-3">
                        <input
                            type="radio"
                            checked={payment === "card"}
                            onChange={() => setPayment("card")}
                        />
                        Card Payment (Demo)
                    </label>

                    <div className="flex gap-4">
                        <button
                            onClick={() => setStep(1)}
                            className="btn-secondary"
                        >
                            Back
                        </button>
                        <button
                            onClick={() => setStep(3)}
                            className="btn-primary"
                        >
                            Review Order
                        </button>
                    </div>
                </div>
            )}

            {/* STEP 3 — REVIEW */}
            {step === 3 && (
                <div className="space-y-6">
                    <div className="border rounded p-4 space-y-2">
                        {cart.map((item) => (
                            <div
                                key={item.id}
                                className="flex justify-between text-sm"
                            >
                                <span>
                                    {item.name} × {item.quantity}
                                </span>
                                <span>
                                    ${item.price * item.quantity}
                                </span>
                            </div>
                        ))}
                    </div>

                    <div className="border rounded p-4 text-sm space-y-1">
                        <p><b>Name:</b> {name}</p>
                        <p><b>Phone:</b> {phone}</p>
                        <p><b>Address:</b> {address}</p>
                        <p>
                            <b>Payment:</b>{" "}
                            {payment === "cod"
                                ? "Cash on Delivery"
                                : "Card"}
                        </p>
                    </div>

                    <div className="flex justify-between font-semibold">
                        <span>Total</span>
                        <span>${total}</span>
                    </div>

                    <div className="flex gap-4">
                        <button
                            onClick={() => setStep(2)}
                            className="btn-secondary"
                        >
                            Back
                        </button>
                        <button
                            onClick={submitOrder}
                            className="btn-primary"
                        >
                            Place Order
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
