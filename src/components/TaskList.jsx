import TaskCard from "./TaskCard";

const TaskList = ({
  tasks,
  deleteTask,
  updateTask,
  toggleStatus,
}) => {
  return (
    <div className="task-list">
      {tasks.length === 0 ? (
        <p>No tasks found.</p>
      ) : (
        tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            deleteTask={deleteTask}
            updateTask={updateTask}
            toggleStatus={toggleStatus}
          />
        ))
      )}
    </div>
  );
};

export default TaskList;