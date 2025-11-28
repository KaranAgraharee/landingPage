import { Facebook, Twitter, Linkedin, Github } from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-hero-background text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Copyright text */}
          <div className="text-hero-subtext text-sm">© {currentYear} SaaS Product. All rights reserved.</div>

          {/* Quick links */}
          <nav className="flex gap-6 text-sm">
            <a href="/privacy" className="text-hero-subtext hover:text-white transition-colors">
              Privacy
            </a>
            <a href="/terms" className="text-hero-subtext hover:text-white transition-colors">
              Terms
            </a>
            <a href="/contact" className="text-hero-subtext hover:text-white transition-colors">
              Contact
            </a>
            <a href="/support" className="text-hero-subtext hover:text-white transition-colors">
              Support
            </a>
          </nav>

          {/* Social media icons */}
          <div className="flex gap-4">
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-hero-subtext hover:text-hero-accent transition-colors"
              aria-label="Twitter"
            >
              <Twitter className="w-5 h-5" />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-hero-subtext hover:text-hero-accent transition-colors"
              aria-label="Facebook"
            >
              <Facebook className="w-5 h-5" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-hero-subtext hover:text-hero-accent transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-hero-subtext hover:text-hero-accent transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
