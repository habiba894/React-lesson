/*import React, { useEffect, useState } from 'react'

function Hcomponent() {
    const [counter , setCounter] = useState(1);
    const decreaseCounter = () => {
        setCounter(counter - 1)
    }
  useEffect(()=>{
    console.log("component did mount");
  },[counter])
  return (
    <>
     <div>
        <button onClick={()=>{
            setCounter(counter + 1)
        }}>+</button>
        <span>{counter}</span>
        <button onClick={() => {
              decreaseCounter(counter-1)
        }}>-</button>
     </div>
    </>
   
  )
}

export default Hcomponent*/