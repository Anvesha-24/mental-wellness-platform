import { Routes, Route, useNavigate, useLocation } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Landing from "./pages/Landing";
import Navbar from "./component/Navbar";
import Journal from "./pages/Journal";
import MoodTracker from "./pages/MoodTracker";
import MeditationPage from "./pages/MeditationPage";
import Help from "./pages/Help";
import Footer from "./component/Footer";
import Planner from "./pages/Planner";

function App() {
  const navigate = useNavigate();
  const location = useLocation();

  // Logout function
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  // Hide navbar on login/register/landing pages
  const hideNavbar =
    location.pathname === "/" ||
    location.pathname === "/login" ||
    location.pathname === "/register";

  return (
    <div className="flex flex-col min-h-screen">
      {!hideNavbar && <Navbar handleLogout={handleLogout} />} {/* ✅ Add this */}

      <div className="flex-grow">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/journal" element={<Journal />} />
          <Route path="/mood" element={<MoodTracker />} />
          <Route path="/meditation" element={<MeditationPage />} />
          <Route path="/help" element={<Help />} />
          <Route path="/planner" element={<Planner/>}  />
        </Routes>
      </div>

      <Footer />
    </div>
  );
}

export default App;
