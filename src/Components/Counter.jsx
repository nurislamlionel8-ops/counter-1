import React, { useEffect, useState } from 'react'

const Counter = () => {

    const [state, setState] = useState(0)


    useEffect(() => {
        alert('our count exchange')
    }, [state])
  return (
    <div>
        <h1>Count: {state}</h1>
        <button onClick={() => setState(state + 1)}>+</button>
        <button onClick={() => setState(state - 1)}>-</button>
        

    </div>
  )
}

export default Counter