import { Mail, Linkedin, Github, Twitter } from "lucide-react"

export default function Contact() {
  const socialLinks = [
    { icon: Mail, href: "mailto:alex@example.com", label: "Email", color: "hover:text-primary" },
    { icon: Linkedin, href: "#", label: "LinkedIn", color: "hover:text-primary" },
    { icon: Github, href: "#", label: "GitHub", color: "hover:text-primary" },
    { icon: Twitter, href: "#", label: "Twitter", color: "hover:text-primary" },
  ]

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-foreground mb-4">Let's Connect</h2>
        <div className="w-12 h-1 bg-primary rounded mx-auto mb-12"></div>

        <div className="max-w-2xl mx-auto mb-12">
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            I'm always interested in hearing about new projects and opportunities. Whether you have a question or just
            want to say hello, feel free to reach out.
          </p>

          <a
            href="mailto:alex@example.com"
            className="inline-block px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors mb-12"
          >
            Send Me an Email
          </a>
        </div>

        {/* Social Links */}
        <div className="flex justify-center gap-8">
          {socialLinks.map(({ icon: Icon, href, label, color }) => (
            <a
              key={label}
              href={href}
              className={`text-muted-foreground ${color} transition-colors`}
              aria-label={label}
            >
              <Icon size={28} />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
