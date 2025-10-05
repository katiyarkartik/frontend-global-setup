// src/components/CustomToast.js
import React, { useState } from "react";
import { ellipseString } from "../../../utils/UtilityFunctions";
const CustomToast = ({
  title,
  subtitle,
  buttonText,
//   backgroundColor,
//   textColor,
//   buttonBackgroundColor,
//   buttonTextColor,
  onClick,
//   secondaryButtonBackgroundColor,
//   secondaryButtonTextColor,
  secondaryOnClick,
  stausCode,
  
}) => {
  const [toastStyle, setToastStyle] = useState({
    backgroundColor: "",
    textColor: "",
    buttonBackgroundColor: "",
    buttonTextColor: "",
    title: "",
    subtitle: "",
    secondaryButtonBackgroundColor: "",
    secondaryButtonTextColor: "",
    stausCode:0
  });

  switch (stausCode) {
    case 0:
  }
  return (
    <div style={{ color: "#fff" }}>
      <h4 style={{ margin: "0 0 5px 0" }}>{ellipseString(title,14)}</h4>
      <p style={{ margin: "0 0 10px 0", fontSize: "0.9rem", opacity: 0.8 }}>
        {ellipseString(subtitle,30)}
      </p>
      {buttonText && onClick && (
        <button
          onClick={onClick}
          style={{
            backgroundColor: "#00c4ff",
            color: "#fff",
            border: "none",
            padding: "6px 12px",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          {buttonText}
        </button>
      )}
    </div>
  );
};

export default CustomToast;
