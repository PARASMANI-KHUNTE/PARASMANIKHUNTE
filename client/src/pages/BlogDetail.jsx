import React from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileText,
  Github,
  Layers,
  Linkedin,
  Mail
} from "lucide-react";
import { blogs } from "../data/blogs";
import { profile } from "../data/profile";
import { useTheme } from "../context/ThemeContext";
import MermaidDiagram from "../components/MermaidDiagram";
import ReadingProgress from "../components/common/ReadingProgress";

const BlogDetail = () => {
  const { slug } = useParams();
  const { isDarkMode } = useTheme();

  const postIndex = blogs.findIndex((b) => b.slug === slug);
  const post = postIndex >= 0 ? blogs[postIndex] : null;
  const prevPost = postIndex > 0 ? blogs[postIndex - 1] : null;
  const nextPost = postIndex >= 0 && postIndex < blogs.length - 1 ? blogs[postIndex + 1] : null;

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
      <ReadingProgress />
      <article className="container mx-auto max-w-4xl">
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

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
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
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-medium text-sm transition-colors"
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
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-medium transition-colors ${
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
                title={post.liveUrl.includes("onrender.com") ? "Hosted on Render free tier (may take ~30s to wake)" : "Open live demo"}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-medium transition-colors ${
                  isDarkMode
                    ? "bg-gray-800 border-gray-700 text-white hover:bg-gray-700"
                    : "bg-white border-gray-300 text-gray-800 hover:bg-gray-50"
                }`}
              >
                <ExternalLink className="w-4 h-4" />
                {post.liveUrl.includes("onrender.com") ? "Live Demo (Render Free Tier)" : "Live Demo"}
              </a>
            )}
            {post.certificateUrl && (
              <a
                href={post.certificateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-medium transition-colors ${
                  isDarkMode
                    ? "bg-gray-800 border-gray-700 text-amber-300 hover:bg-gray-700"
                    : "bg-white border-gray-300 text-amber-700 hover:bg-gray-50"
                }`}
              >
                <FileText className="w-4 h-4" />
                View Certificate
              </a>
            )}
          </div>
        </header>

        {/* Key Highlights / Metrics */}
        {Array.isArray(post.metrics) && post.metrics.length > 0 && (
          <section className="mb-10">
            <h2 className="text-xl font-bold mb-4">Key Highlights</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {post.metrics.map((metric, idx) => (
                <div
                  key={idx}
                  className={`p-4 rounded-2xl border ${
                    isDarkMode ? "bg-gray-800/60 border-gray-700" : "bg-white border-gray-200"
                  }`}
                >
                  <div className="text-lg sm:text-xl font-extrabold text-amber-500 mb-1">
                    {metric.value}
                  </div>
                  <div className={`text-xs font-medium ${isDarkMode ? "text-gray-400" : "text-gray-600"}`}>
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Screenshots Gallery */}
        {Array.isArray(post.screenshots) && post.screenshots.length > 0 && (
          <section className="mb-10">
            <h2 className="text-xl font-bold mb-4">Visual Preview</h2>
            <div className={`grid grid-cols-1 ${post.screenshots.length > 1 ? "md:grid-cols-2" : ""} gap-4`}>
              {post.screenshots.map((shot, idx) => (
                <figure
                  key={idx}
                  className={`overflow-hidden rounded-2xl border ${
                    isDarkMode ? "bg-gray-800/40 border-gray-800" : "bg-white border-gray-200"
                  }`}
                >
                  <img
                    src={shot.src}
                    alt={shot.caption || `${post.title} preview ${idx + 1}`}
                    loading="lazy"
                    className="w-full aspect-video object-cover object-top"
                  />
                  {shot.caption && (
                    <figcaption className={`px-4 py-2.5 text-xs font-medium ${
                      isDarkMode ? "text-gray-400" : "text-gray-600"
                    }`}>
                      {shot.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          </section>
        )}

        {/* System Architecture Diagram */}
        {post.architectureMermaid && (
          <section className="mb-10">
            <h2 className="text-xl font-bold mb-4">System Architecture</h2>
            <div className={`p-6 rounded-2xl border ${
              isDarkMode ? "bg-gray-800/40 border-gray-800" : "bg-white border-gray-200"
            }`}>
              <MermaidDiagram chart={post.architectureMermaid} isDarkMode={isDarkMode} />
            </div>
          </section>
        )}

        {/* Detailed Engineering Sections */}
        {post.sections.length > 1 && (
          <nav
            aria-label="On this page"
            className={`mb-8 p-4 rounded-2xl border ${
              isDarkMode ? "bg-gray-800/40 border-gray-800" : "bg-white border-gray-200"
            }`}
          >
            <div className="text-xs font-semibold uppercase tracking-wider text-amber-500 mb-2">
              On this page
            </div>
            <ul className="flex flex-wrap gap-x-5 gap-y-1.5 text-sm">
              {post.sections.map((section, idx) => (
                <li key={idx}>
                  <a
                    href={`#section-${idx}`}
                    className={`hover:text-amber-500 transition-colors ${
                      isDarkMode ? "text-gray-300" : "text-gray-700"
                    }`}
                  >
                    {section.heading}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <div className="space-y-6 mb-10">
          {post.sections.map((section, idx) => (
            <section
              key={idx}
              id={`section-${idx}`}
              className={`scroll-mt-24 p-6 rounded-2xl border ${
                isDarkMode
                  ? "bg-gray-800/40 border-gray-800 text-gray-300"
                  : "bg-white border-gray-200 text-gray-700"
              }`}
            >
              <h2 className={`text-xl font-bold mb-3 ${isDarkMode ? "text-white" : "text-gray-900"}`}>
                {section.heading}
              </h2>
              {section.body && <p className="leading-relaxed mb-3 last:mb-0">{section.body}</p>}
              {Array.isArray(section.bullets) && section.bullets.length > 0 && (
                <ul className="space-y-2 mt-2 list-disc pl-5">
                  {section.bullets.map((item, bIdx) => (
                    <li key={bIdx} className="leading-relaxed text-sm sm:text-base">
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {/* Technology Stack */}
        {Array.isArray(post.techStack) && post.techStack.length > 0 && (
          <section className="mb-12">
            <h2 className="text-xl font-bold mb-3">Technology Stack</h2>
            <div className="flex flex-wrap gap-2">
              {post.techStack.map((item, index) => (
                <span
                  key={index}
                  className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold border ${
                    isDarkMode
                      ? "bg-gray-800 text-amber-300 border-gray-700"
                      : "bg-white text-gray-800 border-gray-200 shadow-sm"
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-500" />
                  {item}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Contact / Resume CTA */}
        <section
          className={`mb-10 p-6 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
            isDarkMode
              ? "bg-amber-500/5 border-amber-500/20"
              : "bg-amber-50/70 border-amber-200"
          }`}
        >
          <div>
            <h2 className="text-lg font-bold mb-1">
              Interested in discussing this system?
            </h2>
            <p className={`text-sm ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}>
              {profile.availability || "I'm open to SDE-1, Backend, and Full-Stack opportunities."}
            </p>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-semibold transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              Email Me
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border text-xs font-semibold transition-colors ${
                isDarkMode
                  ? "bg-gray-800 border-gray-700 text-gray-200 hover:bg-gray-700"
                  : "bg-white border-gray-300 text-gray-700 hover:bg-gray-50"
              }`}
            >
              <Linkedin className="w-3.5 h-3.5" />
              LinkedIn
            </a>
            <a
              href={profile.resumePdf}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border text-xs font-semibold transition-colors ${
                isDarkMode
                  ? "bg-gray-800 border-gray-700 text-gray-200 hover:bg-gray-700"
                  : "bg-white border-gray-300 text-gray-700 hover:bg-gray-50"
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              Resume
            </a>
          </div>
        </section>

        {/* Footer Prev / Next Navigation */}
        <div className="pt-8 border-t border-gray-200 dark:border-gray-800 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-sm font-semibold">
          {prevPost ? (
            <Link
              to={`/blogs/${prevPost.slug}`}
              className={`inline-flex items-center gap-2 ${
                isDarkMode ? "text-amber-400 hover:text-amber-300" : "text-amber-600 hover:text-amber-700"
              }`}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{prevPost.title}</span>
            </Link>
          ) : (
            <Link
              to="/blogs"
              className={isDarkMode ? "text-amber-400 hover:text-amber-300" : "text-amber-600 hover:text-amber-700"}
            >
              ← All Blogs
            </Link>
          )}

          {nextPost && (
            <Link
              to={`/blogs/${nextPost.slug}`}
              className={`inline-flex items-center gap-2 sm:text-right ${
                isDarkMode ? "text-amber-400 hover:text-amber-300" : "text-amber-600 hover:text-amber-700"
              }`}
            >
              <span>{nextPost.title}</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </Link>
          )}
        </div>
      </article>
    </div>
  );
};

export default BlogDetail;
