import type { TaskModel } from "../models/TaskModel";

export function getNextCycleType(currentCycle: number): TaskModel['type'] {
  if(currentCycle % 2 === 0) {
    if(currentCycle === 8) return 'longBreakTime';
    return 'shortBreakTime';
  }
  return 'workTime';
}