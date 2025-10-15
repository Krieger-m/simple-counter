import styles from '@/components/counterStyle.module.css'

interface CounterProps {
  count: number;
  onIncrease: () => void;
  onDecrease: () => void;
}

const Counter = ({ count, onIncrease, onDecrease }: CounterProps) => {
  return (
    <section data-test="counter-section">
      <div className={styles.border_pad}>
        <p>Count:</p>
        <div data-test="valueDiv" className={styles.border_pad}>{count}</div>
        <button onClick={onIncrease}>increase</button>
        <button onClick={onDecrease}>decrease</button>
      </div>
    </section>
  );
};

export default Counter;
