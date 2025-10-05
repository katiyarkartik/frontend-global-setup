import React from 'react'
import ToggleThemeButton from '../../../../common/components/ToggleButton'
import Text from '../../../../common/components/Text'
import useTheme from '../../../../global/Theme/ThemeContext'
const ThemeToggle = () => {
  const {theme}=useTheme()
  return (
    <div>
      <Text color={theme.text}>Dark Mode :</Text><ToggleThemeButton/>
    </div>
  )
}

export default ThemeToggle
