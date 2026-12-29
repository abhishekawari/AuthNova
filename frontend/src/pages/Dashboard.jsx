import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ShieldCheck, User, LogOut, CheckCircle } from "lucide-react";

function Dashboard() {
  const [user, setUser] = useState(null);
  const [message, setMessage] = useState("Verifying your account...");
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/");
      return;
    }

    const getDashboard = async () => {
      try {
        const response = await fetch("https://authnova-backend.onrender.com/protected", {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Authentication failed");
        }

        setUser(data.user);
        setMessage(data.message);

      } catch (error) {
        localStorage.removeItem("token");
        setMessage(error.message);
        setTimeout(() => navigate("/"), 1500);
      }
    };

    getDashboard();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="dashboard-page">
      <nav className="dashboard-nav">
        <div className="dashboard-brand">
          <ShieldCheck size={28} />
          <span>AuthNova</span>
        </div>

        <button className="logout-button" onClick={handleLogout}>
          <LogOut size={18} />
          Logout
        </button>
      </nav>

      <main className="dashboard-content">
        <div className="dashboard-card">
          <div className="success-icon">
            <CheckCircle size={42} />
          </div>

          <h1>Welcome to AuthNova!</h1>
          <p className="dashboard-subtitle">
            Your account is securely authenticated.
          </p>

          {user ? (
            <div className="user-info">
              <User size={22} />
              <div>
                <span>Logged in as</span>
                <h3>{user.username}</h3>
              </div>
            </div>
          ) : (
            <p>{message}</p>
          )}

          {user && (
            <div className="security-status">
              <ShieldCheck size={20} />
              JWT Authentication Verified
            </div>
          )}

          <button className="auth-button" onClick={handleLogout}>
            Logout Securely <LogOut size={18} />
          </button>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;