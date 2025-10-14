'use client'


import { useState } from "react";



interface CounterProps {
  countValue?: number;
}

const Counter = ({ countValue = 0 }: CounterProps) => {

  const [count, setCount] = useState<number>(countValue);

  const handleIncrease = () => {
    setCount((count) => count + 1);
  };

  const handleDecrease = () => {
    setCount((count) => count - 1);
  }

  return (
    <section
      data-test="counter-section"
    >
      <div >
        <p >Count:</p>
        <div
          data-test="valueDiv"
        >
          {count}
        </div>
        <button onClick={handleIncrease} >
          increase
        </button>
        <button onClick={handleDecrease} >
          decrease
        </button>
      </div>
    </section>
  );
};

export default Counter;
