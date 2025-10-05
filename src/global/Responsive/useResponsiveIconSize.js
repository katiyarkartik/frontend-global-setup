import { useState, useEffect } from 'react';
import breakpoints from './breakpoints';
import IconSizes from '../../common/assets/IconsSizes'; 

const useResponsiveIconSize = (sizeType) => {
  const [screenWidth, setScreenWidth] = useState(window.innerWidth);

  const getBreakpointCategory = () => {
    if (screenWidth <= breakpoints.xs) return 'xs';
    if (screenWidth <= breakpoints.sm) return 'sm';
    if (screenWidth <= breakpoints.md) return 'md';
    if (screenWidth <= breakpoints.lg) return 'lg';
    return 'xl';
  };

  const [category, setCategory] = useState(getBreakpointCategory());

  useEffect(() => {
    const handleResize = () => {
      setScreenWidth(window.innerWidth);
      setCategory(getBreakpointCategory());
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [screenWidth]);

  // Fetch the appropriate size based on the sizeType (small, medium, large, etc.) and screen category
  return IconSizes[sizeType][category];
};

export default useResponsiveIconSize;
