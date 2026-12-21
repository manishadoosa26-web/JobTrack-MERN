import { useState, useEffect } from "react";
import "./Profile.css";

function Profile() {
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    qualification: "B.Tech",
    skills: "",
    location: "",
    about: ""
  });

  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    const user = JSON.parse(
      localStorage.getItem("jobtrackUser") || "null"
    );

    const savedProfile = JSON.parse(
      localStorage.getItem("jobtrackProfile") || "null"
    );

    if (savedProfile) {
      setProfile({
        ...savedProfile,
        name: user?.name || savedProfile.name,
        email: user?.email || savedProfile.email
      });
      setIsSaved(true);
    } else if (user) {
      setProfile({
        name: user.name,
        email: user.email,
        phone: "",
        qualification: "B.Tech",
        skills: "",
        location: "",
        about: ""
      });
      setIsSaved(false);
    }
  }, []);

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    localStorage.setItem(
      "jobtrackProfile",
      JSON.stringify(profile)
    );

    setIsSaved(true);
    alert("Profile saved successfully!");
  };

  const handleEdit = () => {
    setIsSaved(false);
  };

  return (
    <div className="profile-page">
      <div className="profile-card">

        <div className="profile-heading">
          <h1>My Profile</h1>
          <p>Manage your personal and professional information.</p>
        </div>

        {isSaved ? (
          <div className="saved-profile">

            <div className="profile-avatar">
              {profile.name.charAt(0).toUpperCase()}
            </div>

            <h2>{profile.name}</h2>
            <p className="profile-email">{profile.email}</p>

            <div className="profile-details">
              <div>
                <strong>Phone Number</strong>
                <p>{profile.phone || "Not provided"}</p>
              </div>

              <div>
                <strong>Qualification</strong>
                <p>{profile.qualification}</p>
              </div>

              <div>
                <strong>Skills</strong>
                <p>{profile.skills || "Not provided"}</p>
              </div>

              <div>
                <strong>Preferred Location</strong>
                <p>{profile.location || "Not provided"}</p>
              </div>

              <div>
                <strong>About Me</strong>
                <p>{profile.about || "Not provided"}</p>
              </div>
            </div>

            <button onClick={handleEdit}>Edit Profile</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>

            <label>Full Name</label>
            <input
              name="name"
              value={profile.name}
              onChange={handleChange}
              required
            />

            <label>Email Address</label>
            <input
              name="email"
              type="email"
              value={profile.email}
              onChange={handleChange}
              required
            />

            <label>Phone Number</label>
            <input
              name="phone"
              value={profile.phone}
              onChange={handleChange}
              placeholder="Enter phone number"
            />

            <label>Qualification</label>
            <select
              name="qualification"
              value={profile.qualification}
              onChange={handleChange}
            >
              <option>B.Tech</option>
              <option>M.Tech</option>
              <option>BCA</option>
              <option>MCA</option>
              <option>Other</option>
            </select>

            <label>Skills</label>
            <input
              name="skills"
              value={profile.skills}
              onChange={handleChange}
              placeholder="Python, Java, React..."
            />

            <label>Preferred Location</label>
            <input
              name="location"
              value={profile.location}
              onChange={handleChange}
              placeholder="Hyderabad, Remote..."
            />

            <label>About Me</label>
            <textarea
              name="about"
              value={profile.about}
              onChange={handleChange}
              placeholder="Tell us about yourself..."
            />

            <button type="submit">Save Profile</button>
          </form>
        )}
      </div>
    </div>
  );
}

export default Profile;