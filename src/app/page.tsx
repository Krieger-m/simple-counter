import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <h1>Counter:</h1>
      <p>Click to count</p>
      <input type="number" name="count-number" id="count" />
      <button type="button">Count</button>
    </div>
  );
}
