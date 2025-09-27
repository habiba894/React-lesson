import React from 'react'

let Ccomponent = (props) => {
     console.log(props);
  return (
    <h1>Welcome {props.myname} , my message {props.message}</h1>

  )
}

export default Ccomponent
