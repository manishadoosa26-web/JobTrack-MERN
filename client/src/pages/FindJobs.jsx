import { useState } from "react";

const jobsData = [
  {
    id: 1,
    company: "Google",
    role: "Software Engineering Intern",
    location: "Hyderabad",
    mode: "Hybrid",
    type: "Internship",
    salary: "Paid Internship",
    link: "https://www.google.com/about/careers/applications/jobs/results/",
  },
  {
    id: 2,
    company: "Microsoft",
    role: "Software Engineer",
    location: "Hyderabad",
    mode: "Hybrid",
    type: "Full-time",
    salary: "As per company standards",
    link: "https://jobs.careers.microsoft.com/global/en/search",
  },
  {
    id: 3,
    company: "Amazon",
    role: "SDE Intern",
    location: "Bengaluru",
    mode: "Onsite",
    type: "Internship",
    salary: "Paid Internship",
    link: "https://www.amazon.jobs/en/",
  },
  {
    id: 4,
    company: "Infosys",
    role: "Systems Engineer",
    location: "Pune",
    mode: "Onsite",
    type: "Full-time",
    salary: "As per company standards",
    link: "https://career.infosys.com/",
  },
  {
    id: 5,
    company: "TCS",
    role: "Assistant System Engineer",
    location: "All India",
    mode: "Hybrid",
    type: "Full-time",
    salary: "As per company standards",
    link: "https://www.tcs.com/careers",
  },
  {
    id: 6,
    company: "Wipro",
    role: "Project Engineer",
    location: "Bengaluru",
    mode: "Onsite",
    type: "Full-time",
    salary: "As per company standards",
    link: "https://careers.wipro.com/",
  },
  {
    id: 7,
    company: "Accenture",
    role: "Associate Software Engineer",
    location: "Hyderabad",
    mode: "Hybrid",
    type: "Full-time",
    salary: "As per company standards",
    link: "https://www.accenture.com/in-en/careers",
  },
  {
    id: 8,
    company: "Cognizant",
    role: "Programmer Analyst Trainee",
    location: "Chennai",
    mode: "Onsite",
    type: "Full-time",
    salary: "As per company standards",
    link: "https://careers.cognizant.com/",
  },
  {
    id: 9,
    company: "Capgemini",
    role: "Software Engineer",
    location: "Mumbai",
    mode: "Hybrid",
    type: "Full-time",
    salary: "As per company standards",
    link: "https://www.capgemini.com/careers/",
  },
  {
    id: 10,
    company: "Deloitte",
    role: "Technology Analyst",
    location: "Hyderabad",
    mode: "Hybrid",
    type: "Full-time",
    salary: "As per company standards",
    link: "https://www.deloitte.com/global/en/careers.html",
  },
  {
    id: 11,
    company: "IBM",
    role: "Software Developer",
    location: "Bengaluru",
    mode: "Hybrid",
    type: "Full-time",
    salary: "As per company standards",
    link: "https://www.ibm.com/careers",
  },
  {
    id: 12,
    company: "Salesforce",
    role: "Software Engineering Intern",
    location: "Remote",
    mode: "Remote",
    type: "Internship",
    salary: "Paid Internship",
    link: "https://careers.salesforce.com/",
  },
  {
    id: 13,
    company: "Oracle",
    role: "Associate Software Engineer",
    location: "Bengaluru",
    mode: "Onsite",
    type: "Full-time",
    salary: "As per company standards",
    link: "https://www.oracle.com/careers/",
  },
  {
    id: 14,
    company: "Zoho",
    role: "Software Developer",
    location: "Chennai",
    mode: "Onsite",
    type: "Full-time",
    salary: "As per company standards",
    link: "https://www.zoho.com/careers/",
  },
  {
    id: 15,
    company: "Tech Mahindra",
    role: "Associate Software Engineer",
    location: "Noida",
    mode: "Hybrid",
    type: "Full-time",
    salary: "As per company standards",
    link: "https://www.techmahindra.com/careers/",
  },
];

function FindJobs() {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("All India");
  const [workMode, setWorkMode] = useState("All");
  const [jobType, setJobType] = useState("All");

  const filteredJobs = jobsData.filter((job) => {
    const matchesSearch =
      job.company.toLowerCase().includes(search.toLowerCase()) ||
      job.role.toLowerCase().includes(search.toLowerCase());

    const matchesLocation =
      location === "All India" ||
      job.location === location ||
      job.location === "All India" ||
      (location === "Remote" && job.mode === "Remote");

    const matchesMode =
      workMode === "All" || job.mode === workMode;

    const matchesType =
      jobType === "All" || job.type === jobType;

    return (
      matchesSearch &&
      matchesLocation &&
      matchesMode &&
      matchesType
    );
  });

  return (
    <div className="find-jobs-page">
      <div className="page-heading">
        <h1>Find Your Next Opportunity</h1>
        <p>Explore career opportunities across India.</p>
      </div>

      <div className="job-filters">
        <input
          type="text"
          placeholder="Search company or job role..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        >
          <option>All India</option>
          <option>Hyderabad</option>
          <option>Bengaluru</option>
          <option>Chennai</option>
          <option>Pune</option>
          <option>Mumbai</option>
          <option>Delhi NCR</option>
          <option>Noida</option>
          <option>Remote</option>
        </select>

        <select
          value={workMode}
          onChange={(e) => setWorkMode(e.target.value)}
        >
          <option value="All">All Work Modes</option>
          <option value="Remote">Remote</option>
          <option value="Onsite">Onsite</option>
          <option value="Hybrid">Hybrid</option>
        </select>

        <select
          value={jobType}
          onChange={(e) => setJobType(e.target.value)}
        >
          <option value="All">All Job Types</option>
          <option value="Internship">Internship</option>
          <option value="Full-time">Full-time</option>
          <option value="Part-time">Part-time</option>
          <option value="Contract">Contract</option>
          <option value="Apprenticeship">Apprenticeship</option>
        </select>
      </div>

      <div className="jobs-result-heading">
        <h2>Explore Jobs</h2>
        <span>{filteredJobs.length} opportunities listed</span>
      </div>

      <div className="jobs-list">
        {filteredJobs.length > 0 ? (
          filteredJobs.map((job) => (
            <div className="job-card" key={job.id}>
              <div className="job-card-top">
                <div>
                  <h3>{job.role}</h3>
                  <h4>{job.company}</h4>
                </div>

                <span className="job-type-badge">{job.type}</span>
              </div>

              <div className="job-details">
                <span>📍 {job.location}</span>
                <span>💼 {job.mode}</span>
                <span>💰 {job.salary}</span>
              </div>

              <div className="job-card-bottom">
                <small>
                  Example role. Check the employer website for current vacancies.
                </small>

                <a
                  href={job.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="view-job-btn"
                >
                  View Openings →
                </a>
              </div>
            </div>
          ))
        ) : (
          <div className="no-jobs">
            <h3>No matching jobs found</h3>
            <p>Try changing your search or filters.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default FindJobs;