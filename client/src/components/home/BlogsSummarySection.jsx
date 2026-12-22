import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import { blogs } from "../../data/blogs";
import { useTheme } from "../../context/ThemeContext";
import BlogThumbnail from "../BlogThumbnail";

const BlogsSummarySection = () => {
  const { isDarkMode } = useTheme();
  const previewPosts = [
    blogs.find((b) => b.slug === "cracking-internships-during-college"),
    blogs.find((b) => b.slug === "zuvo"),
    blogs.find((b) => b.slug === "kimiko")
  ].filter(Boolean);

  return (
    <section className="py-12 max-w-5xl mx-auto">
      <div className="flex items-end justify-between mb-6">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-amber-500 block mb-1">
            Blogs
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Project & Internship Write-ups
          </h2>
        </div>

        <Link
          to="/blogs"
          className={`inline-flex items-center gap-1.5 text-sm font-semibold transition-colors ${
            isDarkMode ? "text-amber-400 hover:text-amber-300" : "text-amber-600 hover:text-amber-700"
          }`}
        >
          View all
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {previewPosts.map((post) => (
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
            <div className="p-5 flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span
                  className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${
                    post.type === "Project"
                      ? isDarkMode
                        ? "bg-amber-500/10 text-amber-400"
                        : "bg-amber-50 text-amber-700"
                      : isDarkMode
                      ? "bg-emerald-500/10 text-emerald-400"
                      : "bg-emerald-50 text-emerald-700"
                  }`}
                >
                  {post.type}
                </span>
                <span className={`inline-flex items-center gap-1 text-xs ${
                  isDarkMode ? "text-gray-400" : "text-gray-500"
                }`}>
                  <Clock className="w-3 h-3" />
                  {post.readTime}
                </span>
              </div>

              <h3 className="text-base font-bold mb-2">
                <Link
                  to={`/blogs/${post.slug}`}
                  className="hover:text-amber-500 transition-colors"
                >
                  {post.title}
                </Link>
              </h3>

              <p className={`text-xs leading-relaxed mb-3 ${
                isDarkMode ? "text-gray-300" : "text-gray-600"
              }`}>
                {post.summary}
              </p>

              {Array.isArray(post.techStack) && post.techStack.length > 0 && (
                <div className="flex flex-wrap gap-1 mb-4">
                  {post.techStack.slice(0, 3).map((tech, idx) => (
                    <span
                      key={idx}
                      className={`rounded px-2 py-0.5 text-[10px] font-medium ${
                        isDarkMode
                          ? "bg-gray-700/70 text-amber-300"
                          : "bg-amber-50 text-amber-800 border border-amber-100"
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <Link
              to={`/blogs/${post.slug}`}
              className={`inline-flex items-center gap-1.5 text-xs font-semibold transition-colors ${
                isDarkMode ? "text-amber-400 hover:text-amber-300" : "text-amber-600 hover:text-amber-700"
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              Read →
            </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default BlogsSummarySection;
