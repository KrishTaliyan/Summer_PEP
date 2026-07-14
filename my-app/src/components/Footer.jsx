import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

function Footer() {
  const { darkMode } = useContext(ThemeContext);

  return (
    <footer
      className={`mt-10 py-5 text-center ${
        darkMode
          ? "bg-gray-800 text-white"
          : "bg-gray-200 text-black"
      }`}
    >
      <h2 className="text-lg font-semibold">
        React Router Practice
      </h2>

      <p className="text-sm">
        © 2026 All Rights Reserved
      </p>
    </footer>
  );
}

export default Footer;