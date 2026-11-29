import { Link } from "react-router-dom";
import { Search, Code2 } from "lucide-react";

export default function Navbar() {
  return (
    <header className="navbar">
      <Link to="/" className="brand">
        <div className="brand-icon">
          <Code2 size={22} />
        </div>
        <span>Dev<span className="brand-light">QnA</span></span>
      </Link>

      <div className="nav-search">
        <Search size={18} />
        <input placeholder="Search questions, tags..." />
        <kbd>⌘ K</kbd>
      </div>

      <div className="nav-actions">
        <Link to="/login" className="login-btn">Log in</Link>
        <Link to="/register" className="signup-btn">Sign up</Link>
      </div>
    </header>
  );
}