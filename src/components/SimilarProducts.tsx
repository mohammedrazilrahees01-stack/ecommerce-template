import { products, Product } from "../data/products";
import ProductCard from "./ProductCard";

export default function SimilarProducts({
    currentProduct,
}: {
    currentProduct: Product;
}) {
    const similar = products
        .filter(
            p =>
                p.category === currentProduct.category &&
                p.id !== currentProduct.id
        )
        .slice(0, 5);

    if (similar.length === 0) {
        return null;
    }

    return (
        <div className="mt-14">
            <h2 className="text-xl font-semibold mb-4">
                Similar Products
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
                {similar.map(product => (
                    <ProductCard
                        key={product.id}
                        product={product}
                    />
                ))}
            </div>
        </div>
    );
}
