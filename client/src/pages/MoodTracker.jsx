import React, { useState, useEffect, useRef } from "react";
// Assuming MoodSlider is defined elsewhere and handles the input range UI
import MoodSlider from "./MoodSlider"; 
import { FaAngry, FaFrown, FaMeh, FaSmile, FaGrinStars, FaTrashAlt } from "react-icons/fa"; // Added FaTrashAlt for better delete icon
import Navbar from "../component/Navbar";
import { useNavigate } from "react-router-dom";
import { FiSmile } from "react-icons/fi"; // Using a general icon for the header

const MoodTracker = () => {
  const navigate = useNavigate();
  const PRIMARY_COLOR = "teal"; // Theme color

  // Logout function
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };
  
  const [moodText, setMoodText] = useState("");
  const [moodLevel, setMoodLevel] = useState(5);
  const [entries, setEntries] = useState([]);
  const [error, setError] = useState(null);
  const inputRef = useRef(null);

  // JWT token
  const token = localStorage.getItem("token");
  const headers = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };

  // Fetch moods safely using proxy
  useEffect(() => {
    if (!token) {
        navigate("/login");
        return;
    }

    const fetchMoods = async () => {
      try {
        const res = await fetch("/api/moods", { headers });
        if (res.status === 401) {
            handleLogout(); // Log out if unauthorized
            return;
        }
        const data = await res.json();
        setEntries(Array.isArray(data) ? data : data.moods || []);
      } catch (err) {
        console.error("Error fetching moods:", err);
        setError("Failed to load mood history.");
        setEntries([]);
      }
    };
    fetchMoods();
  }, [token, navigate]);

  // Add mood entry
  const handleAdd = async () => {
    if (!moodText.trim()) return;

    try {
      const res = await fetch("/api/moods", {
        method: "POST",
        headers,
        body: JSON.stringify({ text: moodText, level: moodLevel }),
      });
      if (!res.ok) throw new Error("Failed to add mood");

      const savedEntry = await res.json();
      setEntries([savedEntry, ...entries]); // newest first
      setMoodText("");
      setMoodLevel(5);
      inputRef.current?.focus();
      setError(null); // Clear any previous error
    } catch (err) {
      console.error("Error adding mood:", err);
      setError("Could not log mood. Please check your connection.");
    }
  };

  // Delete mood entry
  const handleDelete = async (id) => {
    try {
      const res = await fetch(`/api/moods/${id}`, {
        method: "DELETE",
        headers,
      });
      if (!res.ok) throw new Error("Failed to delete mood");

      setEntries(entries.filter((entry) => entry._id !== id));
      setError(null);
    } catch (err) {
      console.error("Error deleting mood:", err);
      setError("Could not delete mood entry.");
    }
  };

  // Map mood level to icon
  const getMoodIcon = (val, size = "w-6 h-6") => {
    let Icon;
    let colorClass;

    if (val <= 2) { Icon = FaAngry; colorClass = "text-red-500"; }
    else if (val <= 4) { Icon = FaFrown; colorClass = "text-orange-500"; }
    else if (val <= 6) { Icon = FaMeh; colorClass = "text-yellow-400"; }
    else if (val <= 8) { Icon = FaSmile; colorClass = "text-lime-500"; }
    else { Icon = FaGrinStars; colorClass = "text-green-500"; }

    return <Icon className={`${colorClass} ${size}`} />;
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-12">
      <Navbar onLogout={handleLogout}/>
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-8">
        
        {/* Header Section */}
        <header className="mb-10 text-center">
            <h1 className={`text-4xl font-extrabold text-${PRIMARY_COLOR}-700 dark:text-${PRIMARY_COLOR}-400 flex items-center justify-center space-x-2`}>
                <FiSmile className="w-8 h-8"/> <span>Mood Tracker</span>
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400 mt-2">
                Log your feelings and track your emotional trend over time.
            </p>
        </header>

        {/* Mood Logging Card */}
        <div className="bg-white dark:bg-gray-800 shadow-xl rounded-xl p-6 mb-10">
            <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-gray-100 border-b dark:border-gray-700 pb-2">
                What's your current state?
            </h2>

            {/* Input and Slider */}
            <div className="flex flex-col space-y-4">
                <input
                    ref={inputRef}
                    type="text"
                    value={moodText}
                    onChange={(e) => setMoodText(e.target.value)}
                    placeholder="Describe how you're feeling (e.g., 'A bit stressed but focused')"
                    className="p-3 border border-gray-300 dark:border-gray-600 rounded-lg w-full focus:ring-2 focus:ring-teal-500 focus:border-teal-500 dark:bg-gray-700 dark:text-gray-200"
                />

                <div className="flex items-center space-x-4 p-2 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <span className="text-lg font-medium text-gray-600 dark:text-gray-300 w-24 flex-shrink-0">
                        Mood Level:
                    </span>
                    {/* Render the current mood icon next to the slider */}
                    <div className="w-10 flex justify-center flex-shrink-0">
                        {getMoodIcon(moodLevel, "w-8 h-8")}
                    </div>
                    {/* MoodSlider component takes up remaining space */}
                    <MoodSlider value={moodLevel} onChange={setMoodLevel} />
                </div>
                
                {error && (
                    <p className="text-sm text-red-500 dark:text-red-400 text-center">{error}</p>
                )}

                <button
                    onClick={handleAdd}
                    className={`bg-${PRIMARY_COLOR}-500 text-white px-6 py-3 rounded-xl mt-4 text-lg font-semibold 
                                hover:bg-${PRIMARY_COLOR}-600 transition duration-200 shadow-lg shadow-${PRIMARY_COLOR}-500/50 
                                disabled:opacity-50`}
                    disabled={!moodText.trim()}
                >
                    Log Mood Entry ({moodLevel}/10)
                </button>
            </div>
        </div>

        {/* Mood History Section */}
        <div className="bg-white dark:bg-gray-800 shadow-xl rounded-xl p-6">
            <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-gray-100 border-b dark:border-gray-700 pb-2">
                Mood History
            </h2>

            <ul className="space-y-3">
                {entries.length > 0 ? (
                    entries.map((entry) => (
                        <li
                            key={entry._id}
                            className="flex justify-between items-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg hover:shadow-md transition duration-150 border-l-4 border-teal-400"
                        >
                            <div className="flex items-center space-x-4">
                                <div className="flex-shrink-0">
                                    {getMoodIcon(entry.level, "w-6 h-6")}
                                </div>
                                <div>
                                    <p className="text-md font-medium text-gray-800 dark:text-gray-100">
                                        {entry.text}
                                    </p>
                                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                                        {new Date(entry.date).toLocaleString()} (Level: {entry.level})
                                    </p>
                                </div>
                            </div>
                            <button
                                onClick={() => handleDelete(entry._id)}
                                className="text-red-400 hover:text-red-600 p-2 rounded-full hover:bg-red-50 dark:hover:bg-red-900/50 transition duration-150"
                                title="Delete Entry"
                            >
                                <FaTrashAlt className="w-4 h-4" />
                            </button>
                        </li>
                    ))
                ) : (
                    <li className="text-gray-500 italic p-4 text-center">
                        No mood entries yet. Log your first mood above!
                    </li>
                )}
            </ul>
        </div>
      </main>
    </div>
  );
};

export default MoodTracker;