import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Home } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

const NotFound = () => {
  const { isDarkMode } = useTheme();

  return (
    <div
      className={`min-h-[75vh] flex flex-col items-center justify-center px-6 py-24 text-center transition-colors duration-200 ${
        isDarkMode ? "bg-gray-900 text-white" : "bg-gray-50 text-gray-900"
      }`}
    >
      <span className="text-xs font-semibold uppercase tracking-wider text-amber-500 mb-3">
        404
      </span>
      <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4">
        Page Not Found
      </h1>
      <p className={`max-w-md mb-8 text-base ${isDarkMode ? "text-gray-400" : "text-gray-600"}`}>
        The page you requested does not exist or has moved.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-semibold text-sm transition-colors"
        >
          <Home className="w-4 h-4" />
          Back to Home
        </Link>
        <Link
          to="/projects"
          className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border text-sm font-medium transition-colors ${
            isDarkMode
              ? "border-gray-700 bg-gray-800 text-gray-200 hover:bg-gray-700"
              : "border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
          }`}
        >
          <ArrowLeft className="w-4 h-4" />
          View Projects
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
