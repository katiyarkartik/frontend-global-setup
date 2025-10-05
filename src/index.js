import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { ThemeProvider } from "./global/Theme/ThemeContext.jsx";
import "./index.css";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { LoaderProvider } from "./global/Loader/LoaderContext.js";
import ShowLoaderGlobal from "./global/Loader/ShowLoaderContext.js";
import { BrowserRouter } from "react-router-dom";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <LoaderProvider>
        <ThemeProvider>
          <ToastContainer />
          <ShowLoaderGlobal />
          <App />
        </ThemeProvider>
      </LoaderProvider>
    </BrowserRouter>
  </React.StrictMode>
);
