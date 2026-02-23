import React, { useEffect, useState } from "react";
import { Link, NavLink, Route, Routes } from "react-router-dom";
import { AuthProvider, useAuth } from "./AuthContext";
import HomePage from "./pages/HomePage";
import BlogPage from "./pages/BlogPage";
import VideosPage from "./pages/VideosPage";
import BooksPage from "./pages/BooksPage";
import CoursesPage from "./pages/CoursesPage";
import ServicesPage from "./pages/ServicesPage";
import TutoringPage from "./pages/TutoringPage";
import DashboardPage from "./pages/DashboardPage";

const NavBar = ({ theme, onToggleTheme }) => {
  const { user, logout } = useAuth();

  const linkClass =
    "text-sm font-medium text-slate-300 hover:text-white px-3 py-2 rounded-md hover:bg-slate-800 transition-colors";

  return (
    <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2">
          {/* <span className="h-10 w-10 rounded-full bg-black flex items-center justify-center text-xs font-bold">
            <img 
                src="/logo.png"   // put your image path here
                alt="CodeWithBisht Logo"
                className="h-full w-full object-cover"
              />
          </span> */}
          <span className="h-12 w-12 rounded-full overflow-hidden bg-black flex items-center justify-center">
            <img 
              src="/logo.png"
              alt="CodeWithBisht Logo"
              className="h-full w-full object-contain scale-100"
            />
          </span>
          <span className="font-semibold text-lg tracking-tight">
            CodewithBisht
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-1">
          <NavLink to="/blog" className={linkClass}>
            Blog
          </NavLink>
          <NavLink to="/videos" className={linkClass}>
            Videos
          </NavLink>
          <NavLink to="/books" className={linkClass}>
            Books
          </NavLink>
          <NavLink to="/courses" className={linkClass}>
            Courses
          </NavLink>
          <NavLink to="/services" className={linkClass}>
            Services
          </NavLink>
          <NavLink to="/tutoring" className={linkClass}>
            Tutoring
          </NavLink>
        </nav>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-300 bg-white/80 text-slate-700 hover:border-indigo-400 hover:bg-white dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:bg-slate-900 transition-colors"
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          >
            {theme === "dark" ? (
              // Sun icon
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
              >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 3v2.5M12 18.5V21M4.22 4.22l1.77 1.77M17.99 17.99l1.79 1.79M3 12h2.5M18.5 12H21M4.22 19.78l1.77-1.77M17.99 6.01l1.79-1.79" />
              </svg>
            ) : (
              // Moon icon
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
              >
                <path d="M21 12.79A8 8 0 0 1 12.21 3 6.5 6.5 0 1 0 21 12.79Z" />
              </svg>
            )}
          </button>
          {user ? (
            <>
              <NavLink to="/dashboard" className={linkClass}>
                Dashboard
              </NavLink>
              <button
                onClick={logout}
                className="text-xs px-3 py-1 rounded-full border border-slate-700 text-slate-300 hover:bg-slate-800"
              >
                Logout
              </button>
            </>
          ) : (
            <span className="text-xs text-slate-400">
              {/* Sign in via Django admin for now */}
            </span>
          )}
        </div>
      </div>
    </header>
  );
};

const AppShell = () => {
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    const stored = localStorage.getItem("theme");
    if (stored === "light" || stored === "dark") {
      setTheme(stored);
      return;
    }
    const prefersDark = window.matchMedia?.("(prefers-color-scheme: dark)").matches;
    setTheme(prefersDark ? "dark" : "light");
  }, []);

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <div className="min-h-screen flex flex-col">
      <NavBar theme={theme} onToggleTheme={toggleTheme} />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/videos" element={<VideosPage />} />
          <Route path="/books" element={<BooksPage />} />
          <Route path="/courses" element={<CoursesPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/tutoring" element={<TutoringPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
        </Routes>
      </main>
      <footer className="border-t border-slate-800 py-4 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} CodewithBisht · Automation, Data &amp; Transformation.
      </footer>
    </div>
  );
};

const App = () => (
  <AuthProvider>
    <AppShell />
  </AuthProvider>
);

export default App;

