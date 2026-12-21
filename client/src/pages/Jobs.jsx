import "./Opportunities.css";

const jobs = [
  { company: "Google", role: "Software Engineer", location: "Hyderabad", mode: "Hybrid", salary: "As per company standards", link: "https://www.google.com/about/careers/applications/jobs/results/" },
  { company: "Microsoft", role: "Associate Software Engineer", location: "Bengaluru", mode: "Hybrid", salary: "As per company standards", link: "https://jobs.careers.microsoft.com/" },
  { company: "Amazon", role: "Software Development Engineer", location: "Chennai", mode: "Onsite", salary: "As per company standards", link: "https://www.amazon.jobs/" },
  { company: "Infosys", role: "Systems Engineer", location: "Pune", mode: "Onsite", salary: "As per company standards", link: "https://career.infosys.com/" },
  { company: "Accenture", role: "Associate Software Engineer", location: "Hyderabad", mode: "Hybrid", salary: "As per company standards", link: "https://www.accenture.com/in-en/careers" },
  { company: "Wipro", role: "Project Engineer", location: "Bengaluru", mode: "Onsite", salary: "As per company standards", link: "https://careers.wipro.com/" },
];

function Jobs() {
  return (
    <div className="opportunities-page">
      <div className="opportunity-heading">
        <h1>Explore Jobs</h1>
        <p>Find full-time and part-time career opportunities across India.</p>
      </div>

      <div className="opportunity-grid">
        {jobs.map((job, index) => (
          <div className="opportunity-card" key={index}>
            <h3>{job.role}</h3>
            <h4>{job.company}</h4>
            <p>📍 {job.location}</p>
            <p>💼 {job.mode}</p>
            <p>💰 {job.salary}</p>
            <span className="opportunity-badge">Full-time</span>
            <a href={job.link} target="_blank" rel="noreferrer">
              View Openings →
            </a>
          </div>
        ))}
      </div>
      <p className="listing-note">Sample role listings. Check company websites for current vacancies.</p>
    </div>
  );
}

export default Jobs;