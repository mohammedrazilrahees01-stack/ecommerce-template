import { useNavigate } from "react-router-dom";
import { FaHeartBroken } from "react-icons/fa";
import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";

export default function Wishlist() {
    const navigate = useNavigate();
    const { wishlist, toggleWishlist } = useWishlist();
    const { addToCart } = useCart();

    if (wishlist.length === 0) {
        return (
            <div className="py-32 text-center px-4">
                <FaHeartBroken size={40} className="mx-auto mb-4 text-gray-400" />
                <h2 className="text-xl font-semibold mb-2">
                    Your wishlist is empty
                </h2>
                <p className="text-gray-500 mb-6">
                    Save products you like and find them here later.
                </p>
                <button
                    onClick={() => navigate("/products")}
                    className="bg-black text-white px-6 py-3 rounded"
                >
                    Browse Products
                </button>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 py-12">
            <h1 className="text-2xl font-bold mb-8">
                Wishlist ({wishlist.length})
            </h1>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {wishlist.map(product => (
                    <div
                        key={product.id}
                        className="border rounded-xl bg-white hover:shadow-lg transition overflow-hidden"
                    >
                        <div
                            className="cursor-pointer"
                            onClick={() => navigate(`/products/${product.id}`)}
                        >
                            <img
                                src={product.image}
                                alt={product.name}
                                className="h-52 w-full object-cover"
                            />
                        </div>

                        <div className="p-4">
                            <h3 className="font-semibold text-sm mb-1 line-clamp-1">
                                {product.name}
                            </h3>

                            <p className="text-gray-500 text-sm mb-2 line-clamp-2">
                                {product.description}
                            </p>

                            <p className="font-bold mb-4">${product.price}</p>

                            <div className="flex gap-2">
                                <button
                                    onClick={() => addToCart(product)}
                                    className="flex-1 border border-black py-2 rounded hover:bg-black hover:text-white transition"
                                >
                                    Add to Cart
                                </button>

                                <button
                                    onClick={() => toggleWishlist(product)}
                                    className="px-4 border rounded text-red-500 hover:bg-red-50"
                                >
                                    ✕
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
