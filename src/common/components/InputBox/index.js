import React from "react";
import Icon from "../../assets/Icons";
import styles from "./styles";
const InputBox = ({
  mainContainer,
  bgColor,
  inputContainerStyle,
  textColor,
  onFocusTextColor,
  borderColor,
  onFocusBorderColor,
  leftIconContainer,
  leftIcon,
  rightIconContainer,
  rightIcon,
  style = {},
  placeholder,
  handleChange,
  name,
  type,
}) => {
  return (
    <div style={{ ...styles.mainContainerStyle, ...mainContainer }}>
      {leftIcon && (
        <div style={{ ...styles.leftIconstyle, ...leftIconContainer }}>
          {leftIcon}
        </div>
      )}

      <input
        type={type}
        placeholder={placeholder}
        style={{ ...styles.inputStyle }}
        onChange={handleChange}
        name={name}
      />
       {rightIcon && (
        <div style={{ ...styles.rightIconstyle, ...rightIconContainer }}>
          {leftIcon}
        </div>
      )}
    </div>
  );
};

export default InputBox;
