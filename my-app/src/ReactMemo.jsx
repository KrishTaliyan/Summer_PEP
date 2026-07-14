import { useState } from "react";
import Child from "./Child";

const Memo = () => {
  const [count, setCount] = useState(0);

  return (
    <>
      <h1></h1>

      <h2>Count : {count}</h2>

      <button className="outline outline-red-500 bg-blue-200" onClick={() => setCount(count + 1)}>
        Increment
      </button>

      <hr />

      <Child name="Krish" />
    </>
  );
};

export default Memo; 