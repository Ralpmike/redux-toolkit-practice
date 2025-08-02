export type TaskProps = {
  id: number;
  text: string;
  done: boolean;
};

export enum ActionTypeNames {
  addTask = "ADD_TASK",
  changeTask = "CHANGE_TASK",
  deleteTask = "DELETE_TASK",
}

// type ActionTypeNames = "ADD_TASK" | "CHANGE_TASK" | "DELETE_TASK";

export type AddTask = {
  type: ActionTypeNames.addTask;
  text: string;
  id: number;
};

export type ChangeTask = {
  type: ActionTypeNames.changeTask;
  task: TaskProps;
};

export type DeleteTask = {
  type: ActionTypeNames.deleteTask;
  id: number;
};

export type ActionType = AddTask | ChangeTask | DeleteTask;