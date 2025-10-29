import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../component/Navbar";
import Footer from "../component/Footer";
import { useNavigate } from "react-router-dom";

const Journal = () => {
  const [entries, setEntries] = useState([]);
  const [selectedEntry, setSelectedEntry] = useState(null);
  const [formTitle, setFormTitle] = useState("");
  const [formDate, setFormDate] = useState("");
  const [formContent, setFormContent] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);

  const token = localStorage.getItem("token");
  const headers = { Authorization: `Bearer ${token}` };

  const navigate = useNavigate();

  // Logout function
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  // 🧩 Fetch all entries on load
  useEffect(() => {
    const fetchEntries = async () => {
      setIsLoading(true);
      try {
        const res = await axios.get("/api/journal", { headers });
        setEntries(res.data);
      } catch (err) {
        console.error("Error fetching entries:", err);
        setErrorMessage("Failed to load your journal entries.");
      } finally {
        setIsLoading(false);
      }
    };
    fetchEntries();
  }, []);

  // ✍️ Open new entry form
  const handleNewEntry = () => {
    setSelectedEntry(null);
    setFormTitle("");
    setFormDate(new Date().toISOString().split("T")[0]);
    setFormContent("");
    setIsEditing(true);
    setIsLoading(false);
    setErrorMessage(null);
  };

  // 📜 Select an existing entry
  const handleSelectEntry = (entry) => {
    setSelectedEntry(entry);
    setFormTitle(entry.title);
    setFormDate(entry.date.split("T")[0]);
    setFormContent(entry.content);
    setIsEditing(true);
    setIsLoading(false);
    setErrorMessage(null);
  };

  // 💾 Save (new or updated) entry
  const handleSave = async () => {
    if (!formTitle.trim() || !formDate.trim() || !formContent.trim()) {
      setErrorMessage("⚠️ All fields (Title, Date, and Content) are required.");
      return;
    }

    setIsLoading(true);
    setErrorMessage(null);

    try {
      let res;
      if (selectedEntry) {
        // Update existing entry
        res = await axios.put(
          `/api/journal/${selectedEntry._id}`,
          { title: formTitle, date: formDate, content: formContent },
          { headers }
        );
        setEntries((prev) =>
          prev.map((e) => (e._id === selectedEntry._id ? res.data : e))
        );
        setSelectedEntry(res.data);
      } else {
        // Create new entry
        res = await axios.post(
          "/api/journal",
          { title: formTitle, date: formDate, content: formContent },
          { headers }
        );
        setEntries((prev) => [res.data, ...prev]);
        setSelectedEntry(res.data);
      }

      setIsEditing(false);
    } catch (err) {
      console.error("Error saving entry:", err);
      setErrorMessage("Failed to save entry. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  // 🗑️ Delete entry
  const handleDelete = async (entryId) => {
    if (!window.confirm("Are you sure you want to delete this entry?")) return;

    setIsLoading(true);
    try {
      await axios.delete(`/api/journal/${entryId}`, { headers });
      setEntries((prev) => prev.filter((e) => e._id !== entryId));
      setSelectedEntry(null);
      setIsEditing(false);
    } catch (err) {
      console.error("Error deleting entry:", err);
      setErrorMessage("Failed to delete entry.");
    } finally {
      setIsLoading(false);
    }
  };

  // 🧾 UI
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
       <Navbar handleLogout={handleLogout} />
      <div className="p-8 flex-1 pt-24">
        <h1 className="text-3xl font-bold text-white mb-6">📝 Your Journal</h1>

        {/* Buttons */}
        <div className="flex gap-4 mb-6">
          <button
            onClick={handleNewEntry}
            className="px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
          >
            + New Entry
          </button>
          {selectedEntry && (
            <button
              onClick={() => handleDelete(selectedEntry._id)}
              className="px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
            >
              Delete
            </button>
          )}
        </div>

        {/* Loading State */}
        {isLoading && (
          <p className="text-yellow-400 font-semibold mb-4 animate-pulse">
            ⏳ Loading...
          </p>
        )}

        {/* Error Message */}
        {errorMessage && (
          <div className="text-red-500 mb-4 font-medium">{errorMessage}</div>
        )}

        {/* Entry Form */}
        {isEditing && (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-8">
            <label className="block mb-3">
              <span className="text-gray-700 dark:text-gray-300 font-semibold">
                Title
              </span>
              <input
                type="text"
                value={formTitle}
                onChange={(e) => setFormTitle(e.target.value)}
                className="mt-1 w-full p-2 rounded bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white"
                placeholder="Enter a title..."
              />
            </label>

            <label className="block mb-3">
              <span className="text-gray-700 dark:text-gray-300 font-semibold">
                Date
              </span>
              <input
                type="date"
                value={formDate}
                onChange={(e) => setFormDate(e.target.value)}
                className="mt-1 w-full p-2 rounded bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </label>

            <label className="block mb-3">
              <span className="text-gray-700 dark:text-gray-300 font-semibold">
                Content
              </span>
              <textarea
                value={formContent}
                onChange={(e) => setFormContent(e.target.value)}
                rows="6"
                className="mt-1 w-full p-2 rounded bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white"
                placeholder="Write your thoughts here..."
              ></textarea>
            </label>

            <button
              onClick={handleSave}
              disabled={isLoading}
              className={`mt-3 px-6 py-2 rounded-lg font-semibold text-white transition ${
                isLoading
                  ? "bg-gray-500 cursor-not-allowed"
                  : "bg-indigo-500 hover:bg-indigo-600"
              }`}
            >
              {isLoading ? "Saving..." : "Save Entry"}
            </button>
          </div>
        )}

        {/* Journal Entries List */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {entries.length === 0 ? (
            <p className="text-gray-400">No journal entries yet. Start writing your first one! ✨</p>
          ) : (
            entries.map((entry) => (
              <div
                key={entry._id}
                onClick={() => handleSelectEntry(entry)}
                className="p-5 bg-white dark:bg-gray-800 rounded-lg shadow hover:shadow-lg cursor-pointer transition transform hover:-translate-y-1"
              >
                <h3 className="text-xl font-bold text-indigo-500 mb-2">{entry.title}</h3>
                <p className="text-sm text-gray-400 mb-2">
                  {new Date(entry.date).toLocaleDateString()}
                </p>
                <p className="text-gray-700 dark:text-gray-300 line-clamp-3">
                  {entry.content}
                </p>
              </div>
            ))
          )}
        </div>
      </div>
     
    </div>
  );
};

export default Journal;
