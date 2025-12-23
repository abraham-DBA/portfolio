export default function Skills() {
  const skillCategories = [
    {
      title: "Data Engineering",
      skills: [
        "Apache Spark",
        "Python",
        "SQL",
        "AWS (S3, Redshift, Lambda)",
        "Apache Kafka",
        "dbt",
        "Airflow",
        "Snowflake",
      ],
    },
    {
      title: "Backend Development",
      skills: ["Node.js", "TypeScript", "PostgreSQL", "MongoDB", "REST APIs", "GraphQL", "Docker", "Kubernetes"],
    },
    {
      title: "Frontend Development",
      skills: [
        "React",
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Vue.js",
        "State Management",
        "Web Performance",
        "Accessibility",
      ],
    },
    {
      title: "Cloud & DevOps",
      skills: [
        "AWS",
        "Google Cloud",
        "Terraform",
        "CI/CD Pipelines",
        "Git",
        "Linux",
        "Monitoring & Logging",
        "Infrastructure as Code",
      ],
    },
  ]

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
