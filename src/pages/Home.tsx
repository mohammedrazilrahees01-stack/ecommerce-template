import { Link } from "react-router-dom";
import { products } from "../data/products";
import ProductCard from "../components/ProductCard";

export default function Home() {
    const featured = products.slice(0, 4);
    const trending = products.slice(4, 8);

    return (
        <div className="space-y-20">
            {/* HERO */}
            <section className="bg-gradient-to-r from-black to-gray-800 text-white">
                <div className="max-w-7xl mx-auto px-6 py-24 text-center">
                    <h1 className="text-5xl font-bold mb-6">
                        Modern Shopping.
                        <span className="block text-gray-300 mt-2">
                            Built for Speed & Style
                        </span>
                    </h1>

                    <p className="text-lg text-gray-300 max-w-xl mx-auto mb-8">
                        Discover premium tech, accessories, and lifestyle products curated
                        for modern buyers.
                    </p>

                    <Link
                        to="/products"
                        className="inline-block bg-white text-black px-8 py-3 rounded-full font-semibold hover:bg-gray-200 transition"
                    >
                        Explore Products
                    </Link>
                </div>
            </section>

            {/* FEATURED */}
            <section className="max-w-7xl mx-auto px-6">
                <div className="flex justify-between items-center mb-8">
                    <h2 className="text-3xl font-bold">Featured Picks</h2>
                    <Link to="/products" className="text-sm underline">
                        View all
                    </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                    {featured.map((p) => (
                        <ProductCard key={p.id} product={p} />
                    ))}
                </div>
            </section>

            {/* DEAL STRIP */}
            <section className="bg-gray-100">
                <div className="max-w-7xl mx-auto px-6 py-16 text-center">
                    <h2 className="text-3xl font-bold mb-4">Limited Time Deals</h2>
                    <p className="text-gray-600 mb-6">
                        Exclusive discounts on top-rated products.
                    </p>

                    <Link
                        to="/deals"
                        className="inline-block bg-black text-white px-8 py-3 rounded-full"
                    >
                        View Deals
                    </Link>
                </div>
            </section>

            {/* TRENDING */}
            <section className="max-w-7xl mx-auto px-6">
                <h2 className="text-3xl font-bold mb-8">Trending Now</h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                    {trending.map((p) => (
                        <ProductCard key={p.id} product={p} />
                    ))}
                </div>
            </section>
        </div>
    );
}
