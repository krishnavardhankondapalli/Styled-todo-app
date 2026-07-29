const TaskCard = ({
  task,
  deleteTask,
  updateTask,
  toggleStatus,
}) => {
      return (
    <div className="task-card">
      <div className="task-info">
        <h3>{task.title}</h3>

        <p>{task.description}</p>

        <div className="task-details">
          <span className={`priority ${task.priority.toLowerCase()}`}>
            {task.priority}
          </span>

          <span className="due-date">
            📅 {task.dueDate}
          </span>

          <span
            className={`status ${task.status.toLowerCase()}`}
          >
            {task.status}
          </span>
        </div>
      </div>

      <div className="task-actions">
        <button
  className="complete-btn"
  onClick={() => toggleStatus(task)}
>
  {task.status === "Pending"
    ? "Complete"
    : "Mark Pending"}
</button>

        <button
        className="edit-btn"
        onClick={() => {
            const title = prompt("Edit Title", task.title);

    if (title === null) return;

    const description = prompt(
      "Edit Description",
      task.description
    );

    if (description === null) return;

    updateTask({
      ...task,
      title,
      description,
    });
  }}
>
  Edit
</button>

        <button
  className="delete-btn"
  onClick={() => deleteTask(task.id)}
>
  Delete
</button>
      </div>
    </div>
  );
};

export default TaskCard;