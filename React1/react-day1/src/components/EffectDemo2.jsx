import React, { useEffect, useState } from "react";

const EffectDemo2 = () => {
  const [count, setCount] = useState(() => {
    const saved = localStorage.getItem("Count");
    const n = Number(saved);
    return Number.isFinite(n) ? n : 0;
  });

  useEffect(() => {
    localStorage.setItem("Count", count);
  }, [count]);
  return (
    <div style={{ padding: 40 }}>
      <h2>useEffect Demo</h2>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>+</button>
    </div>
  );
};

export default EffectDemo2;
