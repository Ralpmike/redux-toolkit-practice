"use client";

import AddTask from "@/components/AddTask";
import TaskList from "@/components/TaskList";
import { useReducer } from "react";

import { ActionTypeNames, TaskProps } from "@/types/reducer";
import { taskReducer } from "@/hooks/task-reducer";

let nextId = 3;
const initialTasks = [
  { id: 0, text: "Visit Kafka Museum", done: true },
  { id: 1, text: "Watch a puppet show", done: false },
  { id: 2, text: "Lennon Wall pic", done: false },
];

export default function TaskApp() {
  // const [tasks, setTasks] = useState(initialTasks);
  const [tasks, dispatch] = useReducer(taskReducer, initialTasks);

  function handleAddTask(text: string) {
    dispatch({
      type: ActionTypeNames.addTask,
      text: text,
      id: nextId++,
    });
  }

  function handleChangeTask(task: TaskProps) {
    dispatch({
      type: ActionTypeNames.changeTask,
      task: task,
    });
  }

  function handleDeleteTask(taskId: number) {
    dispatch({
      type: ActionTypeNames.deleteTask,
      id: taskId,
    });
  }

  return (
    <div className="flex flex-col min-h-dvh justify-center items-center">
      <h1 className="text-2xl py-3">Prague itinerary</h1>
      <AddTask onAddTask={handleAddTask} />
      <TaskList
        tasks={tasks}
        onChangeTask={handleChangeTask}
        onDeleteTask={handleDeleteTask}
      />
    </div>
  );
}
