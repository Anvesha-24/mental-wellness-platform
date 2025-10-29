import React, { useState } from "react";
import { FaAngry, FaFrown, FaMeh, FaSmile, FaGrinStars } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import Navbar from "../component/Navbar";
const MoodSlider = ({ onChange }) => {
  const [value, setValue] = useState(5);

  // Return icon based on value
  const getMoodIcon = (val) => {
    if (val <= 2) return <FaAngry className="text-red-600 text-4xl" />;
    if (val <= 4) return <FaFrown className="text-orange-500 text-4xl" />;
    if (val <= 6) return <FaMeh className="text-yellow-400 text-4xl" />;
    if (val <= 8) return <FaSmile className="text-lime-500 text-4xl" />;
    return <FaGrinStars className="text-green-500 text-4xl" />;
  };

  const handleChange = (e) => {
    const val = Number(e.target.value);
    setValue(val);
    if (onChange) onChange(val);
  };


    const navigate = useNavigate();
  
    // Logout function
    const handleLogout = () => {
      localStorage.removeItem("token");
      navigate("/login");
    };
  return (
    <div className="flex flex-col items-center space-y-2 w-full">
       <Navbar handleLogout={handleLogout} />
      <div>{getMoodIcon(value)}</div>
      <input
        type="range"
        min="1"
        max="10"
        value={value}
        onChange={handleChange}
        className="w-full h-2 rounded-lg appearance-none"
        style={{
          background: `linear-gradient(to right, #4ade80 ${(value - 1) * 11.11}%, #d1fae5 0%)`,
        }}
      />
      <div className="flex justify-between w-full text-sm px-1">
        {Array.from({ length: 10 }, (_, i) => i + 1).map((num) => (
          <span key={num}>{num}</span>
        ))}
      </div>
    </div>
  );
};

export default MoodSlider;
