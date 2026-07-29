import { useEffect, useState } from "react";
import "./App.css";

import API from "./services/api";

import Header from "./components/Header";
import Dashboard from "./components/Dashboard";
import SearchBar from "./components/SearchBar";
import FilterBar from "./components/FilterBar";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

function App() {
  const [tasks, setTasks] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const response = await API.get("/todos");
      setTasks(response.data);
    } catch (error) {
      console.error("Error fetching tasks:", error);
    }
  };

  const addTask = async (newTask) => {
  try {
    await API.post("/todos", newTask);
    fetchTasks();
  } catch (error) {
    console.error("Error adding task:", error);
  }
};

const deleteTask = async (id) => {
  try {
    await API.delete(`/todos/${id}`);
    fetchTasks();
  } catch (error) {
    console.error("Error deleting task:", error);
  }
};

const updateTask = async (updatedTask) => {
  try {
    await API.put(`/todos/${updatedTask.id}`, updatedTask);
    fetchTasks();
  } catch (error) {
    console.error("Error updating task:", error);
  }
};

const toggleStatus = async (task) => {
  try {
    const updatedTask = {
      ...task,
      status: task.status === "Pending" ? "Completed" : "Pending",
    };

    await API.put(`/todos/${task.id}`, updatedTask);
    fetchTasks();
  } catch (error) {
    console.error("Error updating status:", error);
  }
};

const filteredTasks = tasks.filter((task) => {
  const matchesSearch = task.title
    .toLowerCase()
    .includes(searchTerm.toLowerCase());

  const matchesFilter =
    filter === "All" || task.status === filter;

  return matchesSearch && matchesFilter;
});



  return (
    <div className="app">
      <div className="container">
        <Header />
        <Dashboard tasks={tasks} />
        <SearchBar
  searchTerm={searchTerm}
  setSearchTerm={setSearchTerm}
/>
        <FilterBar
  filter={filter}
  setFilter={setFilter}
/>
        <TaskForm addTask={addTask} />
        <TaskList
          tasks={filteredTasks}
          deleteTask={deleteTask}
          updateTask={updateTask}
          toggleStatus={toggleStatus}
        />
      </div>
    </div>
  );
}

export default App;