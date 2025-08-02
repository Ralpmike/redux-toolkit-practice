"use client";
import React from "react";

interface AddTaskProps {
  onAddTask: (text: string) => void;
}

function AddTask({ onAddTask }: AddTaskProps) {
  const [text, setText] = React.useState("");
  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!text) return;

    console.log(text);

    onAddTask(text);
    setText("");
  }

  return (
    <form className="space-x-2" onSubmit={handleSubmit}>
      <input
        type="text"
        name="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="border-1 py-1"
      />
      <input type="submit" value="Add" className="border-1 px-6 py-1" />
    </form>
  );
}

export default AddTask;
