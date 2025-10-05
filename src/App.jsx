import React from "react";
import useTheme from "./global/Theme/ThemeContext.jsx";
import ThemeToggle from "./packages/Settings/Components/Toggle/index.js";
import Login from "./packages/Authentication/Pages/LoginPage/index.js";
import AppRoutes from "./routes/AppRoutes.js";

const App = () => {
  const { theme} = useTheme();

  return (
    <div style={{ backgroundColor: theme.background }}>
      <AppRoutes/>
    </div>
  );
};

export default App;
