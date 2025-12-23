export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-secondary/5 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto text-center">
        <p className="text-muted-foreground text-sm mb-2">© {currentYear} Iroot Ezekiel. All rights reserved.</p>
        <p className="text-muted-foreground/60 text-xs">Designed and built with React & Next.js</p>
      </div>
    </footer>
  )
}
