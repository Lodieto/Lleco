/*
  COMPOSANT: CookieBanner
  Bandeau cookies léger, conforme RGPD
  Design: glassmorphism, fond sombre, accent turquoise
*/

import { useState, useEffect } from "react";
import { X } from "lucide-react";

const COOKIE_KEY = "lleco_cookies_accepted";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Show banner only if user hasn't already accepted
    const accepted = localStorage.getItem(COOKIE_KEY);
    if (!accepted) {
      // Small delay for smoother UX
      const timer = setTimeout(() => setVisible(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem(COOKIE_KEY, "true");
    setVisible(false);
  };

  const handleClose = () => {
    localStorage.setItem(COOKIE_KEY, "true");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-50 transition-all duration-500 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
      }`}
    >
      <div className="bg-lleco-dark-alt/95 backdrop-blur-xl border-t border-white/8">
        <div className="container py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-lleco-text-muted leading-relaxed text-center sm:text-left">
            Ce site utilise des cookies strictement nécessaires à son fonctionnement et des cookies
            d'analyse anonymisés pour améliorer votre expérience.{" "}
            <a
              href="/mentions-legales"
              className="text-lleco-turquoise hover:underline"
            >
              En savoir plus
            </a>
          </p>
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={handleAccept}
              className="px-5 py-2 rounded-lg text-sm font-semibold bg-lleco-turquoise text-lleco-dark hover:bg-lleco-turquoise/90 transition-all duration-300"
            >
              Accepter
            </button>
            <button
              onClick={handleClose}
              className="p-2 rounded-lg text-lleco-text-muted hover:text-lleco-text hover:bg-white/5 transition-all"
              aria-label="Fermer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
