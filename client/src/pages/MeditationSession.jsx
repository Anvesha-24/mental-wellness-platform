import React, { useState, useEffect } from "react";
import axios from "axios";

const MeditationSession = ({ meditationId, token }) => {
  const [meditation, setMeditation] = useState(null);
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [error, setError] = useState(null);

  // Fetch meditation details
  useEffect(() => {
    if (!meditationId) return;
    const fetchMeditation = async () => {
      try {
        const res = await axios.get(`/api/meditations/${meditationId}`);
        setMeditation(res.data);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch meditation");
      }
    };
    fetchMeditation();
  }, [meditationId]);

  // Timer logic
  useEffect(() => {
    let interval = null;
    if (isRunning) {
      interval = setInterval(() => setSeconds(prev => prev + 1), 1000);
    } else if (!isRunning && seconds !== 0) {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isRunning, seconds]);

  // Record meditation
  const handleStop = async () => {
    if (!meditationId) return;
    setIsRunning(false);
    try {
      await axios.post(
        "/api/meditations/record",
        { meditationId, durationCompleted: seconds },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("Meditation recorded successfully!");
      setSeconds(0);
    } catch (err) {
      console.error(err);
      alert("Error recording meditation");
    }
  };

  if (error) return <p>{error}</p>;
  if (!meditation) return <p>Loading...</p>;

  return (
    <div className="p-6 max-w-md mx-auto bg-white rounded-xl shadow-md">
      <h2 className="text-xl font-bold mb-2">{meditation.title}</h2>
      <p className="mb-4">{meditation.description}</p>
      <p>Category: {meditation.category} | Duration: {meditation.duration} min</p>

      {/* ✅ Audio Player */}
      <div className="my-4">
        <audio controls src={meditation.mediaURL} className="w-full">
          Your browser does not support the audio element.
        </audio>
      </div>

      {/* Timer & Buttons */}
      <div className="mt-4">
        <p className="text-lg font-semibold">Timer: {seconds}s</p>
        {!isRunning ? (
          <button
            className="px-4 py-2 bg-green-500 text-white rounded mr-2"
            onClick={() => setIsRunning(true)}
          >
            Start
          </button>
        ) : (
          <button
            className="px-4 py-2 bg-yellow-500 text-white rounded mr-2"
            onClick={() => setIsRunning(false)}
          >
            Pause
          </button>
        )}
        <button
          className="px-4 py-2 bg-red-500 text-white rounded"
          onClick={handleStop}
        >
          Stop & Save
        </button>
      </div>
    </div>
  );
};

export default MeditationSession;
