import React from "react";
import TaskEmptyState from "./TaskEmptyState";
import TaskCard from "./TaskCard";

const TaskList = ({ filterTasks, filter, handleTaskChanges }) => {
  // nếu không có nhiện vụ nào(trống) thì trả về task emptys tate
  if (!filterTasks || filterTasks.length === 0) {
    return <TaskEmptyState filter={filter} />;
  }

  return (
    <div>
      {filterTasks.map((task, index) => (
        <TaskCard
          key={task._id}
          task={task}
          index={index}
          handleTaskChanges={handleTaskChanges}
        ></TaskCard>
      ))}
    </div>
  );
};

export default TaskList;
