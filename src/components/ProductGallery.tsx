import { useState } from "react";

export default function ProductGallery({
    images,
}: {
    images: string[];
}) {
    const [active, setActive] = useState(images[0]);

    return (
        <div>
            <img
                src={active}
                className="w-full max-h-[450px] object-contain mb-4"
            />

            {images.length > 1 && (
                <div className="flex gap-2 justify-center">
                    {images.map(img => (
                        <button
                            key={img}
                            onClick={() => setActive(img)}
                            className={`border p-1 ${img === active
                                    ? "border-black"
                                    : "border-gray-300"
                                }`}
                        >
                            <img
                                src={img}
                                className="w-16 h-16 object-contain"
                            />
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
