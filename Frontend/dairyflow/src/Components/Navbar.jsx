import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useApp } from "../context/AppContext";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { darkMode, toggleTheme } = useApp();
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="w-full bg-white/80 dark:bg-gray-900/80 backdrop-blur-md shadow-sm px-8 py-4 flex justify-between items-center sticky top-0 z-50">

      <Link to="/" className="text-2xl font-extrabold text-emerald-600">
        🥛 DairyFlow
      </Link>

      {/* Desktop Links */}
      <div className="hidden md:flex gap-6 text-gray-700 dark:text-gray-200 font-medium">
        <Link to="/">Home</Link>
        <Link to="/plans">Plans</Link>
        <Link to="/subscription">Subscribe</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/tracking">Tracking</Link>
        <Link to="/admin">Admin</Link>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-4">

        <button
          onClick={toggleTheme}
          className="px-4 py-2 rounded-full bg-emerald-100 dark:bg-gray-800 text-emerald-700 dark:text-yellow-300 font-semibold"
        >
          {darkMode ? "☀️ Light" : "🌙 Dark"}
        </button>

        {/* NOT LOGGED IN */}
        {!token ? (
          <div className="flex gap-2">
            <Link
              to="/login"
              className="bg-emerald-600 text-white px-4 py-2 rounded-xl font-semibold hover:bg-emerald-700"
            >
              Login
            </Link>

            <Link
              to="/signup"
              className="border border-emerald-600 text-emerald-600 px-4 py-2 rounded-xl font-semibold hover:bg-emerald-600 hover:text-white"
            >
              Signup
            </Link>
          </div>
        ) : (
          <>
            {/* USER */}
            <div className="w-9 h-9 bg-gradient-to-r from-emerald-500 to-sky-500 text-white flex items-center justify-center rounded-full font-bold">
              {user?.name?.charAt(0) || "U"}
            </div>

            {/* LOGOUT */}
            <button
              onClick={handleLogout}
              className="bg-red-500 text-white px-3 py-2 rounded-xl font-semibold hover:bg-red-600"
            >
              Logout
            </button>
          </>
        )}

        {/* Mobile Menu */}
        <button
          className="md:hidden text-2xl dark:text-white"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="absolute top-16 left-0 w-full bg-white dark:bg-gray-900 shadow-md flex flex-col items-center gap-4 py-4 md:hidden text-gray-700 dark:text-gray-200">

          <Link to="/">Home</Link>
          <Link to="/plans">Plans</Link>
          <Link to="/subscription">Subscribe</Link>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/tracking">Tracking</Link>
          <Link to="/admin">Admin</Link>

          {!token && <Link to="/login">Login</Link>}
          {!token && <Link to="/signup">Signup</Link>}

        </div>
      )}
    </nav>
  );
}

export default Navbar;