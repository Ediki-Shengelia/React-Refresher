import { useState } from "react";

function Counter(){
    const [x,setX]=useState(0);
    return <div>
        <h2>count: {x}</h2>
    <button onClick={()=>setX(prev=>prev+1)}>+</button>
    <button onClick={()=>setX(prev=>prev-1)}>-</button>
    </div>
}

export default Counter;