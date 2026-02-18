import React, { useEffect, useState } from "react";

const EffectDemo = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Everything rendered");
  });
  useEffect(() => {
    console.log("Component mounted");
  }, []);

  useEffect(()=>{
      console.log("Count changed:", count);

  },[count])
  return (
    <div style={{ padding: 40 }}>
      <h2>Useefect DEMO</h2>
      <p>count {count}</p>
      <button onClick={() => setCount(count + 1)}>+</button>
    </div>
  );
};

export default EffectDemo;
