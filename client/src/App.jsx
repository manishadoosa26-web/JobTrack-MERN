import "./App.css";
import { Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Jobs from "./pages/Jobs";
import Internships from "./pages/Internships";
import Courses from "./pages/Courses";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import Applications from "./pages/Applications";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/internships" element={<Internships />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/applications" element={<Applications />} />

        {/* Existing JobTrack features */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/add-application" element={<AddApplication />} />
        <Route path="/find-jobs" element={<Navigate to="/jobs" />} />

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>

      <Footer />
    </>
  );
}

// Dashboard
function Dashboard() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/jobs")
      .then((res) => res.json())
      .then((data) => setJobs(data))
      .catch((error) => console.error(error));
  }, []);

  return (
    <div className="main-content">
      <h1>Dashboard</h1>
      <p>Welcome back! Track your career journey.</p>

      <section className="stats-container">
        <div className="stat-card">
          <p>Total Applications</p>
          <h2>{jobs.length}</h2>
        </div>

        <div className="stat-card">
          <p>Interviews</p>
          <h2>{jobs.filter((j) => j.status === "Interview").length}</h2>
        </div>

        <div className="stat-card">
          <p>Selected</p>
          <h2>{jobs.filter((j) => j.status === "Selected").length}</h2>
        </div>

        <div className="stat-card">
          <p>Rejected</p>
          <h2>{jobs.filter((j) => j.status === "Rejected").length}</h2>
        </div>
      </section>
    </div>
  );
}

// Add Application
function AddApplication() {
  const [form, setForm] = useState({
    company: "",
    role: "",
    location: "",
    salary: "",
    appliedDate: "",
    status: "Applied",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/jobs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to save application");
      }

      alert("Application added successfully!");

      setForm({
        company: "",
        role: "",
        location: "",
        salary: "",
        appliedDate: "",
        status: "Applied",
      });
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="main-content">
      <h1>Add New Application</h1>
      <p>Enter the details of the job you applied for.</p>

      <form className="application-form" onSubmit={handleSubmit}>
        <input name="company" placeholder="Company Name" value={form.company} onChange={handleChange} required />
        <input name="role" placeholder="Job Role" value={form.role} onChange={handleChange} required />
        <input name="location" placeholder="Location" value={form.location} onChange={handleChange} />
        <input name="salary" placeholder="Salary" value={form.salary} onChange={handleChange} />
        <input type="date" name="appliedDate" value={form.appliedDate} onChange={handleChange} />

        <select name="status" value={form.status} onChange={handleChange}>
          <option value="Applied">Applied</option>
          <option value="Interview">Interview</option>
          <option value="Selected">Selected</option>
          <option value="Rejected">Rejected</option>
        </select>

        <button type="submit">Save Application</button>
      </form>
    </div>
  );
}

export default App;