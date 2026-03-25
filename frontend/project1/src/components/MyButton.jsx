import React from 'react'
import './MyButton.css'
const MyButton = (props) => {
  ////const MyButton = ({handleClick,text,children}) => {
  return (
   <>
   {/* <button onclick={props.handleClick}>{props.text}</button> */}
    {/* <button onClick={props.handleClick}>{props.children}</button>  */}
    {/* <button onClick={handleClick}>{children}</button> */}
     <button>{props.icon}</button>
   </>
  )
}

export default MyButton
