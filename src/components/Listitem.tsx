"use client";
import React, { useEffect } from "react";
import { TaskListProps } from "./TaskList";
import { TaskProps } from "@/types/reducer";
type TaskList = {
  task: TaskProps;
} & Pick<TaskListProps, "onChangeTask" | "onDeleteTask">;

function ListItem({ task, onChangeTask, onDeleteTask }: TaskList) {
  const [isEditing, setIsEditing] = React.useState(false);
  const [isChecked, setIsChecked] = React.useState(task.done);
  const [taskText, setTaskText] = React.useState(task.text);

  useEffect(() => {
    onChangeTask({
      ...task,
      text: taskText,
      done: isChecked,
    });
  }, [taskText, isChecked]);

  return (
    <li className="space-x-2 ">
      <input
        type="checkbox"
        checked={isChecked}
        onChange={(e) => setIsChecked(e.target.checked)}
      />
      {isEditing ? (
        <input
          type="text"
          value={taskText}
          className="border-1"
          onChange={(e) => setTaskText(e.target.value)}
        />
      ) : (
        <span>{task.text}</span>
      )}
      <input
        type="button"
        value={isEditing ? "Save" : "Edit"}
        className="border-1 px-6"
        onClick={() => setIsEditing((prev) => !prev)}
      />
      <input
        type="button"
        value="Delete"
        className="border-1 px-3"
        onClick={() => onDeleteTask(task.id)}
      />
    </li>
  );
}

export default ListItem;
