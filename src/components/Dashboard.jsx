import { FaTasks, FaCheckCircle, FaClock } from "react-icons/fa";

const Dashboard = ({ tasks }) => {
  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const pendingTasks = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  return (
    <div className="dashboard">
      <div className="card">
        <FaTasks className="card-icon" />
        <h2>{totalTasks}</h2>
        <p>Total Tasks</p>
      </div>

      <div className="card">
        <FaCheckCircle className="card-icon complete" />
        <h2>{completedTasks}</h2>
        <p>Completed</p>
      </div>

      <div className="card">
        <FaClock className="card-icon pending" />
        <h2>{pendingTasks}</h2>
        <p>Pending</p>
      </div>
    </div>
  );
};

export default Dashboard;