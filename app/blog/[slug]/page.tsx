import { blogs } from "../../../data";

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const blog = blogs.find((b) => b.slug === slug);

    if (!blog) {
        return <div>Blog post not found</div>;
    }

    return (
        <div className="min-h-screen bg-gray-950 font-sans text-gray-100 py-12 px-4 sm:px-6 lg:px-8">
            <article className="max-w-3xl mx-auto bg-gray-900/50 backdrop-blur border border-gray-800 rounded-xl shadow-2xl p-8">
                <header className="mb-8 border-b border-gray-800 pb-8">
                    <h1 className="text-4xl font-extrabold text-white mb-4 tracking-tight">{blog.title}</h1>
                    <div className="flex items-center space-x-4">
                        <span className="px-3 py-1 rounded-full text-sm font-medium bg-indigo-900/30 text-indigo-300 border border-indigo-500/30">
                            {blog.category}
                        </span>
                        <time className="text-gray-400 text-sm">{blog.date}</time>
                    </div>
                </header>
                <div className="prose prose-invert prose-lg max-w-none text-gray-300 leading-relaxed">
                    {blog.content.split('\n').map((paragraph, index) => (
                        <p key={index} className="mb-4">
                            {paragraph}
                        </p>
                    ))}
                </div>
            </article>
        </div>
    );
}
