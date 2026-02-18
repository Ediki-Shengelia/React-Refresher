import React from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  function submit(el) {
    el.preventDefault();
    localStorage.setItem("token", "raxca-adads");
    navigate("/dashboard");
  }
  return (
    <div>
      <form onSubmit={submit}>
        <input type="email" name="email" id="" required />
        <br />
        <input type="password" name="password" id="" required />
        <br />
        <button>login</button>
      </form>
    </div>
  );
};

export default Login;
