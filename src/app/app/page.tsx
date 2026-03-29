"use client";
import { useState, useEffect } from "react";

interface Task {
  id: number;
  title: string;
  isCompleted: boolean;
}

export default function TaskTrackerApp() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTask, setNewTask] = useState<string>("");

  useEffect(() => {
    const storedTasks = localStorage.getItem("tasks");
    if (storedTasks) {
      setTasks(JSON.parse(storedTasks));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (newTask.trim()) {
      setTasks([...tasks, { id: Date.now(), title: newTask, isCompleted: false }]);
      setNewTask("");
    }
  };

  const toggleTaskCompletion = (taskId: number) => {
    setTasks(tasks.map(task => task.id === taskId ? { ...task, isCompleted: !task.isCompleted } : task));
  };

  const deleteTask = (taskId: number) => {
    setTasks(tasks.filter(task => task.id !== taskId));
  };

  return (
    <div className="p-6 min-h-screen bg-gray-950 text-gray-100">
      <h1 className="text-3xl font-bold mb-6">Task Tracker</h1>
      <div className="mb-4">
        <input
          type="text"
          className="w-full bg-gray-900 border border-gray-800 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500"
          placeholder="Add a new task"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
        />
        <button
          onClick={addTask}
          className="bg-teal-500 hover:bg-teal-400 text-gray-950 font-medium px-5 py-3 rounded-xl transition mt-2"
        >
          Add Task
        </button>
      </div>
      <div className="space-y-4">
        {tasks.map(task => (
          <div key={task.id} className="bg-gray-900/60 border border-gray-800 rounded-xl p-4 hover:border-teal-500/30 transition group">
            <div className="flex justify-between items-center">
              <div>
                <input
                  type="checkbox"
                  checked={task.isCompleted}
                  onChange={() => toggleTaskCompletion(task.id)}
                  className="mr-2"
                />
                <span className={`text-lg ${task.isCompleted ? 'line-through text-gray-500' : 'text-white'}`}>
                  {task.title}
                </span>
              </div>
              <button
                onClick={() => deleteTask(task.id)}
                className="opacity-0 group-hover:opacity-100 text-gray-500 hover:text-red-400 transition"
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