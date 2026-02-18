import React from "react";
import { useForm } from "../hooks/useForm";

const Login = () => {
  const { values, handleChange, reset } = useForm({
    email: "",
    password: "",
  });
  function handleSubmit(e){
    e.preventDefault();
    console.log(values);
    reset();
  }
  return <form onSubmit={handleSubmit}>
    <input type="text" name="email" value={values.email} onChange={handleChange}  />
    <input type="password" name="password" value={values.password} onChange={handleChange} id="" />
    <button>login</button>
  </form>;
};

export default Login;
