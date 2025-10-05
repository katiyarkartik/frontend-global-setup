import React from 'react'
import styles from "./styles";
const Button = ({
  title,
  icon
}) => {
  return (
    <div style={{backgroundColor:"grey"}}>
      <button>{icon}{title}</button>
    </div>
  )
}

export default Button
