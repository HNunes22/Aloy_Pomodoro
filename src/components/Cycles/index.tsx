import { useTaskContext } from '../../contexts/TaskContext/useTaskContext';
import { getNextCycle } from '../../utils/getNextCycle';
import { getNextCycleType } from '../../utils/getNextCycleType';
import styles from './style.module.css';

export function Cycles() {

  const { state } = useTaskContext();

  const cycleSteps = Array(state.currentCycle).fill(null);
  console.log(cycleSteps);

  const cycleDescriptionMap = {
    workTime: 'Focus',
    shortBreakTime: 'Short Break',
    longBreakTime: 'Long Break'
  }

  return (
    <div className={styles.cyclesContainer}>
      <span>Cycles:</span>
      <div className={styles.cycleDots}>

        {cycleSteps.map((_, index) => {
          const nextCycle = getNextCycle(index);
          const nextCycleType = getNextCycleType(nextCycle);
          return ( 
          <span 
            key={nextCycle}
            className={`${styles.cycleDot} ${styles[nextCycleType]}`} 
            aria-label={`Cycle Indicator (${cycleDescriptionMap[nextCycleType]})`} 
            title={`${cycleDescriptionMap[nextCycleType]}`}>
          </span>
          );
        })}
      </div>
    </div>
  );
}
