import React from "react";
import { Linkedin, Github, Mail } from "../assets/icons";

const socialLinks = [
  {
    id: "linkedin",
    Icon: Linkedin,
    href: "https://www.linkedin.com/company/techdeiv",
    label: "LinkedIn"
  },
  {
    id: "github",
    Icon: Github,
    href: "https://github.com/techdeiv",
    label: "GitHub"
  },
  {
    id: "email",
    Icon: Mail,
    href: "mailto:contato@techdeiv.com",
    label: "E-mail"
  }
];

export default function Footer() {
  return (
    <footer
      className="bg-darkBg border-t border-primary/20 py-6 mt-16"
      aria-label="Rodapé"
    >
      <div className="max-w-7xl mx-auto flex flex-col items-center justify-center gap-4 sm:flex-row sm:justify-between px-6 sm:px-10">
        <p className="text-textSecondary text-sm select-none">
          &copy; {new Date().getFullYear()} TechDeiv. Todos os direitos reservados.
        </p>
        <nav aria-label="Redes sociais" className="flex space-x-6">
          {socialLinks.map(({ id, Icon, href, label }) => (
            <a
              key={id}
              href={href}
              aria-label={label}
              target="_blank"
              rel="noopener noreferrer"
              className="text-textSecondary hover:text-primary transition-colors duration-300"
              tabIndex={0}
            >
              <Icon className="w-6 h-6" aria-hidden="true" />
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
