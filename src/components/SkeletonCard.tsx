export default function SkeletonCard() {
    return (
        <div className="border rounded p-3 animate-pulse">
            <div className="bg-gray-200 h-40 mb-3 rounded" />
            <div className="bg-gray-200 h-4 mb-2 rounded" />
            <div className="bg-gray-200 h-4 w-1/2 mb-3 rounded" />
            <div className="bg-gray-200 h-8 rounded" />
        </div>
    );
}
