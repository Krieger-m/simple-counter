'use client'


import { useState } from "react";
import {
  pad_round,
  increaseButton,
  container,
  countNormal,
  countZero,
  header,
  decreaseButton,
} from "./counterStyle.css";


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
      className={`${container} ${pad_round}`}
      data-test="counter-section"
    >
      <div >
        <p className={`${header}`}>Count:</p>
        <div
          data-test="valueDiv"
          className={
            count < 1 ? `${countZero} ${pad_round}` : `${countNormal} ${pad_round}`
          }
        >
          {count}
        </div>
        <button onClick={handleIncrease} className={`${increaseButton}`}>
          increase
        </button>
        <button onClick={handleDecrease} className={`${decreaseButton}`}>
          decrease
        </button>
      </div>
    </section>
  );
};

export default Counter;
