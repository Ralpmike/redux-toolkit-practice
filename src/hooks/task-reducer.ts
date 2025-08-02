
import { ActionType, TaskProps } from "@/types/reducer";



export function taskReducer(task: TaskProps[], action: ActionType): TaskProps[] {
  switch (action.type) {
    case "ADD_TASK": {
      return [
        ...task,
        {
          id: action.id,
          text: action.text,
          done: false,
        },
      ];
    }
    case "CHANGE_TASK": {
      return task.map((t: TaskProps) => {
        return t.id === action?.task.id ? action.task : t;
      });
    }

    case "DELETE_TASK": {
      return task.filter((t: TaskProps) => t.id !== action.id);
    }

    default: {
      throw Error("Unknown action: " + action.type);
    }
  }
}