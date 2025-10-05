import React from 'react';
import useTheme from '../../../global/Theme/ThemeContext'; 
const ToggleThemeButton = ({width, height, borderRadius,backgroundColorDark, backgroundColorLight}) => {
  const { toggleTheme, themeName } = useTheme();

  const isDark = themeName === 'dark';

  return (
    <div
      onClick={toggleTheme}
      style={{
        width: '40px',
        height: '20px',
        borderRadius: '50px',
        backgroundColor: isDark ? '#444' : '#ddd',
        display: 'flex',
        alignItems: 'center',
        justifyContent: isDark ? 'flex-end' : 'flex-start',
        padding: '5px',
        cursor: 'pointer',
        transition: 'all 2s ease',
        position: 'relative',
      }}
    >
      <div
        style={{
          height: '18px',
          width: '20px',
          borderRadius: '50%',
          backgroundColor: isDark ? '#fff' : '#000',
          color: isDark ? '#000' : '#fff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '14px',
          transition: 'all 0.3s ease',
        }}
      >
        
      </div>
    </div>
  );
};

export default ToggleThemeButton;
