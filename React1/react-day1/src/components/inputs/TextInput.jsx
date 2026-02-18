import React from 'react'

const TextInput = ({label,error,...props}) => {
  return (
    <div style={{ marginBottom: 12 }}>
        {label && <label style={{ display: "block", marginBottom: 4 }}> {label}</label>}
        <input {...props}/>
        {error && <p  style={{ marginTop: 4 }}>{error}</p>}
    </div>
  )
}

export default TextInput
