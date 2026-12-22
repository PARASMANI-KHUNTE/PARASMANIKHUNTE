import React, { useState } from "react";
import { Link } from "react-router-dom";
import { BookOpen, Clock, ArrowRight, Search, X } from "lucide-react";
import { blogs } from "../data/blogs";
import { useTheme } from "../context/ThemeContext";
import BlogThumbnail from "../components/BlogThumbnail";

const Blogs = () => {
  const { isDarkMode } = useTheme();
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");

  const filters = ["All", "Journey", "Project", "Internship"];
  const normalizedQuery = query.trim().toLowerCase();
  const filteredBlogs = blogs.filter((b) => {
    const matchesTab = filter === "All" || b.type === filter;
    if (!matchesTab) return false;
    if (!normalizedQuery) return true;
    return (
      b.title.toLowerCase().includes(normalizedQuery) ||
      b.summary.toLowerCase().includes(normalizedQuery) ||
      (b.tag && b.tag.toLowerCase().includes(normalizedQuery)) ||
      (Array.isArray(b.techStack) &&
        b.techStack.some((t) => t.toLowerCase().includes(normalizedQuery)))
    );
  });

  return (
    <div
      className={`min-h-screen py-24 px-6 transition-colors duration-200 ${
        isDarkMode ? "bg-gray-900 text-white" : "bg-gray-50 text-gray-900"
      }`}
    >
      <div className="container mx-auto max-w-5xl space-y-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-semibold uppercase tracking-wider text-amber-500 mb-2 block">
            Engineering Notes
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4">
            Blogs & Write-ups
          </h1>
          <p className={`text-base sm:text-lg leading-relaxed ${
            isDarkMode ? "text-gray-300" : "text-gray-600"
          }`}>
            Architecture notes from my projects and reflections from my software engineering internships.
          </p>
        </div>

        {/* Search & Filter Tabs */}
        <div className="space-y-4">
          <div className="relative max-w-md mx-auto">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search posts by title, topic, or tech stack..."
              aria-label="Search blog posts"
              className={`w-full pl-10 pr-9 py-2.5 rounded-full text-sm border outline-none transition-colors ${
                isDarkMode
                  ? "bg-gray-800 border-gray-700 text-white placeholder-gray-400 focus:border-amber-500"
                  : "bg-white border-gray-200 text-gray-900 placeholder-gray-500 focus:border-amber-500"
              }`}
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-amber-500"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap justify-center gap-2">
          {filters.map((tab) => {
            const active = filter === tab;
            const label =
              tab === "All" ? "All Posts" : tab === "Journey" ? "Journey" : `${tab}s`;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors ${
                  active
                    ? "bg-amber-500 text-white shadow-sm"
                    : isDarkMode
                    ? "bg-gray-800 text-gray-300 hover:bg-gray-700"
                    : "bg-white text-gray-700 border border-gray-200 hover:bg-gray-100"
                }`}
              >
                {label}
              </button>
            );
          })}
          </div>
        </div>

        {/* Blog Grid */}
        {filteredBlogs.length === 0 ? (
          <div className={`text-center py-16 rounded-2xl border ${
            isDarkMode ? "bg-gray-800/40 border-gray-800 text-gray-400" : "bg-white border-gray-200 text-gray-500"
          }`}>
            No posts match &ldquo;{query}&rdquo;.
          </div>
        ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredBlogs.map((post) => (
            <article
              key={post.slug}
              className={`overflow-hidden rounded-2xl border flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 ${
                isDarkMode
                  ? "bg-gray-800/60 border-gray-700/80 hover:border-amber-500/40"
                  : "bg-white border-gray-200 hover:border-amber-300 hover:shadow-md"
              }`}
            >
              <Link to={`/blogs/${post.slug}`} className="block">
                <BlogThumbnail post={post} />
              </Link>
              <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                      post.type === "Project"
                        ? isDarkMode
                          ? "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                          : "bg-amber-50 text-amber-700 border border-amber-200"
                        : post.type === "Journey"
                        ? isDarkMode
                          ? "bg-sky-500/10 text-sky-400 border border-sky-500/20"
                          : "bg-sky-50 text-sky-700 border border-sky-200"
                        : isDarkMode
                        ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                        : "bg-emerald-50 text-emerald-700 border border-emerald-200"
                    }`}
                  >
                    {post.type}
                  </span>
                  <span className={`inline-flex items-center gap-1 text-xs ${
                    isDarkMode ? "text-gray-400" : "text-gray-500"
                  }`}>
                    <Clock className="w-3.5 h-3.5" />
                    {post.readTime}
                  </span>
                </div>

                <h2 className="text-lg sm:text-xl font-bold mb-2">
                  <Link
                    to={`/blogs/${post.slug}`}
                    className="hover:text-amber-500 transition-colors"
                  >
                    {post.title}
                  </Link>
                </h2>

                <p className={`text-sm leading-relaxed mb-4 ${
                  isDarkMode ? "text-gray-300" : "text-gray-600"
                }`}>
                  {post.summary}
                </p>

                {Array.isArray(post.techStack) && post.techStack.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {post.techStack.slice(0, 4).map((tech, idx) => (
                      <span
                        key={idx}
                        className={`rounded-md px-2 py-0.5 text-[11px] font-medium ${
                          isDarkMode
                            ? "bg-gray-700/70 text-amber-300"
                            : "bg-amber-50 text-amber-800 border border-amber-100"
                        }`}
                      >
                        {tech}
                      </span>
                    ))}
                    {post.techStack.length > 4 && (
                      <span className={`text-[11px] px-1.5 py-0.5 ${isDarkMode ? "text-gray-400" : "text-gray-500"}`}>
                        +{post.techStack.length - 4}
                      </span>
                    )}
                  </div>
                )}
              </div>

              <div className={`pt-4 border-t flex items-center justify-between text-xs ${
                isDarkMode ? "border-gray-700/60" : "border-gray-100"
              }`}>
                <span className={isDarkMode ? "text-gray-400" : "text-gray-500"}>
                  {post.tag}
                </span>
                <Link
                  to={`/blogs/${post.slug}`}
                  className={`inline-flex items-center gap-1.5 font-semibold transition-colors ${
                    isDarkMode
                      ? "text-amber-400 hover:text-amber-300"
                      : "text-amber-600 hover:text-amber-700"
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  Read
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
              </div>
            </article>
          ))}
        </div>
        )}
      </div>
    </div>
  );
};

export default Blogs;
