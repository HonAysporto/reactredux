import React from 'react'

// const Button = (props) => {
    const Button = ({title, color, func}) => {
  
    
    const sayHellow = (name) => {
        alert(name)
    }
  return (
    <button onClick={func} className={color}>{title}</button>
  )
}

export default Button