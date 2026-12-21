import { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("jobtrackUser") || "null")
  );

  useEffect(() => {
  const updateUser = () => {
    const savedUser = localStorage.getItem("jobtrackUser");
    setUser(savedUser ? JSON.parse(savedUser) : null);
  };

  window.addEventListener("authChanged", updateUser);
  window.addEventListener("storage", updateUser);

  return () => {
    window.removeEventListener("authChanged", updateUser);
    window.removeEventListener("storage", updateUser);
  };
}, []);

  const handleLogout = () => {
    localStorage.removeItem("jobtrackToken");
    localStorage.removeItem("jobtrackUser");

    window.dispatchEvent(new Event("authChanged"));

    alert("Logged out successfully!");
    navigate("/login");
  };

  return (
    <nav className="main-navbar">
      <NavLink to="/" className="brand">
        JobTrack<span>.</span>
      </NavLink>

      <div className="nav-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/jobs">Jobs</NavLink>
        <NavLink to="/internships">Internships</NavLink>
        <NavLink to="/courses">Courses</NavLink>
        <NavLink to="/applications">My Applications</NavLink>
        <NavLink to="/profile">My Profile</NavLink>
        <NavLink to="/dashboard">Dashboard</NavLink>
        <NavLink to="/add-application">Add Application</NavLink>
      </div>

      <div className="nav-actions">
        {user ? (
          <>
            <span className="welcome-user">
              Hi, {user.name}
            </span>

            <button
              className="logout-btn"
              onClick={handleLogout}
            >
              Sign Out
            </button>
          </>
        ) : (
          <>
            <NavLink to="/login" className="login-btn">
              Login
            </NavLink>

            <NavLink to="/register" className="register-btn">
              Register
            </NavLink>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;