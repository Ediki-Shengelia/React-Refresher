import { useState } from "react";

function Form2(){
    const [user,setUser]=useState({
        name:"",
        email:""
    });
    return <div>
        <h3>{user.name}</h3>
        <h3>{user.email}</h3>
        <input type="text"
         name="name"
         placeholder="name"
         onChange={(e)=>setUser({...user,name:e.target.value})}
        />
        <input type="email" 
        placeholder="email"
        name="email"
        onChange={(e)=>setUser({...user,email:e.target.value})}
        id="" />
    </div>
}
export default Form2; 