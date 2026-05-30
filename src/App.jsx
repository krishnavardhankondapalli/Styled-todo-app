import React, { useEffect, useState } from "react";
import "./App.css";
import axios from "axios";

const App = () => {
  const [task, setTask] = useState("");

  const [todos, setTodos] = useState([]);

  const [editId, setEditId] = useState(null);

  const API = "http://localhost:3000/todos";

  // GET TODOS
  const getTodos = async () => {
    const res = await axios.get(API);

    setTodos(res.data);
  };

  useEffect(() => {
    getTodos();
  }, []);

  // ADD TODO
  const addTodo = async () => {
    if (task.trim() === "") return;

    const newTodo = {
      text: task,
      status: "Active",
    };

    await axios.post(API, newTodo);

    getTodos();

    setTask("");
  };

  // DELETE TODO
  const deleteTodo = async (id) => {
    await axios.delete(`${API}/${id}`);

    getTodos();
  };

  // TOGGLE STATUS
  const toggleStatus = async (todo) => {
    const updatedTodo = {
      ...todo,
      status:
        todo.status === "Active"
          ? "Inactive"
          : "Active",
    };

    await axios.put(`${API}/${todo.id}`, updatedTodo);

    getTodos();
  };

  // EDIT TODO
  const editTodo = (todo) => {
    setTask(todo.text);

    setEditId(todo.id);
  };

  // UPDATE TODO
  const updateTodo = async () => {
    const updatedTodo = {
      text: task,
      status: "Active",
    };

    await axios.put(`${API}/${editId}`, updatedTodo);

    getTodos();

    setTask("");

    setEditId(null);
  };

  return (
    <div className="app">
      <div className="container">

        {/* Header */}
        <header className="header">
          <h1>Styled Todo App</h1>
          <p>Manage your daily tasks</p>
        </header>

        {/* Form */}
        <section className="form-section">

          <input
            type="text"
            placeholder="Enter task..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />

          {editId ? (
            <button onClick={updateTodo}>
              Update
            </button>
          ) : (
            <button onClick={addTodo}>
              Add
            </button>
          )}

        </section>

        {/* Todo List */}
        <section className="todo-section">

          {todos.length === 0 ? (
            <p className="empty">
              No Tasks Added
            </p>
          ) : (
            todos.map((todo) => (
              <div className="todo-card" key={todo.id}>

                <div className="todo-content">
                  <h3>{todo.text}</h3>

                  <p
                    className={
                      todo.status === "Active"
                        ? "active"
                        : "inactive"
                    }
                  >
                    {todo.status}
                  </p>
                </div>

                <div className="btn-group">

                  <button
                    className="status-btn"
                    onClick={() => toggleStatus(todo)}
                  >
                    Toggle
                  </button>

                  <button
                    className="edit-btn"
                    onClick={() => editTodo(todo)}
                  >
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => deleteTodo(todo.id)}
                  >
                    Delete
                  </button>

                </div>

              </div>
            ))
          )}

        </section>

      </div>
    </div>
  );
};

export default App;