import { useEffect, useMemo, useState } from "react";
import { products as allProducts, Product } from "../data/products";
import ProductCard from "../components/ProductCard";
import ProductSkeleton from "../components/ProductSkeleton";

type CategoryFilter = "all" | Product["category"];
type SortOption = "none" | "price-asc" | "price-desc" | "rating";

export default function Products() {
    const [loading, setLoading] = useState(true);
    const [category, setCategory] = useState<CategoryFilter>("all");
    const [sort, setSort] = useState<SortOption>("none");

    useEffect(() => {
        const t = setTimeout(() => setLoading(false), 600);
        return () => clearTimeout(t);
    }, []);

    const filteredProducts = useMemo(() => {
        let list = [...allProducts];

        if (category !== "all") {
            list = list.filter((p) => p.category === category);
        }

        switch (sort) {
            case "price-asc":
                list.sort((a, b) => a.price - b.price);
                break;
            case "price-desc":
                list.sort((a, b) => b.price - a.price);
                break;
            case "rating":
                list.sort((a, b) => b.rating - a.rating);
                break;
        }

        return list;
    }, [category, sort]);

    return (
        <div className="max-w-7xl mx-auto px-6 py-12 space-y-10">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                <h1 className="text-3xl font-bold">All Products</h1>

                <div className="flex gap-4">
                    {/* Category Filter */}
                    <select
                        value={category}
                        onChange={(e) =>
                            setCategory(e.target.value as CategoryFilter)
                        }
                        className="border rounded px-4 py-2 text-sm"
                    >
                        <option value="all">All Categories</option>
                        <option value="electronics">Electronics</option>
                        <option value="accessories">Accessories</option>
                        <option value="home">Home</option>
                    </select>

                    {/* Sort */}
                    <select
                        value={sort}
                        onChange={(e) =>
                            setSort(e.target.value as SortOption)
                        }
                        className="border rounded px-4 py-2 text-sm"
                    >
                        <option value="none">Sort By</option>
                        <option value="price-asc">Price: Low → High</option>
                        <option value="price-desc">Price: High → Low</option>
                        <option value="rating">Top Rated</option>
                    </select>
                </div>
            </div>

            {/* Products Grid */}
            <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {loading
                    ? Array.from({ length: 8 }).map((_, i) => (
                        <ProductSkeleton key={i} />
                    ))
                    : filteredProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
            </div>

            {!loading && filteredProducts.length === 0 && (
                <p className="text-center text-gray-500">
                    No products found.
                </p>
            )}
        </div>
    );
}
