/*
  PAGE: Conseil & Audit IA
  Accent: turquoise (#7dd3c0)
  Design: Glassmorphism organique, fond sombre
*/

import SEOHead from "@/components/SEOHead";
import PageHero from "@/components/PageHero";
import AnimatedSection from "@/components/AnimatedSection";
import GlassCard from "@/components/GlassCard";
import CTASection from "@/components/CTASection";
import {
  HelpCircle,
  Shuffle,
  FileText,
  BarChart3,
  Route,
  ShieldCheck,
  CheckCircle2,
  Building2,
  Users,
  Monitor,
} from "lucide-react";

const CONSEIL_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663510135730/7MfTkCDKcwidz4c3F2BiH7/conseil-audit-XTjRVtLmkRV2dGVwjt62fS.webp";

export default function ConseilAudit() {
  return (
    <>
      <SEOHead
        title="Conseil & Audit IA — Lleco"
        description="Identifiez vos opportunités IA concrètes. Audit de maturité, cas d'usage prioritaires et feuille de route actionnable à 30 jours."
      />

      <PageHero
        title="Conseil & Audit IA"
        subtitle="Identifiez vos opportunités IA concrètes. Repartez avec une feuille de route actionnée, pas un rapport de plus."
        accentColor="turquoise"
        backgroundImage={CONSEIL_IMG}
      />

      {/* Le problème */}
      <section className="section-dark-alt py-20 md:py-28">
        <div className="container">
          <AnimatedSection>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-lleco-text mb-12 max-w-2xl">
              Vous savez que l'IA peut aider.{" "}
              <span className="text-lleco-text-muted">Mais par où commencer ?</span>
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {[
              "Vous avez entendu parler d'IA partout, mais vous ne savez pas quels cas d'usage sont pertinents pour vous",
              "Vos équipes ont testé des outils, sans cadre ni stratégie",
              "Vous avez reçu des propositions de prestataires, mais rien de concret ni d'actionnable",
              "Vous avez besoin de prioriser et d'avancer vite, avec un plan clair",
            ].map((text, i) => (
              <AnimatedSection key={i} delay={i * 100}>
                <GlassCard className="flex items-start gap-4 h-full" accentColor="turquoise">
                  <HelpCircle className="w-5 h-5 text-lleco-turquoise shrink-0 mt-0.5" />
                  <p className="text-lleco-text-muted text-sm leading-relaxed">{text}</p>
                </GlassCard>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Ce que nous faisons */}
      <section className="section-dark py-20 md:py-28">
        <div className="container">
          <AnimatedSection>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-lleco-text mb-4">
              Un accompagnement stratégique orienté action.
            </h2>
            <p className="text-lg text-lleco-text-muted max-w-2xl mb-12">
              Nos prestations de conseil couvrent l'ensemble du parcours, du diagnostic à la feuille de route.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                icon: BarChart3,
                title: "Audit de maturité IA",
                text: "Évaluation de votre organisation, vos outils, vos processus face à l'IA.",
              },
              {
                icon: Shuffle,
                title: "Identification des cas d'usage",
                text: "Analyse métier pour repérer les tâches à fort potentiel d'automatisation ou d'augmentation.",
              },
              {
                icon: Route,
                title: "Scoring & priorisation",
                text: "Classement des opportunités par impact, faisabilité et rapidité de mise en œuvre.",
              },
              {
                icon: FileText,
                title: "Feuille de route à 30 jours",
                text: "Plan d'action concret avec jalons, responsables et livrables.",
              },
              {
                icon: ShieldCheck,
                title: "Recommandations de gouvernance",
                text: "Cadre de conformité, bonnes pratiques, gestion des risques IA.",
              },
            ].map((item, i) => (
              <AnimatedSection key={i} delay={i * 100}>
                <GlassCard accentColor="turquoise" className="h-full">
                  <div className="p-2.5 rounded-lg bg-lleco-turquoise/10 w-fit mb-4">
                    <item.icon className="w-5 h-5 text-lleco-turquoise" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-lleco-text mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-lleco-text-muted leading-relaxed">{item.text}</p>
                </GlassCard>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Livrables concrets */}
      <section className="section-dark-alt py-20 md:py-28">
        <div className="container">
          <AnimatedSection>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-lleco-text mb-12">
              Ce que vous obtenez à la fin de la mission.
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              "Cartographie complète de vos cas d'usage IA",
              "Matrice de priorisation (impact / effort)",
              "Feuille de route à 30 jours avec jalons",
              "Recommandations outils et technologies adaptées",
              "Plan de gouvernance et conformité IA",
            ].map((text, i) => (
              <AnimatedSection key={i} delay={i * 80}>
                <div className="flex items-center gap-3 p-4 rounded-lg bg-white/[0.03] border border-white/[0.06]">
                  <CheckCircle2 className="w-5 h-5 text-lleco-turquoise shrink-0" />
                  <p className="text-sm text-lleco-text">{text}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Pour qui */}
      <section className="section-dark py-20 md:py-28">
        <div className="container">
          <AnimatedSection>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-lleco-text mb-8">
              Pour qui ?
            </h2>
            <p className="text-lg text-lleco-text-muted max-w-3xl leading-relaxed mb-10">
              Cette prestation s'adresse aux entreprises qui veulent structurer leur approche IA.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {[
              { icon: Building2, text: "PME et ETI en phase d'exploration" },
              { icon: Users, text: "Directions métier de grands groupes" },
              { icon: Monitor, text: "DSI et directions de la transformation" },
            ].map((item, i) => (
              <AnimatedSection key={i} delay={i * 100}>
                <GlassCard className="text-center" accentColor="turquoise">
                  <item.icon className="w-8 h-8 text-lleco-turquoise mx-auto mb-3" />
                  <p className="text-sm text-lleco-text">{item.text}</p>
                </GlassCard>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Prêt à structurer votre approche IA ?"
        subtitle="Demandez un diagnostic pour identifier vos opportunités concrètes."
        buttonText="Demander un diagnostic"
      />
    </>
  );
}
