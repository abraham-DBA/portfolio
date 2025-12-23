"use client"

import Image from "next/image"

interface HeroProps {
  setActiveSection: (section: string) => void
}

export default function Hero({ setActiveSection }: HeroProps) {
  const handleScroll = (section: string) => {
    setActiveSection(section)
    const element = document.querySelector(`#${section}`)
    element?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section
      id="about"
      className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-background via-background to-secondary/5"
    >
      <div className="max-w-6xl w-full py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div>
            <div className="mb-8">
              <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-4 text-balance">Iroot Ezekiel</h1>
              <p className="text-2xl md:text-3xl text-primary font-semibold mb-6">
                Data Engineer & Fullstack Developer
              </p>
            </div>

            <div className="mb-12">
              <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                I design and build reliable data pipelines and full-stack web applications, combining data engineering with modern
                web development. My work focuses on structuring data effectively, automating workflows with Python, and delivering
                scalable applications using Next.js and Node.js.
              </p>
              <p className="text-base text-muted-foreground/80">
                I have hands-on experience working with relational databases such as PostgreSQL, SQL Server, and Oracle SQL,
                developing ETL workflows, and integrating systems using Python automation and web scraping. I also build
                production-ready applications with Prisma and Docker to ensure consistency and smooth deployment.
              </p>
            </div>


            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => handleScroll("projects")}
                className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
              >
                View My Work
              </button>
              <button
                onClick={() => handleScroll("contact")}
                className="px-8 py-3 border border-primary text-primary rounded-lg font-semibold hover:bg-primary/10 transition-colors"
              >
                Get In Touch
              </button>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="relative w-80 h-80 rounded-2xl overflow-hidden border-2 border-primary/30 shadow-2xl">
              <Image
                src="/images/me.jpeg"
                alt="Alex Rivera - Data Engineer and Fullstack Developer"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
