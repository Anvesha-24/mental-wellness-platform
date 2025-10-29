import React from "react";
import ChatBox from "../component/ChatBox";
import Navbar from "../component/Navbar";
import { useNavigate } from "react-router-dom";
import { FiMessageSquare, FiBookOpen, FiExternalLink } from "react-icons/fi"; // Import icons for visual clarity

const Help = () => {
  const navigate = useNavigate();

  // Logout function
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  // Define some placeholder FAQs for the resources section
  const faqs = [
    { question: "How do I track my mood?", link: "/mood" },
    { question: "Where can I find guided meditations?", link: "/meditation" },
    { question: "What should I write in my journal?", link: "/journal" },
    { question: "How is my data kept private?", link: "/privacy" }, // Assuming a privacy policy page
  ];

  return (
    // 1. Refined Background: Soft gray/neutral background
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar handleLogout={handleLogout} />

      {/* Main Content Area */}
      <div className="max-w-6xl mx-auto p-4 sm:p-8 mt-8">

        {/* Header Section */}
        <header className="text-center mb-10">
          <h1 className="text-5xl font-extrabold mb-3 text-teal-600 dark:text-teal-400">
            Support Center
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
            Find immediate answers or chat with our wellness assistant for guidance on your journey.
          </p>
        </header>

        {/* Layout: Two-Column Split (Chatbox and Resources) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Column 1: Chatbox Area (2/3 width on large screens) */}
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-gray-800 shadow-2xl rounded-2xl p-6 h-full flex flex-col">
              <h2 className="text-2xl font-bold mb-4 flex items-center space-x-2 text-gray-800 dark:text-gray-100">
                <FiMessageSquare className="w-6 h-6 text-teal-500" />
                <span>Wellness Assistant Chat</span>
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 pb-4 border-b dark:border-gray-700">
                Ask any question related to mental wellness, app features, or tips.
              </p>
              {/* ChatBox component takes the remaining height */}
              <div className="flex-1 min-h-[500px]">
                <ChatBox />
              </div>
            </div>
          </div>

          {/* Column 2: Quick Resources (1/3 width on large screens) */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-gray-800 shadow-lg rounded-2xl p-6">
              <h2 className="text-2xl font-bold mb-5 flex items-center space-x-2 text-gray-800 dark:text-gray-100">
                <FiBookOpen className="w-6 h-6 text-teal-500" />
                <span>Quick Resources</span>
              </h2>
              <ul className="space-y-4">
                {faqs.map((item, index) => (
                  <li key={index}>
                    <button
                      onClick={() => navigate(item.link)}
                      className="w-full text-left p-3 rounded-lg bg-gray-50 dark:bg-gray-700 hover:bg-teal-50 dark:hover:bg-gray-600 transition duration-200 border border-gray-200 dark:border-gray-700 group"
                    >
                      <span className="text-md font-medium text-gray-700 dark:text-gray-200 group-hover:text-teal-600">
                        {item.question}
                      </span>
                      <FiExternalLink className="w-4 h-4 float-right mt-1 text-gray-400 group-hover:text-teal-600" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Contact Card */}
            <div className="mt-8 p-6 bg-teal-50 dark:bg-teal-900 rounded-2xl border-l-4 border-teal-500 shadow-md">
                <p className="text-lg font-semibold text-teal-800 dark:text-teal-200 mb-2">Need to talk to a person?</p>
                <p className="text-sm text-teal-700 dark:text-teal-300">
                    For technical or urgent support, please email us directly.
                </p>
                <a href="mailto:support@mindspace.com" className="mt-3 inline-block text-sm font-bold text-teal-600 dark:text-teal-400 hover:text-teal-700">
                    support@mindspace.com
                </a>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Help;