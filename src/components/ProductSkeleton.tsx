export default function ProductSkeleton() {
    return (
        <div className="border rounded-xl overflow-hidden bg-white animate-pulse">
            <div className="h-56 bg-gray-200" />

            <div className="p-4 space-y-3">
                <div className="h-4 bg-gray-200 rounded w-3/4" />
                <div className="h-3 bg-gray-200 rounded w-full" />
                <div className="h-3 bg-gray-200 rounded w-5/6" />

                <div className="h-6 bg-gray-200 rounded w-1/3 mt-4" />

                <div className="flex gap-2 mt-4">
                    <div className="h-9 bg-gray-200 rounded flex-1" />
                    <div className="h-9 bg-gray-200 rounded flex-1" />
                </div>
            </div>
        </div>
    );
}
