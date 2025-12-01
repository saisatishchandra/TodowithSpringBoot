import { useEffect, useState } from "react";
import {
  fetchTodos,
  addTodo,
  updateTodo,
  deleteTodo,
  toggleTodo,
} from "./api.js";

export default function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const loadTodos = async () => {
    const res = await fetchTodos();
    setTodos(res.data);
  };

  useEffect(() => {
    loadTodos();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();

    if (!title.trim()) return;

    await addTodo({ title, description, completed: false });
    setTitle("");
    setDescription("");
    loadTodos();
  };

  return (
    <div className="min-h-screen bg-surface p-6 flex flex-col items-center">
      <h1 className="text-4xl font-bold text-gray-900 mb-10">
        Todo Manager
      </h1>

      {/* Add Todo Card */}
      <form
        onSubmit={handleAdd}
        className="w-full max-w-xl bg-white p-6 rounded-3xl shadow-card border border-gray-200 mb-8"
      >
        <h2 className="text-lg font-semibold text-gray-700 mb-4">
          Create New Task
        </h2>

        <input
          className="w-full p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary outline-none mb-3"
          placeholder="Task title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          className="w-full p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary outline-none mb-3"
          placeholder="Description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button className="w-full bg-indigo-200 text-white font-semibold py-3 rounded-xl hover:bg-indigo-700 transition">
          Add Task
        </button>
      </form>

      {/* Todo List */}
      <div className="w-full max-w-xl space-y-4">
        {todos.map((todo) => (
          <div
            key={todo.id}
            className="bg-white p-5 rounded-3xl shadow-md border border-gray-200 flex justify-between items-center hover:shadow-xl transition"
          >
            <div>
              <p
                className={`text-lg font-semibold ${
                  todo.completed
                    ? "line-through text-gray-500"
                    : "text-gray-900"
                }`}
              >
                {todo.title}
              </p>
              {todo.description && (
                <p className="text-sm text-gray-500">{todo.description}</p>
              )}
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => toggleTodo(todo.id).then(loadTodos)}
                className={`px-3 py-2 rounded-xl text-sm font-semibold transition ${
                  todo.completed
                    ? "bg-green-500 text-white"
                    : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}
              >
                {todo.completed ? "Undo" : "Done"}
            </button>

              <button
                onClick={() => {
                  const newTitle = prompt("Edit task title:", todo.title);
                  if (newTitle === null) return;

                  const newDescription = prompt("Edit task description:", todo.description || "");
                  if (newDescription === null) return;

                  updateTodo(todo.id, {
                    ...todo,
                    title: newTitle,
                    description: newDescription,
                  }).then(loadTodos);
                }}
                className="px-3 py-2 rounded-xl text-sm bg-blue-500 text-white hover:bg-blue-600 transition"
              >
                Edit
            </button>


              <button
                onClick={() => deleteTodo(todo.id).then(loadTodos)}
                className="px-3 py-2 rounded-xl text-sm bg-red-500 text-white hover:bg-red-600 transition"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
