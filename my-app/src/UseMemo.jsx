import React, { useMemo, useState } from "react";

const UseMemo = () => {
  const [count, setCount] = useState(0);
  const [number, setNumber] = useState(0);

  const expensiveCalculation = (num) => {
    console.log("Calculating...");

    for (let i = 0; i <= 1000000000; i++) {
      
    }

    return num * 2;
  };

  const result = useMemo(() => {
    return expensiveCalculation(number);
  }, [number]);

  return (
    <div>
      <h1>useMemo</h1>

      <h2>Counter: {count}</h2>
      <button onClick={() => setCount(count + 1)}>
        Increment Counter
      </button>

      <hr />

      <h2>Number: {number}</h2>
      <button onClick={() => setNumber(number + 1)}>
        Increment Number
      </button>

      <h2>Result: {result}</h2>
    </div>
  );
};

export default UseMemo;