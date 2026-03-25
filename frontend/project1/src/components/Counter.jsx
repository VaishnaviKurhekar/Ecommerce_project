import { useState } from 'react'
import './Counter.css'
import MyButton from './MyButton'
import { MdEmail } from "react-icons/md";


const Counter = () => {
 
  let a = 10
  let b = 20
  let c = a + b;
  console.log(c)

  function increment()
  {
    setCount(count+1)
  }
  function decrement()
  {
    setCount(count-1)
  }
  function incrementby2()
  {
    setCount(count+2)
  }
  function decrementby2()
  {
    setCount(count-2)
  }
  const [count,setCount]=useState(0)
    return (
      <div>
        <MyButton text="Increment" handleClick={increment}>
        <div>
        <h1>This is children prop</h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quasi, maiores!</p>
        </div>
      </MyButton>
        <button onClick={incrementby2}>Incrementby2</button>
        <button onClick={decrement}>Decrement</button>
        <button onClick={decrementby2}>Decrementby2</button>
        <MyButton icon={<MdEmail />}/>
        <span>{count}</span>
      </div>
    )
}
export default Counter
