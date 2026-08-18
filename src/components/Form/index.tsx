import styles from './styles.module.css';

export function Form() {
  return <form className={styles.form_home} action="">

    <div className={styles.formRow}>
      <label htmlFor="taskName">
        Task:
      </label>
      <input id="taskName" type="text" />
    </div>

    <div className={styles.formRow}>
      <p>Lorem ipsum dolor sit amet.</p>
    </div>

    <div className={styles.formRow}>
      <p>Ciclos</p>
      <p>0 0 0 1 1 1 0 1</p>
    </div>

    <div className={styles.formRow}>
      <button>Submit</button>
    </div>
  </form>
}
