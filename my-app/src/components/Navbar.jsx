import { Link } from "react-router-dom";
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

function Navbar() {
  const { darkMode, toggleTheme } = useContext(ThemeContext);

  return (
    <nav className="flex justify-between items-center px-8 py-4 shadow-md">
      <h1 className="text-2xl font-bold text-blue-600">
        React App
      </h1>

      <div className="flex gap-6 font-semibold">
        <Link to="/dashboard" className="hover:text-blue-500">
          Dashboard
        </Link>
        <Link to="/" className="hover:text-blue-500">
          About
        </Link>


        <Link to="/login" className="hover:text-blue-500">
          Login
        </Link>

        <Link to="/signin" className="hover:text-blue-500">
          Sign Up
        </Link>
      </div>

      <button
        onClick={toggleTheme}
        className="bg-blue-200 rounded-lg text-white px-4 py-2 font-bold"
      >
        {darkMode ? "✨" : "🌑"}
      </button>
    </nav>
  );
}

export default Navbar;