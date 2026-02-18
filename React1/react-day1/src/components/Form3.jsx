import React, { useState } from 'react'

const Form3 = () => {
    const [form,setForm]=useState({
        email:"",
        password:"",
    });
    function handleChange(e){
        setForm({
            ...form,
            [e.target.name]:e.target.value
        })
    }
    function handleSubmit(e){
        e.preventDefault();
        console.log(form);
    
    }
  return (
    <form onSubmit={handleSubmit}>
        <h2>{form.email} </h2>
        <h2>{form.password}</h2>
      <input type="email" name="email" value={form.email} onChange={handleChange} id="" />
      <input type="password" name="password" value={form.password} onChange={handleChange} id="" />
      <button>submit</button>
    </form>
  )
}

export default Form3
