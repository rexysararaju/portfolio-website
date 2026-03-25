import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { personalInfo } from "@/data/personal";

const links = [
  { icon: FiLinkedin, href: personalInfo.links.linkedin, label: "LinkedIn" },
  { icon: FiGithub,   href: personalInfo.links.github,   label: "GitHub"   },
  { icon: FiMail,     href: `mailto:${personalInfo.email}`, label: "Email" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface/60">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Name + copyright */}
        <div className="text-center sm:text-left">
          <p className="text-sm font-semibold text-text-primary font-mono">
            <span className="text-primary">R</span>exy Sara Raju
          </p>
          <p className="text-xs text-text-secondary mt-0.5">
            © {year} · Built with Next.js &amp; ❤️
          </p>
        </div>

        {/* Social icons */}
        <div className="flex items-center gap-4">
          {links.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("mailto") ? undefined : "_blank"}
              rel="noopener noreferrer"
              aria-label={label}
              className="text-text-secondary hover:text-primary transition-colors duration-200"
            >
              <Icon size={18} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
