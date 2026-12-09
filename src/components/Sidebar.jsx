import { NavLink, useNavigate } from "react-router-dom";

import {
  Landmark,
  LayoutDashboard,
  ArrowLeftRight,
  Send,
  User,
  LogOut
} from "lucide-react";

import "../styles/Sidebar.css";

function Sidebar({ logout }) {

  const navigate = useNavigate();

  const handleLogout = () => {

  logout();

  navigate("/login", { replace: true });

};

  return (
    <aside className="sidebar">

      {/* Logo */}

      <div className="sidebar-logo">
        <Landmark size={32} />
        <h2>MiniBank</h2>
      </div>

      {/* Navigation */}

      <nav className="sidebar-menu">

        <NavLink
          to="/dashboard"
          className="sidebar-link"
        >
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </NavLink>

        <NavLink
          to="/transactions"
          className="sidebar-link"
        >
          <ArrowLeftRight size={20} />
          <span>Transactions</span>
        </NavLink>

        <NavLink
          to="/transfer"
          className="sidebar-link"
        >
          <Send size={20} />
          <span>Transfer</span>
        </NavLink>

        <NavLink
          to="/profile"
          className="sidebar-link"
        >
          <User size={20} />
          <span>Profile</span>
        </NavLink>

        <button
          className="sidebar-link logout-button"
          onClick={handleLogout}
        >
          <LogOut size={20} />
          <span>Logout</span>
        </button>

      </nav>

    </aside>
  );
}

export default Sidebar;