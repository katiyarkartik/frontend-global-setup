import React, { createContext, useContext, useState } from "react";

const LoaderContext = createContext();

export const LoaderProvider = ({ children }) => {

  const [visible, setVisible] = useState(false);

  const showLoader = () => {setVisible(true)};
  const hideLoader = () => setVisible(false);
  console.log(visible);
  

  return (
    <LoaderContext.Provider value={{ visible, showLoader, hideLoader }}>
      {children}
    </LoaderContext.Provider>
  );
};

export const useLoader = () => {
  const context = useContext(LoaderContext);
  if (!context) {
    throw new Error("useLoader must be used within a LoaderProvider");
  }
  return context;
};
