import React, { useState } from "react";
import Auth from "./Auth";

const Form = () => {
  const [user, setUser] = useState({
    name: "",
    password: "",
  });
 const [data,setData]=useState([]);
  function change(e){
      setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  }

  function submitHandle(e) {
    e.preventDefault();
    setData(user);
  }
  return (
    <form onSubmit={submitHandle}>
      <input type="text" name="name" onChange={change} id="" />
      <br />
      <input type="password" name="password" onChange={change} id="" />
      <button type="submit">Submit</button>
      <Auth data={data}/>
    </form>
  );
};

export default Form;
