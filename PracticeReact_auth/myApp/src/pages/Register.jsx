import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { path } from "../routes/web";

const Register = () => {
  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const navigate = useNavigate();
  function changeFunc(e) {
    const { name, value } = e.target;
    setData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }
  function submitFunc(e) {
    e.preventDefault();
    localStorage.setItem('name',data.name);
    localStorage.setItem("email", data.email);
    localStorage.setItem("password", data.password);
    navigate(path.login);
  }
  return (
    <div>
      <h1>Register</h1>
      <form onSubmit={submitFunc}>
        <input type="text" onChange={changeFunc} name="name" id="" />

        <br />
        <input type="email" name="email" onChange={changeFunc} id="" />
        <br />
        <input type="password" name="password" onChange={changeFunc} id="" />
        <br />
        <button>register</button>
      </form>
    </div>
  );
};

export default Register;
