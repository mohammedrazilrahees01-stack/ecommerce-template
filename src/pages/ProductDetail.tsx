import { useParams } from "react-router-dom";
import { useEffect } from "react";
import { products, Product } from "../data/products";
import { useCart } from "../context/CartContext";
import { useRecent } from "../context/RecentContext";
import ProductGallery from "../components/ProductGallery";
import Reviews from "../components/Reviews";
import SimilarProducts from "../components/SimilarProducts";
import MobileAddToCartBar from "../components/MobileAddToCartBar";

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const { addToCart } = useCart();
  const { addRecent } = useRecent();

  const product = products.find(
    (p: Product) => p.id === id
  );

  useEffect(() => {
    if (product) {
      addRecent(product);
    }
  }, [product?.id]);

  if (!product) {
    return <div className="py-32 text-center">Product not found</div>;
  }

  return (
    <>
      {/* HERO / GALLERY */}
      <section className="max-w-7xl mx-auto px-6 pt-20">
        <div className="grid md:grid-cols-2 gap-20 items-center">
          <ProductGallery images={product.images} />

          {/* PRODUCT META */}
          <div className="space-y-8">
            <div>
              <p className="text-sm text-muted mb-2">
                {product.category.toUpperCase()}
              </p>
              <h1 className="text-4xl font-semibold tracking-tight">
                {product.name}
              </h1>
            </div>

            <p className="text-lg text-muted max-w-md">
              Designed to complement modern living with a focus on form,
              function, and longevity.
            </p>

            <div className="text-3xl font-medium">
              ${product.price}
            </div>

            {/* CTA */}
            <button
              onClick={() => addToCart(product)}
              className="btn-primary"
            >
              Add to cart
            </button>

            <p className="text-sm text-muted">
              Free shipping · 30-day returns
            </p>
          </div>
        </div>
      </section>

      {/* STORY / DESCRIPTION */}
      <section className="max-w-4xl mx-auto px-6 py-32 space-y-12">
        <h2 className="text-3xl font-semibold">
          Thoughtfully designed
        </h2>

        <p className="text-lg text-muted leading-relaxed">
          Every detail of this product has been refined to create a balance
          between aesthetic simplicity and everyday functionality. Built using
          premium materials and designed to age beautifully over time.
        </p>

        <p className="text-lg text-muted leading-relaxed">
          Whether used at home, at work, or on the move, it adapts seamlessly
          to your lifestyle while maintaining a timeless presence.
        </p>
      </section>

      {/* REVIEWS */}
      <section className="max-w-7xl mx-auto px-6 pb-32">
        <Reviews productId={product.id} />
      </section>

      {/* SIMILAR */}
      <section className="max-w-7xl mx-auto px-6 pb-40">
        <SimilarProducts currentProduct={product} />
      </section>

      {/* MOBILE CTA */}
      <MobileAddToCartBar product={product} />
    </>
  );
}
