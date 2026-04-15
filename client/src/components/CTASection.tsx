import { Link } from "wouter";
import AnimatedSection from "./AnimatedSection";

interface CTASectionProps {
  title?: string;
  subtitle?: string;
  buttonText?: string;
  buttonHref?: string;
}

export default function CTASection({
  title = "Prêt à passer à l'action ?",
  subtitle = "Discutons de vos enjeux IA. Premier échange sans engagement.",
  buttonText = "Prendre contact",
  buttonHref = "/contact",
}: CTASectionProps) {
  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-lleco-turquoise/5 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-lleco-turquoise/8 rounded-full blur-[120px]" />

      <div className="container relative text-center">
        <AnimatedSection>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-lleco-text mb-4 mx-auto">
            {title}
          </h2>
          <p className="text-lg text-lleco-text-muted max-w-xl mx-auto mb-8">
            {subtitle}
          </p>
          <Link
            href={buttonHref}
            className="inline-flex items-center px-8 py-4 rounded-lg text-base font-semibold bg-lleco-turquoise text-lleco-dark hover:bg-lleco-turquoise/90 transition-all duration-300 hover:shadow-[0_0_30px_rgba(125,211,192,0.3)] hover:-translate-y-0.5"
          >
            {buttonText}
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
}
