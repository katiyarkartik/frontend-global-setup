import React, { createContext, useState, useContext } from "react";
import DarkTheme from "./DarkTheme.js";
import LightTheme from "./LightTheme.js";

// 1. Create context (initial value = null)
const ThemeContext = createContext(null);

// 2. ThemeProvider component
export const ThemeProvider = ({ children }) => {
  const [themeName, setThemeName] = useState("light");

  const toggleTheme = () => {
    setThemeName((prev) => (prev === "light" ? "dark" : "light"));
    console.log("theme==",themeName)
  };

  const theme = themeName === "light" ? LightTheme : DarkTheme;

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, themeName }}>
      {children}
    </ThemeContext.Provider>
  );
};

// 3. Custom hook to use theme
const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};

export default useTheme;
