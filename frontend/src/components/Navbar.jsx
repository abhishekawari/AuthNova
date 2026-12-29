import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShieldCheck, LogIn, UserPlus, LogOut } from "lucide-react";

function Navbar() {
  const navigate = useNavigate();
  const isLoggedIn = Boolean(localStorage.getItem("token"));

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <nav className="main-navbar">
      <Link to="/" className="navbar-brand">
        <ShieldCheck size={28} />
        <span>AuthNova</span>
      </Link>

      <div className="navbar-links">
        {isLoggedIn ? (
          <>
            <Link to="/dashboard">Dashboard</Link>
            <button onClick={handleLogout}>
              <LogOut size={17} /> Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/"> <LogIn size={17} /> Login</Link>
            <Link to="/register">
              <UserPlus size={17} /> Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;