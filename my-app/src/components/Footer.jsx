import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

function Footer() {
  const { darkMode } = useContext(ThemeContext);

  return (
    <footer
      className={`mt-10 py-5 text-center ${
        darkMode
          ? "bg-blue-500 text-white"
          : "bg-red-600 text-black"
      }`}
    >
      <h2 className="text-lg font-semibold">
        Krish Taliyan
      </h2>

      <p className="text-sm">
        Summer PEP
      </p>
    </footer>
  );
}

export default Footer;