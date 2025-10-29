import React from "react";

const Footer = () => {
  return (
    <footer className="mt-16 w-full bg-gradient-to-r from-purple-200 via-pink-100 to-blue-100 py-6">
      <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between text-center md:text-left space-y-3 md:space-y-0">
        
        {/* 🌿 Left section */}
        <div>
          <h2 className="text-lg font-semibold text-purple-700">Mind Mentor</h2>
          <p className="text-gray-600 text-sm">
            Helping you find calm, clarity, and confidence — one chat at a time 💫
          </p>
        </div>

        {/* 🌐 Center section */}
        <div className="text-sm text-gray-500">
          <a href="/privacy" className="hover:text-purple-600 transition">Privacy Policy</a>
          <span className="mx-2">•</span>
          <a href="/terms" className="hover:text-purple-600 transition">Terms of Service</a>
        </div>

        {/* 💌 Right section */}
        <div className="text-gray-500 text-sm">
          Made with 💜 by <span className="font-medium text-purple-600">Team MindMentor</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
