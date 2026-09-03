import { CirclePlayIcon } from 'lucide-react';
import { Button } from '../Button';
import { Cycles } from '../Cycles';
import { DefaultInput } from '../DefaultInput';
import styles from './styles.module.css';
import { useTaskContext } from '../../contexts/TaskContext';

export function Form() {
  const {state, setState} = useTaskContext();
  function handleClick() {
    setState(prevValue => {
      return {
        ...prevValue,
        formattedSecondsRemaining: '21:31'
      };
    });
  }

  return <form className={styles.form_home} action="">
    <button type='button' onClick={handleClick}>Change</button>
    <div className={styles.formRow}>
      <DefaultInput id="taskName" type="text" labelText='Task:' title='Task Name' placeholder='Digite o nome da task'/>
    </div>

    <div className={styles.formRow}>
      <p>Primeiro ponteiro {state.config.workTime}min</p>
    </div>

    <div className={styles.formRow}>
      <Cycles />
    </div>

    <div className={styles.formRow}>
      <Button icon={<CirclePlayIcon/>}></Button>
    </div>
  </form>
}
