import "./Opportunities.css";

const internships = [
  { company: "Google", role: "Software Engineering Intern", location: "Hyderabad", mode: "Hybrid", stipend: "Paid", category: "Software Development", link: "https://www.google.com/about/careers/applications/jobs/results/" },
  { company: "Microsoft", role: "Cloud Engineering Intern", location: "Bengaluru", mode: "Hybrid", stipend: "Paid", category: "Cloud Computing", link: "https://jobs.careers.microsoft.com/" },
  { company: "Amazon", role: "SDE Intern", location: "India", mode: "Onsite", stipend: "Paid", category: "Development", link: "https://www.amazon.jobs/" },
  { company: "IBM", role: "AI Intern", location: "Bengaluru", mode: "Hybrid", stipend: "Paid", category: "Artificial Intelligence", link: "https://www.ibm.com/careers" },
  { company: "Salesforce", role: "Developer Intern", location: "India", mode: "Remote", stipend: "Paid", category: "Web Development", link: "https://careers.salesforce.com/" },
  { company: "Infosys", role: "Technology Intern", location: "Pune", mode: "Onsite", stipend: "Check employer", category: "Technology", link: "https://career.infosys.com/" },
];

function Internships() {
  return (
    <div className="opportunities-page">
      <div className="opportunity-heading">
        <h1>Find Internships</h1>
        <p>Build your skills and gain practical industry experience.</p>
      </div>

      <div className="opportunity-grid">
        {internships.map((item, index) => (
          <div className="opportunity-card" key={index}>
            <h3>{item.role}</h3>
            <h4>{item.company}</h4>
            <p>📍 {item.location}</p>
            <p>💼 {item.mode}</p>
            <p>🎯 {item.category}</p>
            <span className="opportunity-badge">{item.stipend}</span>
            <a href={item.link} target="_blank" rel="noreferrer">
              Apply / View Openings →
            </a>
          </div>
        ))}
      </div>
      <p className="listing-note">Sample internship roles. Verify availability and stipend on employer websites.</p>
    </div>
  );
}

export default Internships;