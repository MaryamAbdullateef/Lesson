import React from "react";
import { useEffect, useRef, useState } from "react";

export default function Todo() {
  const [showInput, setShowInput] = useState(false);
  const [title, setTitle] = useState("");
  const [time, setTime] = useState("");
  const [tasks, setTasks] = useState([]);

  const inputRef = useRef(null);

  useEffect(() => {
    if (showInput) inputRef.current?.focus();
  }, [showInput]);

  const addTask = () => {
    if (!title.trim()) return;

    setTasks((prev) => [
      ...prev,
      {
        id: Date.now(),
        title: title.trim(),
        time: time || "—",
        completed: false,
      },
    ]);

    setTitle("");
    setTime("");
    setShowInput(false);
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const toggleComplete = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  return (
    <div className="min-h-screen bg-blue-400 flex items-center justify-center p-6">
      <div className="w-100 bg-white rounded-3xl shadow-xl p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">
              Thursday, 19 March
            </h2>
            <p className="text-blue-500 font-medium mt-1">
              {tasks.length} tasks
            </p>
          </div>

          <button
            onClick={() => setShowInput((prev) => !prev)}
            className="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center text-xl shadow-md hover:bg-blue-600 transition"
          >
            {showInput ? "×" : "+"}
          </button>
        </div>

        {/* Add Task */}
        {showInput && (
          <div className="mb-4 space-y-2">
            <input
              ref={inputRef}
              type="text"
              placeholder="Task title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-400 outline-none"
            />

            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-400 outline-none"
            />

            <button
              onClick={addTask}
              className="w-full bg-blue-500 text-white py-2 rounded-lg text-sm hover:bg-blue-600"
            >
              Add task
            </button>
          </div>
        )}

        {/* Task List */}
        <div className="space-y-3">
          {tasks.map((task) => (
            <div key={task.id} className="flex items-center gap-3">
              {/* Checkbox */}
              <button
                onClick={() => toggleComplete(task.id)}
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center 
                  ${task.completed ? "bg-green-500 border-green-500" : "border-gray-300"}`}
              >
                {task.completed && (
                  <span className="text-white text-xs">✓</span>
                )}
              </button>

              {/* Task content */}
              <div className="flex-1 flex items-center justify-between border-b pb-2">
                <span
                  className={`font-medium ${
                    task.completed
                      ? "line-through text-gray-400"
                      : "text-gray-900"
                  }`}
                >
                  {task.title}
                </span>

                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-400">{task.time}</span>
                  <button
                    onClick={() => deleteTask(task.id)}
                    className="text-red-400 hover:text-red-600 text-sm"
                    title="Delete"
                  >
                    ✕
                  </button>
                </div>
              </div>
            </div>
          ))}

          {tasks.length === 0 && (
            <p className="text-center text-sm text-gray-400 py-6">
              No tasks yet. Click + to add one.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}