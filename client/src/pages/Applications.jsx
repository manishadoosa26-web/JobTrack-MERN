import { useEffect, useState } from "react";
import "./Applications.css";

function Applications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch applications from MongoDB
  useEffect(() => {
    fetch("http://localhost:5000/api/jobs")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch applications");
        }
        return response.json();
      })
      .then((data) => {
        setApplications(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setLoading(false);
      });
  }, []);

  // Delete application
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this application?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(
        `http://localhost:5000/api/jobs/${id}`,
        { method: "DELETE" }
      );

      if (!response.ok) {
        throw new Error("Failed to delete application");
      }

      setApplications((previous) =>
        previous.filter((app) => app._id !== id)
      );

      alert("Application deleted successfully!");
    } catch (error) {
      alert(error.message);
    }
  };

  // Update application status
  const handleStatusChange = async (id, newStatus) => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/jobs/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ status: newStatus }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to update status");
      }

      const updatedJob = await response.json();

      setApplications((previous) =>
        previous.map((app) =>
          app._id === id ? updatedJob : app
        )
      );

      alert("Status updated successfully!");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="applications-page">
      <h1>My Applications</h1>
      <p>Track and manage your job applications.</p>

      {loading ? (
        <p>Loading applications...</p>
      ) : applications.length === 0 ? (
        <div className="empty-applications">
          <h3>No applications yet!</h3>
          <p>Your applied jobs will appear here.</p>
        </div>
      ) : (
        <div className="applications-table-container">
          <table>
            <thead>
              <tr>
                <th>Company</th>
                <th>Role</th>
                <th>Location</th>
                <th>Salary</th>
                <th>Applied Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {applications.map((app) => (
                <tr key={app._id}>
                  <td>{app.company}</td>
                  <td>{app.role}</td>
                  <td>{app.location || "-"}</td>
                  <td>{app.salary || "-"}</td>

                  <td>
                    {app.appliedDate
                      ? new Date(app.appliedDate).toLocaleDateString()
                      : "-"}
                  </td>

                  <td>
                    <select
                      value={app.status || "Applied"}
                      onChange={(e) =>
                        handleStatusChange(app._id, e.target.value)
                      }
                      className="status-select"
                    >
                      <option value="Applied">Applied</option>
                      <option value="Interview">Interview</option>
                      <option value="Selected">Selected</option>
                      <option value="Rejected">Rejected</option>
                    </select>
                  </td>

                  <td>
                    <button
                      onClick={() => handleDelete(app._id)}
                      className="delete-btn"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default Applications;