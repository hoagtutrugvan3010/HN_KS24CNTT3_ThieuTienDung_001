import { useState } from "react";
import { FaTrash, FaEdit } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

export default function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [value, setValue] = useState("");
  const [moveCompleted, setMoveCompleted] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const addOrUpdateTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!value.trim()) return;

    if (editingId) {
      setTodos(
        todos.map((todo) =>
          todo.id === editingId ? { ...todo, text: value } : todo
        )
      );
      setEditingId(null);
    } else {
      setTodos([...todos, { id: Date.now(), text: value, completed: false }]);
    }

    setValue("");
  };

  const toggleComplete = (id: number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id));
    if (editingId === id) {
      setEditingId(null);
      setValue("");
    }
  };

  const startEdit = (id: number, text: string) => {
    setEditingId(id);
    setValue(text);
  };

  const sortedTodos = moveCompleted
    ? [...todos].sort((a, b) => Number(a.completed) - Number(b.completed))
    : todos;

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div
        className="card shadow-lg border-0" 
        style={{
          width: "22rem",
          backgroundColor: "#f46a78",
          color: "white",
          borderRadius: "0px", 
        }}
      >
        <div className="card-body">
          <h2 className="card-title text-center mb-2 fw-bold" style={{ fontSize: "2rem" }}>
            Todo List
          </h2>
          <p className="text-center small mb-4">
            Get things done, one item at a time.
          </p>
          <div className="list-group mb-3">
            {sortedTodos.map((todo) => (
              <div
                key={todo.id}
                className="list-group-item d-flex justify-content-between align-items-center mb-2"
                style={{
                  backgroundColor: "#f77b88",
                  color: "white",
                  border: "none",
                  borderRadius: "0px",
                }}
              >
                <span
                  className={
                    todo.completed
                      ? "text-decoration-line-through opacity-75"
                      : ""
                  }
                >
                  {editingId === todo.id ? "" : todo.text}
                </span>
                <div className="d-flex align-items-center gap-2">
                  <input
                    type="checkbox"
                    className="form-check-input"
                    checked={todo.completed}
                    onChange={() => toggleComplete(todo.id)}
                  />
                  <button
                    className="btn btn-sm text-white"
                    style={{ background: "transparent", border: "none" }}
                    onClick={() => startEdit(todo.id, todo.text)}
                  >
                    <FaEdit />
                  </button>
                  <button
                    className="btn btn-sm text-white"
                    style={{ background: "transparent", border: "none" }}
                    onClick={() => deleteTodo(todo.id)}
                  >
                    <FaTrash />
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="d-flex justify-content-between align-items-center mb-3">
            <span className="small">Move done items at the end?</span>
            <div className="form-check form-switch">
              <input
                className="form-check-input"
                type="checkbox"
                checked={moveCompleted}
                onChange={() => setMoveCompleted(!moveCompleted)}
              />
            </div>
          </div>
          <form onSubmit={addOrUpdateTodo} className="mt-3">
            <label className="form-label text-white">
              {editingId ? "Update the todo" : "Add to the todo list"}
            </label>
            <div className="d-flex">
              <input
                type="text"
                className="form-control rounded-0"
                style={{
                  backgroundColor: "white",
                  color: "black",
                  border: "1px solid black",
                }}
                value={value}
                onChange={(e) => setValue(e.target.value)}
              />
              <button
                type="submit"
                className="btn rounded-0"
                style={{
                  backgroundColor: "#f77b88",
                  color: "white",
                  fontWeight: "bold",
                }}
              >
                {editingId ? "UPDATE ITEM" : "ADD ITEM"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
