import React from "react";
import { Link } from "react-router-dom";
import { profile } from "../data/profile";
import { useTheme } from "../context/ThemeContext";

const Footer = () => {
  const { isDarkMode } = useTheme();

  const navLinks = [
    { name: "Projects", path: "/projects" },
    { name: "Blogs", path: "/blogs" },
    { name: "Skills", path: "/skills" },
    { name: "Experience", path: "/experience" },
    { name: "Education", path: "/education" }
  ];

  return (
    <footer
      className={`py-8 px-6 transition-colors duration-200 border-t ${
        isDarkMode
          ? "bg-gray-900 border-gray-800 text-gray-400"
          : "bg-white border-gray-200 text-gray-500"
      }`}
    >
      <div className="container mx-auto max-w-5xl flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
        <div className="flex items-center gap-2">
          <Link to="/" className="text-sm font-bold tracking-tight text-amber-500 hover:text-amber-400">
            {profile.name}<span className="text-gray-400">.</span>
          </Link>
          <span>·</span>
          <span>© {new Date().getFullYear()}</span>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="hover:text-amber-500 transition-colors font-medium"
            >
              {link.name}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
