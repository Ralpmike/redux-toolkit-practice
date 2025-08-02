import TaskApp from "@/components/TaskApp";
import TaskContextApp from "@/context/context";
import React from "react";

function page() {
  return (
    <TaskContextApp>
      <TaskApp />
    </TaskContextApp>
  );
}

export default page;
