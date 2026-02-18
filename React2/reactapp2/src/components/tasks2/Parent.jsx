import React, { useState } from 'react'
import Controls from './Controls'
import Display from './Display'
const Parent = () => {
    const [count,setCount]=useState(0);
  return (
    <div>
        <Controls minus={()=>setCount(prev=>prev-1)} plus={()=>setCount(prev=>prev+1)}/>
        <Display count={count}/>
    </div>
  )
}

export default Parent
