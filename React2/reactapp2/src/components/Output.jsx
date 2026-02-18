import React from "react";

const Output = ({ value,clear }) => {
  return (
    <div>
      <h1>{value}</h1>
      <button onClick={clear}>clear</button>
    </div>
  );
};

export default Output;
