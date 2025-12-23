"use client"

import { useState } from "react"
import Navigation from "./components/navigation"
import Hero from "./components/hero"
import Skills from "./components/skills"
import Projects from "./components/projects"
import Experience from "./components/experience"
import Contact from "./components/contact"
import Footer from "./components/footer"

export default function Home() {
  const [activeSection, setActiveSection] = useState("home")

  return (
    <main className="min-h-screen bg-background">
      <Navigation activeSection={activeSection} setActiveSection={setActiveSection} />
      <Hero setActiveSection={setActiveSection} />
      <Skills />
      <Projects />
      <Experience />
      <Contact />
      <Footer />
    </main>
  )
}
