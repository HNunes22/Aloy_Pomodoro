import styles from "./styles.module.css";

export function Footer() {
  return (
    <footer className={styles.footerPomodoro}>
      <a href="#">Entenda como funciona a técnica pomodoro</a>

      <a href="#">Aloy Pomodoro &copy; {new Date().getFullYear()} feito com &#128156;</a>
    </footer>
  )
}