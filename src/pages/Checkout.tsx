import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useOrders } from "../context/OrdersContext";

type Address = {
    name: string;
    phone: string;
    address: string;
};

export default function Checkout() {
    const { cart, clearCart } = useCart();
    const { placeOrder } = useOrders();
    const navigate = useNavigate();

    const [step, setStep] = useState(1);
    const [address, setAddress] = useState<Address>({
        name: "",
        phone: "",
        address: "",
    });
    const [payment, setPayment] = useState<"cod" | "card">("cod");
    const [loading, setLoading] = useState(false);

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    if (cart.length === 0) {
        return (
            <div className="py-20 text-center">
                <h2 className="text-xl font-semibold">Your cart is empty</h2>
            </div>
        );
    }

    function submitOrder() {
        setLoading(true);

        placeOrder(cart, total, address, payment);

        clearCart();
        navigate("/order-success");
    }

    return (
        <div className="max-w-3xl mx-auto px-6 py-12">
            <h1 className="text-3xl font-bold mb-8">Checkout</h1>

            {/* STEP INDICATOR */}
            <div className="flex gap-6 mb-10 text-sm">
                <span className={step === 1 ? "font-bold" : ""}>Address</span>
                <span className={step === 2 ? "font-bold" : ""}>Payment</span>
                <span className={step === 3 ? "font-bold" : ""}>Review</span>
            </div>

            {/* STEP 1 */}
            {step === 1 && (
                <div className="space-y-4">
                    <input
                        placeholder="Full name"
                        className="input"
                        value={address.name}
                        onChange={(e) =>
                            setAddress({ ...address, name: e.target.value })
                        }
                    />
                    <input
                        placeholder="Phone number"
                        className="input"
                        value={address.phone}
                        onChange={(e) =>
                            setAddress({ ...address, phone: e.target.value })
                        }
                    />
                    <textarea
                        placeholder="Delivery address"
                        className="input"
                        value={address.address}
                        onChange={(e) =>
                            setAddress({ ...address, address: e.target.value })
                        }
                    />
                    <button
                        disabled={!address.name || !address.phone || !address.address}
                        className="btn-primary"
                        onClick={() => setStep(2)}
                    >
                        Continue
                    </button>
                </div>
            )}

            {/* STEP 2 */}
            {step === 2 && (
                <div className="space-y-4">
                    <label className="flex items-center gap-2">
                        <input
                            type="radio"
                            checked={payment === "cod"}
                            onChange={() => setPayment("cod")}
                        />
                        Cash on Delivery
                    </label>

                    <label className="flex items-center gap-2">
                        <input
                            type="radio"
                            checked={payment === "card"}
                            onChange={() => setPayment("card")}
                        />
                        Card (Demo)
                    </label>

                    <div className="flex gap-4">
                        <button className="btn-secondary" onClick={() => setStep(1)}>
                            Back
                        </button>
                        <button className="btn-primary" onClick={() => setStep(3)}>
                            Continue
                        </button>
                    </div>
                </div>
            )}

            {/* STEP 3 */}
            {step === 3 && (
                <div className="space-y-6">
                    <div>
                        {cart.map((item) => (
                            <div key={item.id} className="flex justify-between text-sm">
                                <span>
                                    {item.name} × {item.quantity}
                                </span>
                                <span>${item.price * item.quantity}</span>
                            </div>
                        ))}
                    </div>

                    <div className="font-bold flex justify-between">
                        <span>Total</span>
                        <span>${total}</span>
                    </div>

                    <div className="flex gap-4">
                        <button className="btn-secondary" onClick={() => setStep(2)}>
                            Back
                        </button>
                        <button
                            className="btn-primary"
                            disabled={loading}
                            onClick={submitOrder}
                        >
                            {loading ? "Placing order..." : "Place Order"}
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
