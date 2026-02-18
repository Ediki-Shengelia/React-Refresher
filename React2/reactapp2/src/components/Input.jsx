import React from 'react'

const Input = ({onChange,value}) => {
  return (
    <div>
      <input type="text" value={value} onChange={onChange} />

    </div>
  )
}

export default Input
