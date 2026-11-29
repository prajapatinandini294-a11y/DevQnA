import { NavLink } from "react-router-dom";
import {
  Home, MessageSquare, Tags, Clock,
  UserRound, ShieldCheck, Settings, Plus
} from "lucide-react";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <p className="side-label">MENU</p>

      <NavLink to="/" end className="side-link">
        <Home size={18} /> Home
      </NavLink>

      <NavLink to="/unanswered" className="side-link">
        <Clock size={18} /> Unanswered
      </NavLink>

      <NavLink to="/tags" className="side-link">
        <Tags size={18} /> Explore tags
      </NavLink>

      <NavLink to="/ask" className="side-link">
        <Plus size={18} /> Ask a question
      </NavLink>

      <div className="side-divider" />

      <p className="side-label">PERSONAL</p>

      <NavLink to="/profile" className="side-link">
        <UserRound size={18} /> My profile
      </NavLink>

      <NavLink to="/moderator" className="side-link">
        <ShieldCheck size={18} /> Moderation
      </NavLink>

      <div className="sidebar-bottom">
        <div className="community-card">
          <MessageSquare size={19} />
          <strong>Community first.</strong>
          <p>Learn together. Share knowledge. Help developers grow.</p>
        </div>
        <div className="sidebar-footer">
          <span>DevQnA © 2026</span>
          <span>Built for developers</span>
        </div>
      </div>
    </aside>
  );
}