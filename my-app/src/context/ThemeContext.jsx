import { createContext, useState } from "react";

export const ThemeContext = createContext();

function ThemeProvider({ children }) {
  const [darkMode, setDarkMode] = useState(false);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  return (
    <ThemeContext.Provider value={{ darkMode, toggleTheme }}>
            <div
        className={`${
            darkMode
            ? "bg-red-400 text-white"
            : "bg-purple-300 text-black"
        } min-h-screen flex flex-col`}
        >
        {children}
        </div>
    </ThemeContext.Provider>
  );
}

export default ThemeProvider;