import React, { useEffect, useState } from "react";
import { Line, Bar } from "react-chartjs-2";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Navbar from "../component/Navbar";
import Footer from "../component/Footer";
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend } from "chart.js";

// Register chart elements
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend);

const Dashboard = () => {
  const navigate = useNavigate();

  // Logout function
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const [user, setUser] = useState({});
  const [moods, setMoods] = useState([]);
  const [meditations, setMeditations] = useState({}); // Initialize as object for stats/history
  const [journalEntries, setJournalEntries] = useState([]);
  const [recentActivities, setRecentActivities] = useState([]);
  const [quote, setQuote] = useState({ content: "", author: "" });

  // Use a calming theme color (MindSpace: Teal/Cyan)
  const PRIMARY_COLOR = "teal"; // Tailwind class prefix for teal
  const PRIMARY_HEX = "#14b8a6"; // Equivalent hex for tailwind 'teal-500'

  const token = localStorage.getItem("token");
  const config = token ? { headers: { Authorization: `Bearer ${token}` } } : {};

  //fetch data and handle auth
  useEffect(() => {
    // Redirect if no token is found (basic auth check)
    if (!token) {
      navigate("/login");
      return;
    }

    const fetchData = async () => {
      try {
        // Fetch dashboard data in parallel
        const [userRes, moodsRes, medRes, journalRes] = await Promise.all([
          axios.get("/api/users/me", config),
          axios.get("/api/moods", config),
          axios.post("/api/meditations/stats/user", {}, config), // Assuming this returns stats/history
          axios.get("/api/journal", config),
        ]);

        setUser(userRes.data);
        setMoods(moodsRes.data);
        setMeditations(medRes.data);
        setJournalEntries(journalRes.data);

        // Prepare recent activities
        const activities = [
          ...moodsRes.data.slice(0, 3).map((m) => ({
            type: "Mood",
            description: `Mood logged - ${m.level}/10`,
            date: m.date,
          })),
          ...(medRes.data.history
            ?.slice(0, 3)
            .map((m) => ({
              type: "Meditation",
              description: `Meditation - ${m.duration} mins`,
              date: m.date,
            })) || []),

          ...journalRes.data.slice(0, 3).map((j) => ({
            type: "Journal",
            description: `Journal Entry - ${j.title}`,
            date: j.date,
          })),
        ];

        // FIX: Correct sorting logic using Date object's getTime()
        activities.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        setRecentActivities(activities.slice(0, 4));
      } catch (err) {
        console.error("Error fetching dashboard data:", err);
        // FIX: Corrected typo: err.reponse -> err.response
        if (err.response && err.response.status === 401) {
          handleLogout();
        }
      }
      // Fetch quote separately
      fetchQuote();
    };

    const fetchQuote = async () => {
      try {
        const res = await axios.get("https://api.quotable.io/random");
        if (res.data && res.data.content) {
          setQuote({ content: res.data.content, author: res.data.author || "Anonymous" });
        } else {
          setQuote({ content: "The mind is everything. What you think you become.", author: "Buddha" });
        }
      } catch (err) {
        console.error("Quote fetch error:", err);
        setQuote({ content: "The mind is everything. What you think you become.", author: "Buddha" });
      }
    };

    fetchData();
  }, [token, navigate]);

  // helper: format week label (e.g., "Oct 1 - Oct 7")
  const formatWeekLabel = (date) => {
    const start = new Date(date);
    const end = new Date(date);
    end.setDate(end.getDate() + 6);
    const options = { month: "short", day: "numeric" };
    return `${start.toLocaleDateString("en-US", options)} - ${end.toLocaleDateString("en-US", options)}`;
  };

  // helper: get monday of the week
  const getWeekStart = (date) => {
    const d = new Date(date);
    const day = d.getDay(); // 0 (Sun) to 6 (Sat)
    const diff = d.getDate() - day + (day === 0 ? -6 : 1);
    return new Date(d.setDate(diff));
  };


  // helper function: calc avg mood for each completed week
  const getCompletedWeeklyAverages = (moods) => {
    // FIX: Check moods.length
    if (!moods.length) return [];

    const now = new Date();
    const currentWeekStart = getWeekStart(now);

    const weeks = {};
    moods.forEach((m) => {
      const date = new Date(m.date);
      // FIX: Use the 'date' variable
      const weekStart = getWeekStart(date);
      const key = weekStart.toISOString().split("T")[0];

      // skip current week(still ongoing)
      if (weekStart.getTime() === currentWeekStart.getTime()) return;

      if (!weeks[key]) weeks[key] = [];
      weeks[key].push(m.level);
    });

    // FIX: Corrected Object.keys() spelling
    return Object.keys(weeks)
      .map((key) => {
        const start = new Date(key);
        return {
          week: formatWeekLabel(start),
          avg: weeks[key].reduce((a, b) => a + b, 0) / weeks[key].length,
        };
      })
      .sort((a, b) => new Date(a.week.split(" - ")[0]) - new Date(b.week.split(" - ")[0])); // Sort by date
  };

  const weeklyMoodData = getCompletedWeeklyAverages(moods);

  // LOGIC FOR NEW CARD: Get the last completed week's data
  const lastCompletedWeek = weeklyMoodData.length > 0 
    ? weeklyMoodData[weeklyMoodData.length - 1] 
    : null;
    
  const averageMood = lastCompletedWeek ? lastCompletedWeek.avg.toFixed(1) : "N/A";


  // Chart Data Preparation (using constants for cleaner structure)
  const moodChart = {
    labels: moods.slice(0, 7).reverse().map(m => new Date(m.date).toLocaleDateString("en-US", { weekday: "short" })),
    datasets: [
      {
        label: "Mood (1-10)",
        data: moods.slice(0, 7).reverse().map(m => m.level),
        // Use primary theme color
        borderColor: PRIMARY_HEX,
        backgroundColor: `rgba(20, 184, 166, 0.4)`, // Lighter tint of primary color
        tension: 0.4, // Smoother line
        pointRadius: 6,
        pointBackgroundColor: PRIMARY_HEX,
        pointHoverRadius: 8,
      },
    ],
  };

  const medChart = {
    labels: meditations.history?.slice(0, 7).reverse().map(m => new Date(m.date).toLocaleDateString("en-US", { weekday: "short" })) || [],
    datasets: [
      {
        label: "Duration (mins)",
        data: meditations.history?.slice(0, 7).reverse().map(m => m.duration) || [],
        backgroundColor: PRIMARY_HEX, // Use primary theme color
        borderRadius: 8, // More modern rounded bars
        hoverBackgroundColor: `rgba(20, 184, 166, 0.8)`,
      },
    ],
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex flex-col">
      <Navbar handleLogout={handleLogout} />

      {/* Main Content Container: max-w-7xl for better desktop viewing */}
      <main className="max-w-7xl mx-auto w-full p-4 md:p-8 flex-1 mt-16">

        {/* Header/Greeting Section */}
        <header className="mb-8">
          <h1 className={`text-4xl font-extrabold text-${PRIMARY_COLOR}-700 dark:text-${PRIMARY_COLOR}-400 mb-2`}>
            Welcome Back, {user.name || "User"} 🧘
          </h1>
          <p className="text-lg text-gray-500 dark:text-gray-400">Your MindSpace wellness summary.</p>
        </header>

        {/* Motivational Quote - Sleeker Design */}
        <div className={`bg-white dark:bg-gray-800 border-l-4 border-${PRIMARY_COLOR}-500 shadow-md rounded-lg p-6 mb-8`}>
          <p className={`text-sm font-semibold text-${PRIMARY_COLOR}-600 dark:text-${PRIMARY_COLOR}-400 mb-1 flex items-center`}>
            ✨ Daily Focus
          </p>
          <p className="text-xl italic text-gray-700 dark:text-gray-200">"{quote.content}"</p>
          <p className="text-sm text-right mt-2 text-gray-500 dark:text-gray-400">— {quote.author}</p>
        </div>

        {/* Hero Cards: Grid updated to grid-cols-5 for the new metric */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mb-10">
          {[
            { icon: "🧘", label: "Meditation Sessions", value: meditations.sessions || 0, color: PRIMARY_COLOR, secondary: "bg-teal-100 dark:bg-teal-900 text-teal-700 dark:text-teal-300" },
            { icon: "🔥", label: "Current Streak", value: `${meditations.streak || 0} days`, color: "red", secondary: "bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300" },
            { icon: "🙂", label: "Current Mood", value: `${moods[0]?.level || "N/A"}`, color: "yellow", secondary: "bg-yellow-100 dark:bg-yellow-900 text-yellow-700 dark:text-yellow-300" },
            { icon: "✍️", label: "Journal Entries", value: journalEntries.length, color: "blue", secondary: "bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300" },
            // NEW CARD: Weekly Average Mood
            { 
              icon: "📅", 
              label: `Avg Mood ${lastCompletedWeek ? lastCompletedWeek.week : "(Last Week)"}`, 
              value: averageMood, 
              color: "purple", 
              secondary: "bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300" 
            },
          ].map((card, idx) => (
            <div
              key={idx}
              className={`bg-white dark:bg-gray-800 shadow-xl rounded-xl p-6 flex flex-col justify-between h-40 transform transition-all duration-300 hover:shadow-2xl border-b-4 border-${card.color}-500`}
            >
              <div className="flex justify-between items-start">
                <span className={`text-3xl p-2 rounded-full ${card.secondary}`}>{card.icon}</span>
                <p className={`text-4xl font-extrabold text-gray-900 dark:text-white`}>{card.value}</p>
              </div>
              <p className={`text-md font-medium text-gray-500 dark:text-gray-400 mt-4`}>{card.label}</p>
            </div>
          ))}
        </div>

        {/* Charts: Consistent Card Styling */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
          <div className="bg-white dark:bg-gray-800 shadow-xl rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-gray-100">Mood Trend (Last 7 Days)</h2>
            <Line
              data={moodChart}
              options={{
                responsive: true,
                plugins: {
                  legend: { position: "top", labels: { color: 'rgba(156, 163, 175)' } },
                  tooltip: { mode: "index", intersect: false }
                },
                scales: {
                  y: {
                    beginAtZero: true,
                    max: 10,
                    grid: { color: 'rgba(255, 255, 255, 0.1)' },
                    ticks: { color: 'rgba(156, 163, 175)' }
                  },
                  x: {
                    grid: { display: false },
                    ticks: { color: 'rgba(156, 163, 175)' }
                  }
                },
              }}
            />
          </div>

          <div className="bg-white dark:bg-gray-800 shadow-xl rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-gray-100">Meditation Duration (Last 7 Days)</h2>
            <Bar
              data={medChart}
              options={{
                responsive: true,
                plugins: { legend: { display: false }, tooltip: { mode: "index" } },
                scales: {
                  y: {
                    beginAtZero: true,
                    grid: { color: 'rgba(255, 255, 255, 0.1)' },
                    ticks: { color: 'rgba(156, 163, 175)' }
                  },
                  x: {
                    grid: { display: false },
                    ticks: { color: 'rgba(156, 163, 175)' }
                  }
                },
              }}
            />
          </div>
        </div>

        {/* Recent Activities: Timeline-style List */}
        <div className="bg-white dark:bg-gray-800 shadow-xl rounded-xl p-6">
          <h2 className="text-xl font-bold mb-6 text-gray-800 dark:text-gray-100">Recent Activities</h2>
          <ul className="space-y-3">
            {recentActivities.length > 0 ? (
              recentActivities.map((item, i) => (
                <li
                  key={i}
                  className={`flex items-center space-x-4 p-3 rounded-lg border-l-4 ${
                    item.type === "Meditation" ? "border-green-500 hover:bg-green-50 dark:hover:bg-gray-700" :
                    item.type === "Mood" ? "border-yellow-500 hover:bg-yellow-50 dark:hover:bg-gray-700" :
                    "border-blue-500 hover:bg-blue-50 dark:hover:bg-gray-700"
                  } transition duration-150`}
                >
                  <span className="text-2xl flex-shrink-0">
                    {item.type === "Meditation" ? "🧘" : item.type === "Mood" ? "🙂" : "✍️"}
                  </span>
                  <div className="flex justify-between items-center w-full">
                    <p className="font-medium text-gray-700 dark:text-gray-200">{item.description}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 flex-shrink-0">
                      {new Date(item.date).toLocaleString()}
                    </p>
                  </div>
                </li>
              ))
            ) : (
              <p className="text-gray-500 dark:text-gray-400 italic">No recent activities logged. Start tracking your wellness!</p>
            )}
          </ul>
        </div>
      </main>

      {/* Footer is assumed to exist in ../component/Footer */}
      {/* <Footer /> */}
    </div>
  );
};

export default Dashboard;