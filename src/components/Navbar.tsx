import { Link, NavLink } from "react-router-dom";
import { FaHeart, FaShoppingBag, FaUser } from "react-icons/fa";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

export default function Navbar() {
    const { cart } = useCart();
    const { wishlist } = useWishlist();

    const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);

    return (
        <header className="sticky top-0 z-50 bg-white border-b">
            <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                {/* Logo */}
                <Link to="/" className="text-xl font-bold">
                    Store
                </Link>

                {/* Links */}
                <nav className="hidden md:flex gap-6 text-sm font-medium">
                    <NavLink to="/" className="text-gray-600 hover:text-black">
                        Home
                    </NavLink>
                    <NavLink to="/products" className="text-gray-600 hover:text-black">
                        Products
                    </NavLink>
                    <NavLink to="/deals" className="text-gray-600 hover:text-black">
                        Deals
                    </NavLink>
                    <NavLink to="/orders" className="text-gray-600 hover:text-black">
                        Orders
                    </NavLink>
                </nav>

                {/* Icons */}
                <div className="flex items-center gap-5">
                    {/* Wishlist */}
                    <Link to="/wishlist" className="relative">
                        <FaHeart size={18} />
                        {wishlist.length > 0 && (
                            <span className="absolute -top-2 -right-2 bg-black text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                                {wishlist.length}
                            </span>
                        )}
                    </Link>

                    {/* Cart */}
                    <Link to="/cart" className="relative">
                        <FaShoppingBag size={18} />
                        {cartCount > 0 && (
                            <span className="absolute -top-2 -right-2 bg-black text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                                {cartCount}
                            </span>
                        )}
                    </Link>

                    {/* Profile */}
                    <Link to="/profile">
                        <FaUser size={18} />
                    </Link>
                </div>
            </div>
        </header>
    );
}