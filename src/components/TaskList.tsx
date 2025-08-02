import { TaskProps } from "@/types/reducer";
import ListItem from "./Listitem";

export interface TaskListProps {
  tasks: TaskProps[];
  onChangeTask: (task: TaskProps) => void;
  onDeleteTask: (taskId: number) => void;
}

function TaskList({ tasks, onChangeTask, onDeleteTask }: TaskListProps) {
  return (
    <ul className="space-y-2 mt-4">
      {tasks.map((task: TaskProps) => (
        <ListItem
          key={task.id}
          task={task}
          onChangeTask={onChangeTask}
          onDeleteTask={onDeleteTask}
        />
      ))}
    </ul>
  );
}

export default TaskList;
