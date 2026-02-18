import React from 'react'

const Controls = ({plus,minus}) => {
  return (
    <div>
      <button onClick={plus}>+</button>
      <button onClick={minus}>-</button>
    </div>
  )
}

export default Controls
