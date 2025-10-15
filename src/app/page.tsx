
import styles from "./page.module.css";
import CounterContainer from "@/components/CounterContainer";


export default function Home() {
  return (
    <div className={styles.page}>
      <CounterContainer  />
    </div>
  );
}
