import "./Opportunities.css";

const courses = [
  { name: "Python Programming", platform: "freeCodeCamp", level: "Beginner", price: "Free", link: "https://www.freecodecamp.org/learn/" },
  { name: "Web Development", platform: "Coursera", level: "Beginner", price: "Free and Paid options", link: "https://www.coursera.org/" },
  { name: "Machine Learning", platform: "Google", level: "Intermediate", price: "Free", link: "https://developers.google.com/machine-learning" },
  { name: "Data Science", platform: "IBM", level: "Beginner", price: "Free and Paid options", link: "https://www.coursera.org/professional-certificates/ibm-data-science" },
  { name: "Cloud Computing", platform: "AWS", level: "Beginner", price: "Free learning resources", link: "https://skillbuilder.aws/" },
  { name: "Java Programming", platform: "Oracle", level: "Beginner", price: "Free", link: "https://dev.java/learn/" },
];

function Courses() {
  return (
    <div className="opportunities-page">
      <div className="opportunity-heading">
        <h1>Explore Courses</h1>
        <p>Learn new skills and prepare yourself for your dream career.</p>
      </div>

      <div className="opportunity-grid">
        {courses.map((course, index) => (
          <div className="opportunity-card" key={index}>
            <h3>{course.name}</h3>
            <h4>{course.platform}</h4>
            <p>📚 Level: {course.level}</p>
            <p>💰 {course.price}</p>
            <a href={course.link} target="_blank" rel="noreferrer">
              Explore Course →
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Courses;