import AnimatedSection from "./AnimatedSection";
import { cn } from "@/lib/utils";

interface PageHeroProps {
  title: string;
  subtitle: string;
  accentColor?: "turquoise" | "green" | "orange";
  backgroundImage?: string;
}

const accentClasses = {
  turquoise: "text-lleco-turquoise",
  green: "text-lleco-green",
  orange: "text-lleco-orange",
};

const glowClasses = {
  turquoise: "bg-lleco-turquoise/10",
  green: "bg-lleco-green/10",
  orange: "bg-lleco-orange/10",
};

export default function PageHero({
  title,
  subtitle,
  accentColor = "turquoise",
  backgroundImage,
}: PageHeroProps) {
  return (
    <section className="relative pt-32 pb-16 md:pt-40 md:pb-24 overflow-hidden">
      {/* Background image with overlay */}
      {backgroundImage && (
        <div className="absolute inset-0">
          <img
            src={backgroundImage}
            alt=""
            className="w-full h-full object-cover opacity-35"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-lleco-dark/40 via-lleco-dark/65 to-lleco-dark/90" />
        </div>
      )}

      {/* Accent glow */}
      <div
        className={cn(
          "absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] rounded-full blur-[120px] opacity-50",
          glowClasses[accentColor]
        )}
      />

      <div className="container relative">
        <AnimatedSection>
          <div className={cn("inline-block px-3 py-1 rounded-full text-xs font-medium mb-6 border", {
            "text-lleco-turquoise border-lleco-turquoise/20 bg-lleco-turquoise/5": accentColor === "turquoise",
            "text-lleco-green border-lleco-green/20 bg-lleco-green/5": accentColor === "green",
            "text-lleco-orange border-lleco-orange/20 bg-lleco-orange/5": accentColor === "orange",
          })}>
            {accentColor === "turquoise" && "Conseil & Audit"}
            {accentColor === "green" && "Formation"}
            {accentColor === "orange" && "Développement"}
          </div>
        </AnimatedSection>
        <AnimatedSection delay={100}>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-lleco-text max-w-3xl leading-tight">
            {title}
          </h1>
        </AnimatedSection>
        <AnimatedSection delay={200}>
          <p className="mt-6 text-lg md:text-xl text-lleco-text-muted max-w-2xl leading-relaxed">
            {subtitle}
          </p>
        </AnimatedSection>
      </div>
    </section>
  );
}
