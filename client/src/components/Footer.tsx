import { Link } from "wouter";
import { Linkedin, Twitter } from "lucide-react";

const footerLinks = [
  { name: "Accueil", href: "/" },
  { name: "Conseil & Audit IA", href: "/conseil-audit-ia" },
  { name: "Formation IA", href: "/formation-ia" },
  { name: "Développement", href: "/developpement-solutions-ia" },
  { name: "À propos", href: "/a-propos" },
  { name: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-lleco-dark">
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
          {/* Column 1: Brand */}
          <div>
            <Link href="/" className="inline-block">
              <span className="font-display text-2xl font-bold tracking-tight text-lleco-text">
                Ll<span className="text-lleco-turquoise">e</span>co
              </span>
            </Link>
            <p className="mt-4 text-sm text-lleco-text-muted leading-relaxed max-w-xs">
              Conseil, formation & développement IA.
              <br />
              Autonomie, opérationnel & action.
            </p>
          </div>

          {/* Column 2: Links */}
          <div>
            <h4 className="font-display font-semibold text-sm text-lleco-text mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-lleco-text-muted hover:text-lleco-turquoise transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div>
            <h4 className="font-display font-semibold text-sm text-lleco-text mb-4">
              Contact
            </h4>
            <a
              href="mailto:contact@lleco.fr"
              className="text-sm text-lleco-text-muted hover:text-lleco-turquoise transition-colors"
            >
              contact@lleco.fr
            </a>
            <div className="flex items-center gap-3 mt-4">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-white/5 text-lleco-text-muted hover:text-lleco-turquoise hover:bg-white/10 transition-all"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-white/5 text-lleco-text-muted hover:text-lleco-turquoise hover:bg-white/10 transition-all"
                aria-label="X (Twitter)"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-lleco-text-muted">
            &copy; 2026 Lleco. Tous droits réservés.
          </p>
          <Link
            href="/mentions-legales"
            className="text-xs text-lleco-text-muted hover:text-lleco-turquoise transition-colors"
          >
            Mentions légales & Politique de confidentialité
          </Link>
        </div>
      </div>
    </footer>
  );
}
