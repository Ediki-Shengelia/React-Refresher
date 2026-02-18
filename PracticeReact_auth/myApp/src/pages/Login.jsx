import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { path } from "../routes/web";

const Login = () => {
  const navigate = useNavigate();
  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
  });

  function changeFunc(e) {
    const { name, value } = e.target;
    setData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }
  function submit(e) {
    e.preventDefault();
    const email = localStorage.getItem("email");
    const password = localStorage.getItem("password");
    if (email == data.email && password == data.password) {
      navigate(path.dashboard);
    }
  }
  return (
    <div>
      <h1>Login</h1>
      <form onSubmit={submit}>
        <input type="email" name="email" onChange={changeFunc} id="" />
        <br />
        <input type="password" name="password" onChange={changeFunc} id="" />
        <br />
        <button>register</button>
      </form>
    </div>
  );
};

export default Login;
