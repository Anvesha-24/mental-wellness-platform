import React from "react"; 
import { Link } from "react-router-dom"; 
import { FiHome, FiSmile, FiWind, FiHelpCircle, FiLogOut } from "react-icons/fi"; 
import { FaBook } from "react-icons/fa";
import { IoLeafOutline } from "react-icons/io5";
import { FaCalendarAlt } from "react-icons/fa";


// Navbar component
const Navbar = ({ handleLogout }) => {

  // Navigation items
  const navItems = [
    { to: "/dashboard", label: "Home", Icon: FiHome },
    { to: "/mood", label: "Mood Tracker", Icon: FiSmile },
    { to: "/meditation", label: "Meditation", Icon: IoLeafOutline },
    { to: "/journal", label: "Journal", Icon: FaBook },
    { to: "/help", label: "Support", Icon: FiHelpCircle },
    { to:"/planner", label:"Planner", Icon:FaCalendarAlt},
  ];
 
  return (
    <nav className="bg-white shadow-lg border-b border-gray-100 fixed top-0 left-0 w-full z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link 
              to="/dashboard" 
              className="text-2xl font-extrabold text-teal-600 hover:text-teal-700 transition duration-150 flex items-center space-x-1"
            >
              <FiWind className="w-6 h-6" />
              <span>MindSpace</span>
            </Link>
          </div>

          {/* Links */}
          <div className="flex items-center space-x-6">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="flex items-center space-x-2 text-gray-600 hover:text-teal-600 transition duration-150 font-medium text-base p-2 rounded-lg hover:bg-teal-50"
              >
                <item.Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </Link>
            ))}
          </div>

          {/* Logout button */}
          <button
            onClick={handleLogout} // Use the prop function directly
            className="flex items-center space-x-2 bg-white border border-red-400 text-red-500 px-4 py-2 rounded-lg text-sm font-medium hover:bg-red-50 transition duration-150 shadow-sm"
          >
            <FiLogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
