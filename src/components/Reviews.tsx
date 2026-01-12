import { useState } from "react";
import { reviews } from "../data/reviews";
import { FaStar, FaCheckCircle } from "react-icons/fa";

export default function Reviews({
    productId,
}: {
    productId: string;
}) {
    const [expanded, setExpanded] = useState(false);

    const productReviews = reviews.filter(
        r => r.productId === productId
    );

    if (productReviews.length === 0) {
        return null;
    }

    const visible = expanded
        ? productReviews
        : productReviews.slice(0, 2);

    return (
        <div className="mt-10">
            <h2 className="text-lg font-semibold mb-4">
                Customer Reviews
            </h2>

            <div className="space-y-4">
                {visible.map(review => (
                    <div
                        key={review.id}
                        className="border rounded p-4"
                    >
                        <div className="flex items-center gap-2 mb-1">
                            <strong>{review.author}</strong>
                            {review.verified && (
                                <span className="flex items-center gap-1 text-xs text-green-600">
                                    <FaCheckCircle />
                                    Verified Buyer
                                </span>
                            )}
                        </div>

                        <div className="flex text-yellow-500 mb-1">
                            {[...Array(5)].map((_, i) => (
                                <FaStar
                                    key={i}
                                    className={
                                        i < review.rating
                                            ? ""
                                            : "opacity-30"
                                    }
                                />
                            ))}
                        </div>

                        <p className="text-sm text-gray-700">
                            {review.comment}
                        </p>
                    </div>
                ))}
            </div>

            {productReviews.length > 2 && (
                <button
                    onClick={() => setExpanded(!expanded)}
                    className="mt-4 text-blue-600 text-sm"
                >
                    {expanded ? "Show less" : "Read more reviews"}
                </button>
            )}
        </div>
    );
}
