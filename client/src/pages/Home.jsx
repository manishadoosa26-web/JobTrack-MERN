import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <div className="home-page">

      <section className="hero-section">
        <div className="hero-content">
          <span className="hero-tag">YOUR CAREER STARTS HERE</span>

          <h1>
            Find Your Dream Job <br />
            <span>Build Your Future</span>
          </h1>

          <p>
            Explore thousands of job opportunities, internships
            and courses to grow your career.
          </p>

          <div className="hero-buttons">
            <Link to="/jobs" className="primary-btn">Explore Jobs</Link>
            <Link to="/internships" className="secondary-btn">
              Find Internships
            </Link>
          </div>
        </div>
      </section>

      <section className="home-categories">
        <h2>Explore Opportunities</h2>
        <p>Choose what you are looking for.</p>

        <div className="category-grid">

          <Link to="/jobs" className="category-card">
            <div className="category-icon">💼</div>
            <h3>Find Jobs</h3>
            <p>Discover full-time and part-time opportunities.</p>
            <span>Explore Jobs →</span>
          </Link>

          <Link to="/internships" className="category-card">
            <div className="category-icon">🎓</div>
            <h3>Internships</h3>
            <p>Gain practical experience and start your career.</p>
            <span>Explore Internships →</span>
          </Link>

          <Link to="/courses" className="category-card">
            <div className="category-icon">📚</div>
            <h3>Online Courses</h3>
            <p>Learn new skills and improve your knowledge.</p>
            <span>Explore Courses →</span>
          </Link>

        </div>
      </section>

      <section className="home-cta">
        <h2>Ready to take the next step?</h2>
        <p>Create your profile and explore opportunities.</p>
        <Link to="/register" className="primary-btn">
          Get Started
        </Link>
      </section>

    </div>
  );
}

export default Home;