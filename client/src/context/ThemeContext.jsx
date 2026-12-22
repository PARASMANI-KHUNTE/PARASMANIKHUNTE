import React, { createContext, useContext, useState, useEffect } from "react";

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  // Always start with true to match SSR output and avoid hydration mismatches
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [hasHydrated, setHasHydrated] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedTheme = window.localStorage?.getItem("theme");
      if (savedTheme === "light") {
        setIsDarkMode(false);
      } else if (savedTheme === "dark") {
        setIsDarkMode(true);
      } else if (window.matchMedia) {
        setIsDarkMode(window.matchMedia("(prefers-color-scheme: dark)").matches);
      }
      setHasHydrated(true);
    }
  }, []);

  const toggleTheme = () => {
    setIsDarkMode((prev) => !prev);
  };

  useEffect(() => {
    if (!hasHydrated || typeof window === "undefined") return;
    window.localStorage?.setItem("theme", isDarkMode ? "dark" : "light");
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode, hasHydrated]);

  return (
    <ThemeContext.Provider value={{ isDarkMode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
