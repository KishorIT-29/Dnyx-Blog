"use client";

import React, { useState, useEffect } from "react";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Doughnut } from "react-chartjs-2";
import { blogs } from "../../data";
import Link from "next/link";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function BlogDashboard() {
    const [currentFilter, setCurrentFilter] = useState("All");
    const [currentPost, setCurrentPost] = useState(blogs[0]);
    const [filteredPosts, setFilteredPosts] = useState(blogs);

    useEffect(() => {
        if (currentFilter === "All") {
            setFilteredPosts(blogs);
        } else {
            setFilteredPosts(blogs.filter((post) => post.category === currentFilter));
        }
    }, [currentFilter]);

    const categories = ["Tech", "Life", "Design"];
    const categoryCounts = categories.map(
        (cat) => blogs.filter((p) => p.category === cat).length
    );

    const chartData = {
        labels: categories,
        datasets: [
            {
                data: categoryCounts,
                backgroundColor: ["#4F46E5", "#10B981", "#EC4899"],
                hoverBackgroundColor: ["#6366F1", "#34D399", "#F472B6"],
                borderWidth: 0,
            },
        ],
    };

    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        cutout: "60%",
        plugins: {
            legend: {
                position: "bottom" as const,
                labels: {
                    padding: 10,
                    font: { size: 12 },
                },
            },
        },
    };

    const totalWords = blogs.reduce(
        (acc, post) => acc + post.content.split(/\s+/).length,
        0
    );

    const getCategoryStyle = (category: string) => {
        switch (category) {
            case "Tech":
                return {
                    badge: "bg-blue-900/30 text-blue-300 border border-blue-800",
                    link: "text-blue-400 hover:text-blue-300",
                };
            case "Life":
                return {
                    badge: "bg-green-900/30 text-green-300 border border-green-800",
                    link: "text-green-400 hover:text-green-300",
                };
            case "Design":
                return {
                    badge: "bg-pink-900/30 text-pink-300 border border-pink-800",
                    link: "text-pink-400 hover:text-pink-300",
                };
            default:
                return {
                    badge: "bg-gray-800 text-gray-300 border border-gray-700",
                    link: "text-gray-400 hover:text-gray-300",
                };
        }
    };

    return (
        <div className="min-h-screen bg-gray-950 font-sans text-gray-100">
            <header className="bg-indigo-900/50 backdrop-blur-md border-b border-indigo-500/20 shadow-lg py-4">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
                    <h1 className="text-3xl font-extrabold tracking-tight">
                        Blog Content Analysis Dashboard
                    </h1>
                    <p className="text-indigo-200 mt-1">
                        Interactive exploration of Dnyx Blog's initial content base.
                    </p>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
                {/* Section 1: Key Metrics and Data Visualization Overview */}
                <section className="bg-gray-900/50 backdrop-blur border border-gray-800 p-6 rounded-xl shadow-2xl">
                    <h2 className="text-2xl font-bold text-gray-100 border-b border-gray-800 pb-3 mb-4">
                        Content Snapshot & Distribution
                    </h2>
                    <p className="text-gray-400 mb-6">
                        This section provides an analytical overview of the current blog
                        content. The visualization shows the distribution of posts across
                        categories, while the cards present total post count and total
                        content length, giving an immediate understanding of the content
                        scale and balance.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Stat Card: Total Posts */}
                        <div className="bg-indigo-900/20 border-l-4 border-indigo-500 p-4 rounded-lg shadow-md flex flex-col justify-center">
                            <p className="text-sm font-medium text-gray-400">Total Posts</p>
                            <p className="text-3xl font-bold text-white mt-1">
                                {blogs.length}
                            </p>
                        </div>

                        {/* Stat Card: Total Words */}
                        <div className="bg-yellow-900/20 border-l-4 border-yellow-500 p-4 rounded-lg shadow-md flex flex-col justify-center">
                            <p className="text-sm font-medium text-gray-400">
                                Total Words (Approx.)
                            </p>
                            <p className="text-3xl font-bold text-white mt-1">
                                {totalWords}
                            </p>
                        </div>

                        {/* Chart Container */}
                        <div className="md:col-span-1 bg-gray-900 border border-gray-800 p-4 rounded-xl shadow-md flex flex-col items-center">
                            <p className="text-lg font-semibold text-gray-200 mb-2">
                                Post Distribution by Category
                            </p>
                            <div className="relative w-full h-[300px] md:h-[350px]">
                                <Doughnut data={chartData} options={chartOptions} />
                            </div>
                        </div>
                    </div>
                </section>

                {/* Section 2: Interactive Content Explorer */}
                <section className="bg-gray-900/50 backdrop-blur border border-gray-800 p-6 rounded-xl shadow-2xl">
                    <h2 className="text-2xl font-bold text-gray-100 border-b border-gray-800 pb-3 mb-4">
                        Interactive Content Explorer
                    </h2>
                    <p className="text-gray-400 mb-6">
                        Use the filters below to refine the post list. Click on any post
                        title in the list to instantly load the full article content in the
                        Detail View on the right, allowing for seamless reading and
                        analysis.
                    </p>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Left Column: Filters and Post List */}
                        <div className="lg:col-span-1 space-y-6">
                            {/* Filters */}
                            <div className="p-4 bg-gray-800/50 rounded-lg shadow-inner border border-gray-700">
                                <p className="text-lg font-semibold text-gray-200 mb-3">
                                    Filter by Category
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    <button
                                        onClick={() => setCurrentFilter("All")}
                                        className={`px-4 py-2 text-sm font-medium rounded-full transition duration-150 ${currentFilter === "All"
                                            ? "bg-indigo-600 text-white shadow-md shadow-indigo-500/20"
                                            : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                                            }`}
                                    >
                                        All ({blogs.length})
                                    </button>
                                    {categories.map((cat) => (
                                        <button
                                            key={cat}
                                            onClick={() => setCurrentFilter(cat)}
                                            className={`px-4 py-2 text-sm font-medium rounded-full transition duration-150 ${currentFilter === cat
                                                ? "bg-indigo-600 text-white shadow-md shadow-indigo-500/20"
                                                : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                                                }`}
                                        >
                                            {cat} ({blogs.filter((p) => p.category === cat).length})
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Post List */}
                            <div className="p-4 bg-gray-900 rounded-lg shadow-md border border-gray-800">
                                <h3 className="text-xl font-semibold text-gray-200 border-b border-gray-800 pb-2 mb-3">
                                    Filtered Posts
                                </h3>
                                <div className="space-y-3">
                                    {filteredPosts.length === 0 ? (
                                        <p className="text-gray-500 italic">
                                            No posts found in this category.
                                        </p>
                                    ) : (
                                        filteredPosts.map((post) => {
                                            const style = getCategoryStyle(post.category);
                                            const isActive = currentPost?.id === post.id;
                                            return (
                                                <div
                                                    key={post.id}
                                                    onClick={() => setCurrentPost(post)}
                                                    className={`p-3 border-b border-gray-800 cursor-pointer rounded-md transition duration-150 ${isActive
                                                        ? "bg-indigo-900/30 border-indigo-500/30"
                                                        : "hover:bg-gray-800"
                                                        }`}
                                                >
                                                    <div className="flex justify-between items-start">
                                                        <h4
                                                            className={`text-lg font-medium leading-tight ${style.link}`}
                                                        >
                                                            {post.title}
                                                        </h4>
                                                        <span
                                                            className={`text-xs font-medium px-2 py-0.5 rounded ${style.badge}`}
                                                        >
                                                            {post.category}
                                                        </span>
                                                    </div>
                                                    <p className="text-sm text-gray-400 mt-1 line-clamp-2">
                                                        {post.excerpt}
                                                    </p>
                                                </div>
                                            );
                                        })
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Right Column: Detail View (The Reader) */}
                        <div className="lg:col-span-2 p-6 bg-gray-900 rounded-xl shadow-2xl border border-gray-800">
                            <h3 className="text-xl font-bold text-gray-100 border-b border-gray-800 pb-2 mb-4">
                                Post Detail View
                            </h3>
                            {!currentPost ? (
                                <div className="text-center py-20 bg-gray-800/50 rounded-lg border-2 border-dashed border-gray-700">
                                    <p className="text-gray-400 text-lg">
                                        Click a post title from the list to view the full content
                                        here.
                                    </p>
                                    <p className="text-sm text-gray-500 mt-2">
                                        Initial posts focus on Next.js App Router and Tailwind CSS
                                        tips.
                                    </p>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    <h4 className="text-3xl font-extrabold text-white">
                                        {currentPost.title}
                                    </h4>
                                    <span
                                        className={`inline-block text-sm font-semibold px-3 py-1 rounded-full ${getCategoryStyle(currentPost.category).badge
                                            }`}
                                    >
                                        {currentPost.category}
                                    </span>
                                    <div className="text-gray-300 leading-relaxed space-y-4 pt-2 border-t border-gray-800">
                                        {currentPost.content.split(". ").map((sentence, idx) => (
                                            <p key={idx}>{sentence}.</p>
                                        ))}
                                    </div>
                                    <div className="pt-4">
                                        <Link href={`/blog/${currentPost.slug}`} className="text-indigo-400 hover:text-indigo-300 font-medium">
                                            Read full page &rarr;
                                        </Link>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
}
