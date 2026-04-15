import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="min-h-[80vh] flex items-center justify-center">
      <div className="container text-center">
        <p className="font-display text-8xl md:text-9xl font-bold text-lleco-turquoise/20 mb-4">
          404
        </p>
        <h1 className="font-display text-2xl md:text-3xl font-bold text-lleco-text mb-4">
          Page non trouvée
        </h1>
        <p className="text-lleco-text-muted mb-8 max-w-md mx-auto">
          La page que vous recherchez n'existe pas ou a été déplacée.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold bg-lleco-turquoise text-lleco-dark hover:bg-lleco-turquoise/90 transition-all duration-300 hover:shadow-[0_0_20px_rgba(125,211,192,0.3)]"
        >
          <ArrowLeft className="w-4 h-4" />
          Retour à l'accueil
        </Link>
      </div>
    </section>
  );
}
