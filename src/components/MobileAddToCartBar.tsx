import { Product } from "../data/products";
import { useCart } from "../context/CartContext";

export default function MobileAddToCartBar({
    product,
}: {
    product: Product;
}) {
    const { addToCart } = useCart();

    return (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t p-3 flex items-center justify-between md:hidden z-50">
            <div>
                <p className="text-sm text-gray-500">Price</p>
                <p className="font-bold text-lg">${product.price}</p>
            </div>

            <button
                onClick={() => addToCart(product)}
                className="bg-yellow-400 hover:bg-yellow-500 text-black px-6 py-3 rounded font-medium"
            >
                Add to Cart
            </button>
        </div>
    );
}
