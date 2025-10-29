import React, { useState, useEffect, useCallback } from "react";
import { Play, Pause, RotateCcw, Sunrise, Moon, Zap, Heart } from "lucide-react";
import Navbar from "../component/Navbar";
import { useNavigate } from "react-router-dom";

const formatTime = (secs) => {
  const minutes = Math.floor(secs / 60);
  const seconds = secs % 60;
  return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
};



const MEDITATIONS_DATA = [
  {
    id: 1,
    title: "Morning Calm",
    description:
      "Start your day with peace and positive energy. Ideal for a fresh beginning.",
    duration: 900,
    Icon: Sunrise,
    image:
      "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 2,
    title: "Evening Relaxation",
    description:
      "Unwind and release stress before sleeping. Prepare for a restful night.",
    duration: 1200,
    Icon: Moon,
    image:
      "https://images.unsplash.com/photo-1525097487452-6278ff080c31?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 3,
    title: "Mindful Focus",
    description:
      "Recenter your thoughts and improve clarity. Perfect for a quick break.",
    duration: 1800,
    Icon: Zap,
    image:
      "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=1200&q=80",
  },
];

const affirmations = [
  "Peace is not found outside; it blooms within.",
  "Every breath is a new beginning.",
  "You are safe, grounded, and calm.",
  "Let go of the rush. Embrace the stillness.",
  "Inhale clarity. Exhale doubt.",
];

const MeditationPage = () => {
  const [loading, setLoading] = useState(true);
  const [isMeditating, setIsMeditating] = useState(false);
  const [timeLeft, setTimeLeft] = useState(60);
  const [currentMeditation, setCurrentMeditation] = useState(null);
  const [isComplete, setIsComplete] = useState(false);
  const [affirmation, setAffirmation] = useState("");
  const [streak, setStreak] = useState(0);


    const navigate = useNavigate();
  
    // Logout function
    const handleLogout = () => {
      localStorage.removeItem("token");
      navigate("/login");
    };
  // Simulate loading and set default meditation
  useEffect(() => {
    setTimeout(() => {
      const first = MEDITATIONS_DATA[0];
      setCurrentMeditation(first);
      setTimeLeft(first.duration);
      setAffirmation(
        affirmations[Math.floor(Math.random() * affirmations.length)]
      );
      setLoading(false);
      loadStreak();
    }, 800);
  }, []);

  // Countdown timer
  useEffect(() => {
    if (!isMeditating || isComplete) return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setIsMeditating(false);
          setIsComplete(true);
          updateStreak();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isMeditating, isComplete]);

  const handleStart = () => {
    setIsComplete(false);
    setIsMeditating(true);
  };
  const handlePause = () => setIsMeditating(false);
  const handleReset = () => {
    setIsMeditating(false);
    setIsComplete(false);
    setTimeLeft(currentMeditation.duration);
  };

  const handleChangeMeditation = useCallback(() => {
    const nextMeditations = MEDITATIONS_DATA.filter(
      (m) => m.id !== currentMeditation.id
    );
    const random =
      nextMeditations[Math.floor(Math.random() * nextMeditations.length)];

    if (random) {
      setCurrentMeditation(random);
      setTimeLeft(random.duration);
      setIsMeditating(false);
      setIsComplete(false);
      setAffirmation(
        affirmations[Math.floor(Math.random() * affirmations.length)]
      );
    }
  }, [currentMeditation]);

  const loadStreak = () => {
    const saved = localStorage.getItem("meditationStreak");
    if (saved) setStreak(Number(saved));
  };
  const updateStreak = () => {
    const today = new Date().toLocaleDateString();
    const last = localStorage.getItem("lastMeditationDate");
    let newStreak = streak;
    if (today !== last) {
      newStreak++;
      localStorage.setItem("lastMeditationDate", today);
      localStorage.setItem("meditationStreak", newStreak);
      setStreak(newStreak);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="w-10 h-10 border-4 border-indigo-400 border-t-transparent rounded-full animate-spin" />
        <p className="ml-3 text-gray-600 font-medium">Loading calm...</p>
      </div>
    );
  }

  const initialDuration = currentMeditation?.duration || 60;
  const progressPercent = ((initialDuration - timeLeft) / initialDuration) * 100;

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-blue-100 via-teal-50 to-indigo-100 overflow-hidden flex flex-col">
      {/* Navbar */}
       <Navbar handleLogout={handleLogout} />

      {/* Ambient floating circles */}
      {[...Array(15)].map((_, i) => (
        <div
          key={i}
          className="absolute bg-white/30 rounded-full blur-xl animate-float"
          style={{
            width: `${8 + Math.random() * 12}px`,
            height: `${8 + Math.random() * 12}px`,
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            animationDuration: `${4 + Math.random() * 6}s`,
            animationDelay: `${Math.random() * 3}s`,
          }}
        />
      ))}

      {/* Main grid layout */}
      <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-16 flex-grow px-6 py-20 md:px-16">

        {/* Left Panel – quotes, streak */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-4 max-w-xs">
          <h2 className="text-2xl font-semibold text-indigo-700">🌞 Daily Growth</h2>
          <p className="text-lg text-gray-600 italic">
            “{affirmation}”
          </p>
          <div className="mt-4 bg-white/70 px-4 py-3 rounded-2xl shadow">
            <p className="text-indigo-600 font-medium">
              Streak: <span className="font-bold">{streak} days 🕊️</span>
            </p>
          </div>
        </div>

        {/* Main Meditation Card */}
        <div className="bg-white shadow-xl shadow-indigo-200/50 rounded-[30px] p-8 w-full max-w-lg text-center border border-gray-50 backdrop-blur-sm">
          <div className="relative mb-6">
            <img
              src={currentMeditation.image}
              alt={currentMeditation.title}
              className="rounded-2xl w-full h-56 sm:h-64 object-cover shadow-md"
            />
            <div className="absolute top-4 left-4 p-2 bg-white/80 rounded-full shadow">
              <currentMeditation.Icon className="w-6 h-6 text-indigo-600" />
            </div>
          </div>

          <h2 className="text-3xl font-bold text-indigo-700 mb-2">
            {currentMeditation.title}
          </h2>
          <p className="text-gray-600 mb-6 italic">
            {currentMeditation.description}
          </p>

          {/* Timer ring */}
          <div className="relative flex items-center justify-center mb-8">
            <svg className="w-48 h-48 transform -rotate-90">
              <circle
                className="text-gray-200"
                strokeWidth="10"
                stroke="currentColor"
                fill="transparent"
                r="85"
                cx="96"
                cy="96"
              />
              <circle
                className={`transition-all duration-1000 ${
                  isMeditating ? "text-teal-500" : "text-indigo-400"
                }`}
                strokeWidth="10"
                strokeDasharray={2 * Math.PI * 85}
                strokeDashoffset={
                  (2 * Math.PI * 85) * (1 - progressPercent / 100)
                }
                strokeLinecap="round"
                stroke="currentColor"
                fill="transparent"
                r="85"
                cx="96"
                cy="96"
              />
            </svg>
            <div
              className={`absolute text-6xl font-thin ${
                isMeditating ? "text-teal-700" : "text-indigo-700"
              }`}
            >
              {formatTime(timeLeft)}
            </div>
          </div>

          {isComplete && (
            <div className="mb-6 bg-green-100 text-green-800 px-4 py-3 rounded-xl font-semibold shadow-sm flex justify-center items-center space-x-2">
              <Heart className="w-5 h-5 fill-green-700" />
              <span>Session complete. You’re glowing calm. 🌿</span>
            </div>
          )}

          {/* Controls */}
          <div className="flex justify-center space-x-4 mb-6">
            {!isMeditating && timeLeft > 0 ? (
              <button
                onClick={handleStart}
                className="flex items-center px-6 py-3 rounded-full bg-teal-500 text-white font-semibold hover:bg-teal-600 shadow-md hover:scale-105 transition"
              >
                <Play className="w-5 h-5 mr-2" />
                {isComplete ? "Restart" : "Start"}
              </button>
            ) : (
              <button
                onClick={handlePause}
                className="flex items-center px-6 py-3 rounded-full bg-yellow-400 text-gray-800 font-semibold hover:bg-yellow-500 shadow-md hover:scale-105 transition"
              >
                <Pause className="w-5 h-5 mr-2" />
                Pause
              </button>
            )}

            {(isMeditating || timeLeft < currentMeditation.duration) && (
              <button
                onClick={handleReset}
                className="px-4 py-3 rounded-full bg-gray-100 text-gray-700 hover:bg-gray-200 transition"
              >
                <RotateCcw className="w-6 h-6" />
              </button>
            )}
          </div>

          <button
            onClick={handleChangeMeditation}
            className="w-full mt-4 bg-purple-100 hover:bg-purple-200 text-purple-700 font-semibold px-6 py-3 rounded-full transition flex items-center justify-center space-x-2"
          >
            <Heart className="w-4 h-4" />
            <span>Choose a Different Journey</span>
          </button>
        </div>

        {/* Right Panel – breathing guide or tips */}
        <div className="flex flex-col items-center md:items-end text-center md:text-right max-w-xs space-y-3">
          <h2 className="text-2xl font-semibold text-indigo-700">🫧 Mindful Tip</h2>
          <p className="text-gray-600 italic">
            Breathe deeply — in for 4, hold for 4, out for 4.  
            Feel the air calm your thoughts.
          </p>
          <div className="mt-4 w-20 h-20 bg-teal-300/30 rounded-full animate-breathe" />
        </div>
      </div>

      {/* Animations */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); opacity: 0.5; }
          50% { transform: translateY(-20px); opacity: 0.9; }
        }
        .animate-float {
          animation: float ease-in-out infinite;
        }
        @keyframes breathe {
          0%, 100% { transform: scale(0.9); opacity: 0.6; }
          50% { transform: scale(1.1); opacity: 1; }
        }
        .animate-breathe {
          animation: breathe 6s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default MeditationPage;
