import React from "react";

const Text = ({
  color,
  fontSize,
  lineHeight,
  children,
  fontWeight,
  style = {},
}) => {
  const textStyle = {
    color,
    fontSize,
    lineHeight,
    fontWeight,
    ...style,
  };
  return <p style={textStyle}>{children}</p>;
};

export default Text;
