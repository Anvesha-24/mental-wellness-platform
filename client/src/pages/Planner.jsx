import React, { useState, useEffect } from "react";
import axios from "axios";
import Navbar from "../component/Navbar";

const Planner = () => {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]); // selected date
  const token = localStorage.getItem("token");
  const headers = { Authorization: `Bearer ${token}` };

  // 🧠 Fetch all tasks for selected date
  const fetchTasks = async (selectedDate = date) => {
    try {
      const res = await axios.get(`/api/planner?date=${selectedDate}`, { headers });
      setTasks(res.data);
    } catch (err) {
      console.error("Error fetching tasks:", err);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [date]); // refetch when date changes

  // ➕ Add new task
  const addTask = async () => {
    if (!newTask.trim()) return;
    try {
      const res = await axios.post(
        "/api/planner",
        { title: newTask, date },
        { headers }
      );
      setTasks([res.data, ...tasks]);
      setNewTask("");
    } catch (err) {
      console.error("Error adding task:", err);
    }
  };

  // ✅ Toggle done
  const toggleDone = async (id, done) => {
    const res = await axios.put(`/api/planner/${id}`, { done: !done }, { headers });
    setTasks(tasks.map(t => (t._id === id ? res.data : t)));
  };

  // 🗑️ Delete
  const deleteTask = async (id) => {
    await axios.delete(`/api/planner/${id}`, { headers });
    setTasks(tasks.filter(t => t._id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar />
      <div className="pt-24 p-8">
        <h1 className="text-3xl font-bold text-white mb-6">🗓️ Daily Planner</h1>

        {/* Date Selector */}
        <div className="mb-4">
          <label className="text-white mr-2">Select Date:</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="p-2 rounded bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white"
          />
        </div>

        {/* Add Task */}
        <div className="flex gap-2 mb-6">
          <input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            placeholder="What do you plan to do?"
            className="flex-1 p-2 rounded bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white"
          />
          <button
            onClick={addTask}
            className="px-4 py-2 bg-indigo-500 text-white rounded hover:bg-indigo-600 transition"
          >
            Add
          </button>
        </div>

        {/* Task List */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow">
          {tasks.length === 0 ? (
            <p className="text-gray-400">No tasks for {date}. Start planning! 🌻</p>
          ) : (
            <ul className="space-y-3">
              {tasks.map((t) => (
                <li key={t._id} className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={t.done}
                      onChange={() => toggleDone(t._id, t.done)}
                      className="w-5 h-5 accent-indigo-500"
                    />
                    <span
                      className={`${
                        t.done ? "line-through text-gray-400" : "text-gray-800 dark:text-gray-100"
                      }`}
                    >
                      {t.title}
                    </span>
                  </div>
                  <button
                    onClick={() => deleteTask(t._id)}
                    className="text-red-500 hover:text-red-600"
                  >
                    ❌
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default Planner;
