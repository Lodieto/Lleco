/*
  PAGE: Formation IA
  Accent: vert (#a8d860)
  Design: Glassmorphism organique, fond sombre
*/

import SEOHead from "@/components/SEOHead";
import PageHero from "@/components/PageHero";
import AnimatedSection from "@/components/AnimatedSection";
import GlassCard from "@/components/GlassCard";
import CTASection from "@/components/CTASection";
import {
  BookOpen,
  Users,
  Briefcase,
  Code2,
  Clock,
  Monitor,
  MapPin,
  CheckCircle2,
  GraduationCap,
  Repeat,
  Wrench,
  Zap,
} from "lucide-react";

const FORMATION_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663510135730/7MfTkCDKcwidz4c3F2BiH7/formation-ia-atmUWy3hZGskMrtVcqGx22.webp";

export default function FormationIA() {
  return (
    <>
      <SEOHead
        title="Formation IA — Lleco"
        description="Formations IA pratiques pour vos équipes. 80% pratique, 20% théorie. Vos collaborateurs apprennent sur leurs vrais cas d'usage."
      />

      <PageHero
        title="Formation IA"
        subtitle="Vos équipes apprennent en pratiquant sur leurs cas d'usage. Pas sur des exemples génériques."
        accentColor="green"
        backgroundImage={FORMATION_IMG}
      />

      {/* Le problème */}
      <section className="section-dark-alt py-20 md:py-28">
        <div className="container">
          <AnimatedSection>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-lleco-text mb-12 max-w-3xl">
              Une formation IA utile, ça ne ressemble pas à un cours magistral.
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {[
              "La plupart des formations IA restent théoriques et ne changent rien au quotidien",
              "Vos équipes repartent avec des concepts mais sans savoir les appliquer",
              "Les outils évoluent trop vite pour des formations figées dans le temps",
              "Ce qu'il faut : apprendre en faisant, sur vos propres données et tâches",
            ].map((text, i) => (
              <AnimatedSection key={i} delay={i * 100}>
                <GlassCard className="flex items-start gap-4 h-full" accentColor="green">
                  <BookOpen className="w-5 h-5 text-lleco-green shrink-0 mt-0.5" />
                  <p className="text-lleco-text-muted text-sm leading-relaxed">{text}</p>
                </GlassCard>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Notre approche pédagogique */}
      <section className="section-dark py-20 md:py-28">
        <div className="container">
          <AnimatedSection>
            <div className="flex items-baseline gap-4 mb-12">
              <h2 className="font-display text-3xl md:text-4xl font-bold text-lleco-text">
                80% pratique, 20% théorie.
              </h2>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {[
              {
                icon: Users,
                text: "On identifie les tâches quotidiennes de vos équipes avant la formation",
              },
              {
                icon: Briefcase,
                text: "Chaque participant travaille sur un cas d'usage réel issu de son métier",
              },
              {
                icon: Wrench,
                text: "On forme par la pratique : chaque session produit un livrable concret",
              },
              {
                icon: Repeat,
                text: "On adapte le contenu au niveau et au contexte de chaque groupe",
              },
            ].map((item, i) => (
              <AnimatedSection key={i} delay={i * 100}>
                <div className="flex items-start gap-4 p-5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                  <div className="p-2 rounded-lg bg-lleco-green/10 shrink-0">
                    <item.icon className="w-5 h-5 text-lleco-green" />
                  </div>
                  <p className="text-lleco-text text-sm leading-relaxed">{item.text}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Profils concernés */}
      <section className="section-dark-alt py-20 md:py-28">
        <div className="container">
          <AnimatedSection>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-lleco-text mb-4">
              Nos formations s'adressent à tous les niveaux.
            </h2>
          </AnimatedSection>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: GraduationCap,
                title: "Dirigeants & CODIR",
                text: "Comprendre les enjeux, prendre les bonnes décisions",
              },
              {
                icon: Users,
                title: "Managers",
                text: "Identifier les cas d'usage dans leurs équipes",
              },
              {
                icon: Briefcase,
                title: "Équipes opérationnelles",
                text: "Utiliser l'IA au quotidien dans leurs tâches",
              },
              {
                icon: Code2,
                title: "Profils techniques",
                text: "Créer des agents, automatiser, intégrer l'IA dans les outils existants",
              },
            ].map((item, i) => (
              <AnimatedSection key={i} delay={i * 100}>
                <GlassCard accentColor="green" className="h-full text-center">
                  <div className="p-3 rounded-xl bg-lleco-green/10 w-fit mx-auto mb-4">
                    <item.icon className="w-6 h-6 text-lleco-green" />
                  </div>
                  <h3 className="font-display font-semibold text-lleco-text mb-2">{item.title}</h3>
                  <p className="text-sm text-lleco-text-muted">{item.text}</p>
                </GlassCard>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Formats */}
      <section className="section-dark py-20 md:py-28">
        <div className="container">
          <AnimatedSection>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-lleco-text mb-12">
              Des formats adaptés à vos besoins.
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: Zap, title: "Atelier découverte", text: "Demi-journée d'immersion pratique" },
              { icon: Clock, title: "Formation intensive", text: "1 à 3 jours sur un sujet ciblé" },
              { icon: Repeat, title: "Accompagnement continu", text: "Sessions régulières sur plusieurs semaines" },
              { icon: MapPin, title: "Sur site ou à distance", text: "On s'adapte à votre organisation" },
            ].map((item, i) => (
              <AnimatedSection key={i} delay={i * 100}>
                <div className="p-5 rounded-xl border border-lleco-green/10 bg-lleco-green/[0.03] h-full">
                  <item.icon className="w-5 h-5 text-lleco-green mb-3" />
                  <h3 className="font-display font-semibold text-lleco-text text-sm mb-1">{item.title}</h3>
                  <p className="text-xs text-lleco-text-muted">{item.text}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Sujets couverts */}
      <section className="section-dark-alt py-20 md:py-28">
        <div className="container">
          <AnimatedSection>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-lleco-text mb-10">
              Sujets couverts (avec ou sans code)
            </h2>
          </AnimatedSection>

          <AnimatedSection delay={100}>
            <div className="flex flex-wrap gap-3">
              {[
                "Comprendre les LLM et choisir les outils utiles au quotidien",
                "Prompt engineering avancé",
                "Créer et déployer des agents IA",
                "Automatiser des tâches métier avec l'IA (Make, n8n, Zapier, OpenClaw, Claude Cowork)",
                "Définir et activer ses cas d'usage IA métier",
                "Mesurer le ROI de l'IA dans son activité",
              ].map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-2 rounded-full text-sm bg-lleco-green/10 text-lleco-green border border-lleco-green/20"
                >
                  {tag}
                </span>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Acquis à la fin */}
      <section className="section-dark py-20 md:py-28">
        <div className="container">
          <AnimatedSection>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-lleco-text mb-12">
              Ce que chaque participant acquiert.
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              "Un cas d'usage IA activé et documenté",
              "Une méthode reproductible pour identifier d'autres cas",
              "Une maîtrise pratique des outils adaptés à son métier",
              "La capacité à continuer seul après la formation",
            ].map((text, i) => (
              <AnimatedSection key={i} delay={i * 80}>
                <div className="flex items-center gap-3 p-4 rounded-lg bg-white/[0.03] border border-white/[0.06]">
                  <CheckCircle2 className="w-5 h-5 text-lleco-green shrink-0" />
                  <p className="text-sm text-lleco-text">{text}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Prêt à former vos équipes ?"
        subtitle="Organisez une formation IA adaptée à vos cas d'usage concrets."
        buttonText="Organiser une formation"
      />
    </>
  );
}
