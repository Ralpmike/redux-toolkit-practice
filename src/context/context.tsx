"use client";

import { createContext, useContext, useReducer } from "react";
import { taskReducer } from "@/hooks/task-reducer";
import { initialTasks } from "@/components/TaskApp";
import { ActionType, TaskProps } from "@/types/reducer";

type TaskContextType = {
  tasks: TaskProps[];
  dispatch: React.Dispatch<ActionType>;
};

const TaskContextApi = createContext<TaskContextType | undefined>(undefined);

interface TaskContextAppProps {
  children: React.ReactNode;
}

export default function TaskContextApp({ children }: TaskContextAppProps) {
  const [tasks, dispatch] = useReducer(taskReducer, initialTasks);
  return (
    <TaskContextApi.Provider value={{ tasks, dispatch }}>
      {children}
    </TaskContextApi.Provider>
  );
}

export function useTaskApi() {
  const context = useContext(TaskContextApi);
  if (context === undefined) {
    throw new Error("useTaskApi must be used within a TaskContextApp");
  }
  return context;
}
