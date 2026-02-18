import React, { useState } from "react";

const Login = () => {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  function change(e) {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  }
  function submit(e) {
    e.preventDefault();
    console.log(form);
  }
  return (
    <div>
      <form onSubmit={submit}>
        <input
          type="email"
          name="email"
          placeholder="Email"
          id=""
          onChange={change}
        />
        <br />
        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={change}
          id=""
        />
        <br />
        <button>submit</button>
      </form>
    </div>
  );
};

export default Login;
