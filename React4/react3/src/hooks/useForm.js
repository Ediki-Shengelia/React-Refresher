import { useState } from "react";

export function useForm(initialValues) {
  const [values, setValues] = useState(initialValues);
  function handleChange(e) {
    const { name, value, checked, type } = e.target;
    setValues((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  }
  function reset() {
    setValues(initialValues);
  }
  return { values, handleChange, reset };
}
