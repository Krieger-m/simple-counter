'use client'

import { useState } from "react";
import Counter from "./Counter";

const CounterContainer = () => {
  const [count, setCount] = useState(0);

  return (
    <Counter
      count={count}
      onIncrease={() => setCount((prev) => prev + 1)}
      onDecrease={() => setCount((prev) => prev - 1)}
    />
  );
};

export default CounterContainer;
