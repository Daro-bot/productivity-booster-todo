'use client';

import { useState } from 'react';
import ForcedInput from './components/ForcedInput';
import BrainDump from './components/BrainDump';
import TaskTriage from './components/TaskTriage';
import ExecutionMode from './components/ExecutionMode';
import DailyReport from './components/DailyReport';

type Phase = 'forced-input' | 'brain-dump' | 'task-triage' | 'execution' | 'report';

export default function Home() {
  const [phase, setPhase] = useState<Phase>('forced-input');
  const [multiplyTask, setMultiplyTask] = useState<string>('');
  const [allTasks, setAllTasks] = useState<string[]>([]);
  const [multiplyTasks, setMultiplyTasks] = useState<string[]>([]);
  const [addTasks, setAddTasks] = useState<string[]>([]);
  const [deepWorkMinutes, setDeepWorkMinutes] = useState<number>(0);
  const [frictionLevel, setFrictionLevel] = useState<'low' | 'medium' | 'high'>('medium');
  const [completedCount, setCompletedCount] = useState<number>(0);
  const [totalCount, setTotalCount] = useState<number>(0);

  const handleForcedInputComplete = (task: string) => {
    setMultiplyTask(task);
    setPhase('brain-dump');
  };

  const handleBrainDumpComplete = (tasks: string[]) => {
    setAllTasks(tasks);
    setPhase('task-triage');
  };

  const handleTaskTriageComplete = (multiply: string[], add: string[]) => {
    setMultiplyTasks(multiply);
    setAddTasks(add);
    setPhase('execution');
  };

  const handleExecutionComplete = (
    minutes: number,
    friction: 'low' | 'medium' | 'high',
    completed: number,
    total: number
  ) => {
    setDeepWorkMinutes(minutes);
    setFrictionLevel(friction);
    setCompletedCount(completed);
    setTotalCount(total);
    setPhase('report');
  };

  const handleGoBack = () => {
    if (phase === 'brain-dump') setPhase('forced-input');
    else if (phase === 'task-triage') setPhase('brain-dump');
    else if (phase === 'execution') setPhase('task-triage');
  };

  return (
    <main>
      {phase === 'forced-input' && (
        <ForcedInput onComplete={handleForcedInputComplete} />
      )}

      {phase === 'brain-dump' && (
        <BrainDump
          multiplyTask={multiplyTask}
          onComplete={handleBrainDumpComplete}
          onGoBack={handleGoBack}
        />
      )}

      {phase === 'task-triage' && (
        <TaskTriage
          tasks={allTasks}
          onComplete={handleTaskTriageComplete}
          onGoBack={handleGoBack}
        />
      )}

      {phase === 'execution' && (
        <ExecutionMode
          multiplyTasks={multiplyTasks}
          addTasks={addTasks}
          onComplete={handleExecutionComplete}
          onGoBack={handleGoBack}
        />
      )}

      {phase === 'report' && (
        <DailyReport
          deepWorkMinutes={deepWorkMinutes}
          frictionLevel={frictionLevel}
          multiplyTasks={multiplyTasks}
          completedCount={completedCount}
          totalCount={totalCount}
        />
      )}
    </main>
  );
}
