import React from 'react'

export default function Card({username,location,number}) {
  return (
    <div>
      <h1>{username}</h1>
      <h2>{location}</h2>
      <p>{number}</p>
    </div>
  )
}
