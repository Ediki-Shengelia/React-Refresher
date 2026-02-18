import React, { useState } from "react";
import Input from "./Input";
import Output from "./Output";

const Parent = () => {
  const [data, setData] = useState("");
  return (
    <div>
    <Input value={data} onChange={(e) => setData(e.target.value)} />
      <Output value={data} clear={() => setData("")} />
    </div>
  );
};

export default Parent;
