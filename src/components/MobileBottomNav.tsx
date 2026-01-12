import { Link, useLocation } from "react-router-dom";
import {
    FaHome,
    FaThLarge,
    FaHeart,
    FaShoppingCart,
    FaUser,
} from "react-icons/fa";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

export default function MobileBottomNav() {
    const location = useLocation();
    const { cart } = useCart();
    const { wishlist } = useWishlist();

    const cartCount = cart.reduce(
        (sum, item) => sum + item.quantity,
        0
    );

    const isActive = (path: string) =>
        location.pathname === path;

    return (
        <nav className="fixed bottom-0 left-0 right-0 bg-white border-t flex justify-around items-center py-2 text-xs md:hidden z-50">
            <Link
                to="/"
                className={`flex flex-col items-center ${isActive("/") ? "text-black" : "text-gray-500"
                    }`}
            >
                <FaHome size={18} />
                Home
            </Link>

            <Link
                to="/products"
                className={`flex flex-col items-center ${isActive("/products")
                        ? "text-black"
                        : "text-gray-500"
                    }`}
            >
                <FaThLarge size={18} />
                Shop
            </Link>

            <Link
                to="/wishlist"
                className="relative flex flex-col items-center text-gray-500"
            >
                <FaHeart size={18} />
                Wishlist
                {wishlist.length > 0 && (
                    <span className="absolute -top-1 right-2 bg-red-500 text-white text-xs px-1 rounded-full">
                        {wishlist.length}
                    </span>
                )}
            </Link>

            <Link
                to="/cart"
                className="relative flex flex-col items-center text-gray-500"
            >
                <FaShoppingCart size={18} />
                Cart
                {cartCount > 0 && (
                    <span className="absolute -top-1 right-2 bg-yellow-400 text-black text-xs px-1 rounded-full">
                        {cartCount}
                    </span>
                )}
            </Link>

            <Link
                to="/profile"
                className={`flex flex-col items-center ${isActive("/profile")
                        ? "text-black"
                        : "text-gray-500"
                    }`}
            >
                <FaUser size={18} />
                Profile
            </Link>
        </nav>
    );
}
