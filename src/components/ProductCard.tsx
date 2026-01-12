import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Heart } from "lucide-react";
import type { Product } from "../data/products";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

type Props = {
    product: Product;
};

export default function ProductCard({ product }: Props) {
    const navigate = useNavigate();
    const { addToCart } = useCart();
    const { toggleWishlist, isInWishlist } = useWishlist();

    const [added, setAdded] = useState(false);

    function handleAddToCart() {
        if (added) return;

        addToCart(product);
        setAdded(true);

        setTimeout(() => {
            setAdded(false);
        }, 1500);
    }

    function handleBuyNow() {
        addToCart(product);
        navigate("/cart");
    }

    return (
        <div className="group relative rounded-xl border bg-white shadow-sm hover:shadow-md transition">
            {/* Wishlist */}
            <button
                onClick={() => toggleWishlist(product)}
                className="absolute right-3 top-3 z-10 rounded-full bg-white p-1 shadow"
            >
                <Heart
                    size={18}
                    className={
                        isInWishlist(product.id)
                            ? "fill-red-500 text-red-500"
                            : "text-gray-600"
                    }
                />
            </button>

            {/* Image */}
            <div
                className="cursor-pointer overflow-hidden rounded-t-xl"
                onClick={() => navigate(`/products/${product.id}`)}
            >
                <img
                    src={product.image}
                    alt={product.name}
                    className="h-56 w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
            </div>

            {/* Content */}
            <div className="p-4 space-y-2">
                <h3 className="font-semibold text-sm line-clamp-1">
                    {product.name}
                </h3>

                <p className="text-gray-500 text-sm line-clamp-2">
                    {product.description}
                </p>

                <div className="font-bold text-lg">${product.price}</div>

                {/* Actions */}
                <div className="flex gap-2 pt-2">
                    <button
                        onClick={handleAddToCart}
                        disabled={added}
                        className={`flex-1 rounded border px-3 py-2 text-sm transition
              ${added
                                ? "bg-green-600 text-white border-green-600"
                                : "border-black hover:bg-black hover:text-white"
                            }`}
                    >
                        {added ? "Added ✓" : "Add to Cart"}
                    </button>

                    <button
                        onClick={handleBuyNow}
                        className="flex-1 rounded bg-black px-3 py-2 text-sm text-white hover:bg-gray-800 transition"
                    >
                        Buy Now
                    </button>
                </div>
            </div>
        </div>
    );
}
