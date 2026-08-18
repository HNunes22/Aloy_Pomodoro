import { DefaultInput } from '../DefaultInput';
import styles from './styles.module.css';

export function Form() {
  return <form className={styles.form_home} action="">

    <div className={styles.formRow}>
      <DefaultInput id="taskName" type="text" labelText='Task:' title='Task Name' placeholder='Digite o nome da task'/>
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
