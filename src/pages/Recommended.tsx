import { products, Product } from "../data/products";
import ProductCard from "../components/ProductCard";

export default function Recommended() {
    // Simple recommendation logic:
    // show first few electronics items
    const recommended = products
        .filter(p => p.category === "electronics")
        .slice(0, 6);

    return (
        <div className="py-10">
            <h1 className="text-2xl font-bold mb-6">
                Recommended for You
            </h1>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
                {recommended.map((product: Product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
    );
}
