
import { Routes, Route, Outlet } from "react-router-dom";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AskQuestion from "./pages/AskQuestion";
import QuestionDetails from "./pages/QuestionDetails";
import Unanswered from "./pages/Unanswered";
import Tags from "./pages/Tags";
import Profile from "./pages/Profile";
import ModeratorPanel from "./pages/ModeratorPanel";
import AdminPanel from "./pages/AdminPanel";

// Main Layout
function MainLayout() {
  return (
    <div className="app-shell">
      <Navbar />

      <div className="main-layout">
        <Sidebar />

        <main className="main-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

// App Routes
export default function App() {
  return (
    <Routes>
      {/* Authentication */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Main Application */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/ask" element={<AskQuestion />} />

        {/* Question Details */}
        <Route path="/question/:id" element={<QuestionDetails />} />

        <Route path="/unanswered" element={<Unanswered />} />
        <Route path="/tags" element={<Tags />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/moderator" element={<ModeratorPanel />} />
        <Route path="/admin" element={<AdminPanel />} />
      </Route>

      {/* Invalid URL */}
      <Route path="*" element={<h2>404 - Page Not Found</h2>} />
    </Routes>
  );
}
