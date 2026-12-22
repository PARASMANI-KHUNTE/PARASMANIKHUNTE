import React from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Clock, ExternalLink, Github, Layers } from "lucide-react";
import { blogs } from "../data/blogs";
import { useTheme } from "../context/ThemeContext";

const BlogDetail = () => {
  const { slug } = useParams();
  const { isDarkMode } = useTheme();

  const post = blogs.find((b) => b.slug === slug);

  if (!post) {
    return (
      <div
        className={`min-h-[70vh] flex flex-col items-center justify-center p-6 text-center ${
          isDarkMode ? "text-white" : "text-gray-900"
        }`}
      >
        <h1 className="text-3xl font-bold mb-4">Blog Post Not Found</h1>
        <p className={`mb-6 ${isDarkMode ? "text-gray-400" : "text-gray-600"}`}>
          The article you are looking for does not exist or has been moved.
        </p>
        <Link
          to="/blogs"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 text-white font-medium hover:bg-amber-600 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Blogs
        </Link>
      </div>
    );
  }

  return (
    <div
      className={`min-h-screen py-24 px-6 transition-colors duration-200 ${
        isDarkMode ? "bg-gray-900 text-white" : "bg-gray-50 text-gray-900"
      }`}
    >
      <article className="container mx-auto max-w-3xl">
        {/* Breadcrumb */}
        <div className="mb-8">
          <Link
            to="/blogs"
            className={`inline-flex items-center gap-2 text-sm font-medium transition-colors ${
              isDarkMode ? "text-amber-400 hover:text-amber-300" : "text-amber-600 hover:text-amber-700"
            }`}
          >
            <ArrowLeft className="w-4 h-4" />
            Back to All Blogs
          </Link>
        </div>

        {/* Header */}
        <header className="mb-10 pb-8 border-b border-gray-200 dark:border-gray-800">
          <div className="flex flex-wrap items-center gap-2.5 mb-4">
            <span
              className={`text-xs font-semibold px-3 py-1 rounded-full ${
                post.type === "Project"
                  ? isDarkMode
                    ? "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                    : "bg-amber-50 text-amber-700 border border-amber-200"
                  : isDarkMode
                  ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                  : "bg-emerald-50 text-emerald-700 border border-emerald-200"
              }`}
            >
              {post.type}
            </span>
            <span className={`text-xs font-medium ${isDarkMode ? "text-gray-400" : "text-gray-500"}`}>
              {post.tag}
            </span>
            <span className={`inline-flex items-center gap-1 text-xs ${isDarkMode ? "text-gray-400" : "text-gray-500"}`}>
              <Clock className="w-3.5 h-3.5" />
              {post.readTime}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
            {post.title}
          </h1>

          <p className={`text-base sm:text-lg leading-relaxed mb-6 ${
            isDarkMode ? "text-gray-300" : "text-gray-700"
          }`}>
            {post.summary}
          </p>

          <div className="flex flex-wrap gap-3">
            {post.projectSlug && (
              <Link
                to={`/projects/${post.projectSlug}`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-medium text-sm transition-colors"
              >
                <Layers className="w-4 h-4" />
                View Case Study
              </Link>
            )}
            {post.repoUrl && (
              <a
                href={post.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-medium transition-colors ${
                  isDarkMode
                    ? "bg-gray-800 border-gray-700 text-white hover:bg-gray-700"
                    : "bg-white border-gray-300 text-gray-800 hover:bg-gray-50"
                }`}
              >
                <Github className="w-4 h-4" />
                GitHub README
              </a>
            )}
            {post.liveUrl && (
              <a
                href={post.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-medium transition-colors ${
                  isDarkMode
                    ? "bg-gray-800 border-gray-700 text-white hover:bg-gray-700"
                    : "bg-white border-gray-300 text-gray-800 hover:bg-gray-50"
                }`}
              >
                <ExternalLink className="w-4 h-4" />
                Live Demo
              </a>
            )}
          </div>
        </header>

        {/* Sections */}
        <div className="space-y-8 mb-12">
          {post.sections.map((section, idx) => (
            <section
              key={idx}
              className={`p-6 rounded-2xl border ${
                isDarkMode
                  ? "bg-gray-800/40 border-gray-800 text-gray-300"
                  : "bg-white border-gray-200 text-gray-700"
              }`}
            >
              <h2 className={`text-xl font-bold mb-3 ${isDarkMode ? "text-white" : "text-gray-900"}`}>
                {section.heading}
              </h2>
              <p className="leading-relaxed">{section.body}</p>
            </section>
          ))}
        </div>

        {/* Footer Navigation */}
        <div className="pt-8 border-t border-gray-200 dark:border-gray-800 flex justify-between items-center text-sm font-semibold">
          <Link
            to="/blogs"
            className={isDarkMode ? "text-amber-400 hover:text-amber-300" : "text-amber-600 hover:text-amber-700"}
          >
            ← All Blogs
          </Link>
          <Link
            to="/projects"
            className={isDarkMode ? "text-amber-400 hover:text-amber-300" : "text-amber-600 hover:text-amber-700"}
          >
            All Projects →
          </Link>
        </div>
      </article>
    </div>
  );
};

export default BlogDetail;
