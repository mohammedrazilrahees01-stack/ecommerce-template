import { products } from "../data/products";
import ProductCard from "../components/ProductCard";

export default function Deals() {
    const deals = products
        .filter(p => p.rating >= 4.5)
        .slice(0, 6);

    return (
        <div className="max-w-7xl mx-auto px-6 py-16 space-y-16">

            {/* HEADER */}
            <div className="text-center">
                <h1 className="text-3xl md:text-4xl font-bold mb-4">
                    Today’s Deals
                </h1>
                <p className="text-gray-500 max-w-xl mx-auto">
                    Limited-time offers on our most loved products. Grab them before they’re gone.
                </p>
            </div>

            {/* FLASH BANNER */}
            <div className="bg-gradient-to-r from-black to-gray-800 text-white rounded-xl p-10 flex flex-col md:flex-row justify-between items-center gap-6">
                <div>
                    <h2 className="text-2xl font-semibold mb-2">
                        Flash Sale
                    </h2>
                    <p className="text-gray-300">
                        Up to 30% off selected premium products
                    </p>
                </div>
                <div className="flex gap-4 text-center">
                    <div className="bg-white text-black px-4 py-2 rounded">
                        <p className="text-xl font-bold">02</p>
                        <p className="text-xs">HRS</p>
                    </div>
                    <div className="bg-white text-black px-4 py-2 rounded">
                        <p className="text-xl font-bold">18</p>
                        <p className="text-xs">MIN</p>
                    </div>
                    <div className="bg-white text-black px-4 py-2 rounded">
                        <p className="text-xl font-bold">45</p>
                        <p className="text-xs">SEC</p>
                    </div>
                </div>
            </div>

            {/* DEAL PRODUCTS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {deals.map(product => (
                    <div key={product.id} className="relative">
                        <span className="absolute top-3 left-3 z-10 bg-red-500 text-white text-xs px-2 py-1 rounded">
                            DEAL
                        </span>
                        <ProductCard product={product} />
                    </div>
                ))}
            </div>

            {/* BOTTOM CTA */}
            <div className="text-center pt-10">
                <h3 className="text-xl font-semibold mb-4">
                    Missed a deal?
                </h3>
                <p className="text-gray-500 mb-6">
                    New offers drop every week. Stay tuned.
                </p>
                <button className="border border-black px-6 py-3 rounded hover:bg-black hover:text-white transition">
                    Enable Deal Alerts
                </button>
            </div>

        </div>
    );
}
