import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Auth.css";

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message);
        return;
      }

      // Save login details
      localStorage.setItem("jobtrackToken", data.token);
      localStorage.setItem("jobtrackUser", JSON.stringify(data.user));

      // Create basic profile automatically
      localStorage.setItem(
        "jobtrackProfile",
        JSON.stringify({
          name: data.user.name,
          email: data.user.email,
          phone: "",
          qualification: "",
          skills: "",
          location: "",
          about: ""
        })
      );

      // Notify other components
      window.dispatchEvent(new Event("authChanged"));

      alert("Login successful! Welcome to JobTrack.");

      navigate("/dashboard");

    } catch (error) {
      alert("Server connection failed!");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>Welcome Back!</h1>
        <p>Login to continue your career journey.</p>

        <form onSubmit={handleSubmit}>
          <label>Email Address</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <label>Password</label>
          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            value={form.password}
            onChange={handleChange}
            required
          />

          <button type="submit">Login</button>
        </form>

        <p className="auth-switch">
          Don't have an account? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;