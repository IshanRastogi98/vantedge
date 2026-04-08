import Link from "next/link";
import { Sparkles, ExternalLink } from "lucide-react";

const REPO_URL = "https://github.com/ishanRastogi98/vantedge";

const quickLinks = [
  { label: "Explore Courses", href: "/explore" },
  { label: "Sign In", href: "/login" },
  { label: "Get Started", href: "/signup" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Service", href: "#" },
];

const developers = [
  { name: "Ishan Rastogi", id: "24U020103" },
  { name: "Aditya Gupta", id: "24U020112" },
];

export function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-border/50 bg-card/30 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">

          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Sparkles className="size-5 text-primary" />
              <span className="text-lg font-bold gradient-text">VantEdge</span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              An AI-powered learning & practice platform built for students.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={REPO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-1.5"
                >

                  GitHub Repo
                  <ExternalLink className="size-3" />
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4">Legal</h4>
            <ul className="space-y-2.5">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4">Developed By</h4>
            <ul className="space-y-2.5">
              {developers.map((dev) => (
                <li key={dev.id}>
                  <p className="text-sm text-foreground font-medium">{dev.name}</p>
                  <p className="text-xs text-muted-foreground font-mono">{dev.id}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-border/50 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            © 2026 VantEdge. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground/60">
            Built for learning. Powered by AI.
          </p>
        </div>
      </div>
    </footer>
  );
}
