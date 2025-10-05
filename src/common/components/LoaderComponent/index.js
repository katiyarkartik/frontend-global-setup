import React from "react";
import "./styles.css";
import Text from "../Text";
const Loader = () => {
  return (
    <div className="overlay">
      <div className="loader"></div>
      <Text>Please Wait!</Text>
    </div>
  );
};

export default Loader;
