import React from 'react'
import {useFetch} from '../hooks/useFetch'
const Posts = () => {
  const  { data, loading, error }=useFetch("https://jsonplaceholder.typicode.com/posts");
    
  if(loading)return <p>Loading...</p>
  if(error) return <p>{error}</p>
  return (
    <div>
      {data.map((e)=>(
        <p key={e.id}>{e.title}</p>
      ))}
    </div>
  )
}

export default Posts
