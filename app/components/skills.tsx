export default function Skills() {
  const skillCategories = [
  {
    title: "Data Engineering & Databases",
    skills: [
      "Data Warehousing",
      "ETL Processes",
      "SQL",
      "PostgreSQL",
      "SQL Server",
      "Oracle SQL",
      "Query Optimization",
      "Database Design",
    ],
  },
  {
    title: "Python Automation & Scraping",
    skills: [
      "Python",
      "Selenium",
      "Requests",
      "BeautifulSoup",
      "Task Automation",
      "Web Scraping",
      "Data Processing",
      "System Integration",
    ],
  },
  {
    title: "Backend & Full-Stack Development",
    skills: [
      "Node.js",
      "Next.js",
      "JavaScript",
      "REST APIs",
      "Prisma ORM",
      "Authentication & Authorization",
      "Server-side Logic",
    ],
  },
  {
    title: "Frontend Development",
    skills: [
      "React",
      "Next.js",
      "HTML",
      "CSS",
      "Bootstrap",
      "Responsive Design",
      "UI Integration",
      "Performance Optimization",
    ],
  },
  {
    title: "DevOps & Tooling",
    skills: [
      "Docker",
      "Git & GitHub",
      "Linux Fundamentals",
      "Environment Configuration",
      "Deployment Basics",
      "Debugging",
    ],
  },
];

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/10">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">Skills & Expertise</h2>
          <div className="w-12 h-1 bg-primary rounded"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="bg-card border border-border rounded-lg p-6 hover:border-primary/50 transition-colors"
            >
              <h3 className="text-xl font-bold text-foreground mb-6">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium hover:bg-primary/20 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
