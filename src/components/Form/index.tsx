import { CirclePlayIcon, StopCircleIcon } from 'lucide-react';
import { Button } from '../Button';
import { Cycles } from '../Cycles';
import { DefaultInput } from '../DefaultInput';
import styles from './styles.module.css';
import { useRef } from 'react';
import type { TaskModel } from '../../models/TaskModel';
import { useTaskContext } from '../../contexts/TaskContext/useTaskContext';
import { getNextCycle } from '../../utils/getNextCycle';
import { getNextCycleType } from '../../utils/getNextCycleType';
import { formatSecondsToMinutes } from '../../utils/formatSecondsToMinutes';
//import { useTaskContext } from '../../contexts/TaskContext/useTaskContext';

export function Form() {
  const { state , setState } = useTaskContext();
  const taskNameInput = useRef<HTMLInputElement>(null);

  // Cycles

  const nextCycle = getNextCycle(state.currentCycle);
  const nextCycleType = getNextCycleType(nextCycle);
  
  function handleCreateNewTask(event: React.SubmitEvent<HTMLFormElement>){
    event.preventDefault();

    if(taskNameInput.current === null) return;

    const taskName = taskNameInput.current.value.trim();

    if(!taskName) {
      alert("Write the name of Task.")
    }

    const newTask: TaskModel = {
      id: Date.now().toString(),
      name: taskName,
      startDate: Date.now(),
      completeDate: null,
      interruptDate: null,
      duration: state.config[nextCycleType],
      type: nextCycleType
    }

    const secondsRemaning = newTask.duration * 60;

    setState(prevState => {
      return {
        ...prevState,
        config: { ...prevState.config },
        activeTask: newTask,
        currentCycle: nextCycle,
        secondsRemaning,
        formattedSecondsRemaining: formatSecondsToMinutes(secondsRemaning),
        tasks: [...prevState.tasks, newTask]
      }
    });
  }

  return <form onSubmit={handleCreateNewTask} className={styles.form_home} action="">
    <div className={styles.formRow}>
      <DefaultInput 
        id="taskName" 
        type="text" 
        labelText='Task:' 
        title='Task Name' 
        placeholder='Digite o nome da task'
        ref={taskNameInput}
        disabled={!!state.activeTask}
      />
    </div>

    <div className={styles.formRow}>
      <p>Lorem ipsum dolor sit amet.</p>
    </div>

    {state.currentCycle > 0 &&(
    <div className={styles.formRow}>
      <Cycles />
    </div>
    )}

    <div className={styles.formRow}>
      {!state.activeTask ? (
      <Button 
        aria-label='Start New Task'
        title='Start New Task'
        type="submit" 
        icon={<CirclePlayIcon/>}>
      </Button>
      ) : (
        <Button 
        aria-label='Stop Task'
        title='Stop Task'
        type="button" 
        color='red'
        icon={<StopCircleIcon/>}>
      </Button>
      )}

    </div>
  </form>
}