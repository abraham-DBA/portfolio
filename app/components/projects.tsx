import Image from "next/image"
import { ExternalLink, Github } from "lucide-react"

export default function Projects() {
  const projects = [
    {
      title: "AutoMart Motors – Modern Car Marketplace Platform",
      description:
        "Built a full-stack car marketplace platform enabling users to browse vehicles, book test drives, and manage listings. Implemented secure authentication, role-based admin dashboards, AI-powered search, and optimized image handling with a performance-focused, production-ready architecture.",
      tags: [
        "Next.js",
        "React",
        "Prisma",
        "PostgreSQL",
        "Tailwind CSS",
        "Clerk",
        "Cloudinary",
        "AI Search"
      ],

      link: "https://automarthub.vercel.app/",
      github: "https://github.com/abraham-DBA/spearmotors",
      image: "/images/automart.png",
    },
    {
      title: "Finance Tracker App",
      description:
        "Designed and deployed a full-stack finance tracking application with automated transaction monitoring and AI-powered receipt scanning. Implemented background jobs for monthly reports, spending-limit enforcement, and real-time alerts using serverless workflows.",
      tags: ["Next.js", "Prisma", "NeonDB", "Gemini AI", "Arcjet", "Ingest"],
      link: "https://trackwisehub.vercel.app/",
      github: "https://github.com/abraham-DBA/TrackWise-Expense-Tracker",
      image: "/images/trackwise.png",
    },
    {
      title: "Customer Intelligence Dashboard",
      description:
        "Created a full-stack dashboard for marketing analytics. Frontend built with Next.js featuring real-time data visualization. Backend uses Python for complex ML-driven insights.",
      tags: ["Next.js", "React", "TypeScript", "Python", "Snowflake", "Recharts", "AI Search Insights"],
      link: "#",
      github: "#",
      image: "/images/project-customer.jpg",
    },
    {
      title: "Data Quality Framework",
      description:
        "Developed open-source framework for automated data quality testing. Integrates with dbt and Airflow workflows. Reduced data quality issues by 85% across organization.",
      tags: ["Python", "dbt", "Airflow", "PostgreSQL", "Pytest", "Docker"],
      link: "#",
      github: "#",
      image: "/images/project-quality.jpg",
    },
  ]

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">Featured Projects</h2>
          <div className="w-12 h-1 bg-primary rounded"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-card border border-border rounded-lg overflow-hidden hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10"
            >
              <div className="relative h-64 w-full bg-muted overflow-hidden">
                <Image
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              <div className="p-8">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                  <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <div className="flex gap-3">
                    <a
                      href={project.link}
                      className="text-muted-foreground hover:text-primary transition-colors"
                      aria-label="Visit project"
                    >
                      <ExternalLink size={20} />
                    </a>
                    <a
                      href={project.github}
                      className="text-muted-foreground hover:text-primary transition-colors"
                      aria-label="View source code"
                    >
                      <Github size={20} />
                    </a>
                  </div>
                </div>

                <p className="text-muted-foreground leading-relaxed mb-6">{project.description}</p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-3 py-1 bg-accent/10 text-accent rounded text-xs font-medium">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
