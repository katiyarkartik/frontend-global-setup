import React from "react";
import { FaHome, FaUser, FaEnvelope } from "react-icons/fa";
import useResponsiveIconSize from "../../global/Responsive/useResponsiveIconSize";
import { MdOutlineMarkEmailUnread } from "react-icons/md";
import { MdOutlineMail } from "react-icons/md";
import { IoLanguage } from "react-icons/io5";

const iconComponents = {
  Home: FaHome,
  User: FaUser,
  Mail: MdOutlineMail,
  Language:IoLanguage,
};

// Higher-Order Component to wrap each icon with responsive size logic
const createResponsiveIcon = (IconComponent) => {
  return ({ size = "medium", ...props }) => {
    const responsiveSize = useResponsiveIconSize(size);
    return <IconComponent size={responsiveSize} {...props} />;
  };
};

// Create a centralized Icon object with dynamic size handling
const Icon = Object.keys(iconComponents).reduce((acc, iconName) => {
  acc[iconName] = createResponsiveIcon(iconComponents[iconName]);
  return acc;
}, {});

export default Icon;
