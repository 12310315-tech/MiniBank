import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  UserRound,
  ChevronDown,
  User,
  LogOut
} from "lucide-react";

import "../styles/Navbar.css";

function Navbar({ userName, logout }) {

  const [open, setOpen] = useState(false);

  const navigate = useNavigate();

  const handleProfile = () => {
    setOpen(false);
    navigate("/profile");
  };

const handleLogout = () => {

  setOpen(false);

  logout();

  navigate("/login", { replace: true });

};

  return (
    <header className="navbar">

      <div className="navbar-user">

        <button
          className="navbar-user-button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
        >

          <div className="navbar-avatar">
            <UserRound size={20} />
          </div>

          <span>{userName}</span>

          <ChevronDown size={16} />

        </button>

        {/* Dropdown Menu */}

        {open && (

          <div className="navbar-dropdown">

            <button onClick={handleProfile}>
              <User size={17} />
              My Profile
            </button>

            <button onClick={handleLogout}>
              <LogOut size={17} />
              Logout
            </button>

          </div>

        )}

      </div>

    </header>
  );
}

export default Navbar;