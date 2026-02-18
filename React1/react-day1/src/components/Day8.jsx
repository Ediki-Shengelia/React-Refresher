import React, { useState } from "react";
import TextInput from "./inputs/TextInput";
const Day8 = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "user",
    agree: false,
  });
  const [error, setError] = useState({});

  function validate(values) {
    const e = {};
    if (!values.name.trim()) e.name = "Name is required";
    if (!values.email.includes("@")) e.email = "Email is invalid";
    if (values.password.length < 6) e.password = "Min 6 characters";
    if (!values.agree) e.agree = "You must agree";
    return e;
  }

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  }
  function handleSubmit(e) {
    e.preventDefault();
    // console.log(form);
    const eObj = validate(form);
    setError(eObj);
    if (Object.keys(eObj).length > 0) return;
    console.log("submit", form);
  }
  return (
    <form onSubmit={handleSubmit}>
      <TextInput
        type="text"
        name="name"
        label={"name"}
        value={form.name}
        onChange={handleChange}
        placeholder="name"
        error={error.name}
      />
      <TextInput
        type="email"
        name="email"
        error={error.email}
        label={"Email"}
        value={form.email}
        onChange={handleChange}
        placeholder="email"
      />
      <TextInput
        type="password"
        name="password"
        error={error.password}
        label={"password"}
        value={form.password}
        onChange={handleChange}
        placeholder="password"
      />
      <TextInput
        type="checkbox"
        name="agree"
        error={error.agree}
        checked={form.agree}
        onChange={handleChange}
        label={"I agree"}
      />
      <button>submit</button>
    </form>
  );
};

export default Day8;
