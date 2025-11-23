export default function Loading() {
    return (
        <div className="min-h-screen bg-gray-950 flex items-center justify-center">
            <div className="text-center">
                <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-indigo-500 mx-auto mb-4"></div>
                <h2 className="text-xl font-semibold text-gray-200">Loading content...</h2>
            </div>
        </div>
    );
}
