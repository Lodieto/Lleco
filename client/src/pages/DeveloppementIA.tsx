/*
  PAGE: Développement de solutions IA
  Accent: orange (#f4a261)
  Design: Glassmorphism organique, fond sombre
*/

import SEOHead from "@/components/SEOHead";
import PageHero from "@/components/PageHero";
import AnimatedSection from "@/components/AnimatedSection";
import GlassCard from "@/components/GlassCard";
import CTASection from "@/components/CTASection";
import {
  Bot,
  Workflow,
  AppWindow,
  Rocket,
  Compass,
  Repeat,
  PackageCheck,
  Clock,
  ShieldCheck,
  BarChart3,
  Users,
  Eye,
  FileText,
  Headphones,
  Target,
} from "lucide-react";

const DEV_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663510135730/7MfTkCDKcwidz4c3F2BiH7/developpement-ia-e62LrCaAsGrc5SFsfKFVyU.webp";

export default function DeveloppementIA() {
  return (
    <>
      <SEOHead
        title="Développement de solutions IA — Lleco"
        description="Agents IA, automatisations métier, applications sur-mesure. Du cadrage métier à la solution déployée, un seul interlocuteur."
      />

      <PageHero
        title="Développement de solutions IA"
        subtitle="Des solutions utiles et simples. On comprend votre métier d'abord, on code ensuite."
        accentColor="orange"
        backgroundImage={DEV_IMG}
      />

      {/* Le problème */}
      <section className="section-dark-alt py-20 md:py-28">
        <div className="container">
          <AnimatedSection>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-lleco-text mb-12 max-w-2xl">
              La tech seule ne résout rien.
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              "Beaucoup de projets IA échouent parce qu'ils partent de la technologie, pas du besoin",
              "Un POC qui marche en démo mais pas en production, c'est du temps perdu",
              "Ce qu'il faut : comprendre le métier, cadrer le besoin, livrer vite, itérer",
            ].map((text, i) => (
              <AnimatedSection key={i} delay={i * 100}>
                <GlassCard className="h-full" accentColor="orange">
                  <p className="text-lleco-text-muted text-sm leading-relaxed">{text}</p>
                </GlassCard>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Types de solutions */}
      <section className="section-dark py-20 md:py-28">
        <div className="container">
          <AnimatedSection>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-lleco-text mb-4">
              Ce que nous construisons.
            </h2>
            <p className="text-lg text-lleco-text-muted max-w-2xl mb-12">
              Des solutions concrètes, adaptées à votre contexte et vos contraintes.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              {
                icon: Bot,
                title: "Agents IA autonomes",
                text: "Des agents qui exécutent des tâches complexes : veille, analyse, génération, qualification…",
              },
              {
                icon: Workflow,
                title: "Automatisations métier",
                text: "Workflows intelligents qui éliminent les tâches répétitives.",
              },
              {
                icon: AppWindow,
                title: "Applications métier intégrant l'IA",
                text: "Outils sur-mesure pour vos équipes, intégrés à votre environnement.",
              },
              {
                icon: Rocket,
                title: "MVP IA",
                text: "Prototypes fonctionnels pour valider une idée avant d'investir.",
              },
            ].map((item, i) => (
              <AnimatedSection key={i} delay={i * 100}>
                <GlassCard accentColor="orange" className="h-full">
                  <div className="p-3 rounded-xl bg-lleco-orange/10 w-fit mb-4">
                    <item.icon className="w-6 h-6 text-lleco-orange" />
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

      {/* Notre méthode */}
      <section className="section-dark-alt py-20 md:py-28">
        <div className="container">
          <AnimatedSection>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-lleco-text mb-14">
              De l'idée à la solution exploitable.
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                step: "01",
                icon: Compass,
                title: "Cadrage métier",
                text: "On comprend votre contexte, vos contraintes, vos utilisateurs.",
              },
              {
                step: "02",
                icon: Rocket,
                title: "Prototype rapide",
                text: "On construit un premier jet fonctionnel en quelques jours.",
              },
              {
                step: "03",
                icon: Repeat,
                title: "Itération",
                text: "On teste avec vos équipes, on ajuste, on améliore.",
              },
              {
                step: "04",
                icon: PackageCheck,
                title: "Livraison & transfert",
                text: "Solution déployée, documentée, et vous savez la maintenir.",
              },
            ].map((item, i) => (
              <AnimatedSection key={i} delay={i * 150}>
                <div className="relative">
                  <span className="font-display text-5xl font-bold text-lleco-orange/10 absolute -top-2 -left-1">
                    {item.step}
                  </span>
                  <div className="relative pt-10">
                    <div className="p-2 rounded-lg bg-lleco-orange/10 w-fit mb-3">
                      <item.icon className="w-5 h-5 text-lleco-orange" />
                    </div>
                    <h3 className="font-display font-semibold text-lleco-text mb-2">{item.title}</h3>
                    <p className="text-sm text-lleco-text-muted leading-relaxed">{item.text}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Bénéfices opérationnels */}
      <section className="section-dark py-20 md:py-28">
        <div className="container">
          <AnimatedSection>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-lleco-text mb-12">
              Bénéfices opérationnels
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { icon: Clock, text: "Gain de temps sur les tâches répétitives" },
              { icon: ShieldCheck, text: "Réduction des erreurs humaines" },
              { icon: BarChart3, text: "Décisions augmentées par la donnée" },
              { icon: Users, text: "Équipes recentrées sur les tâches à forte valeur" },
            ].map((item, i) => (
              <AnimatedSection key={i} delay={i * 80}>
                <div className="flex items-center gap-3 p-4 rounded-lg bg-white/[0.03] border border-white/[0.06]">
                  <item.icon className="w-5 h-5 text-lleco-orange shrink-0" />
                  <p className="text-sm text-lleco-text">{item.text}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Exemples de cas d'usage */}
      <section className="section-dark-alt py-20 md:py-28">
        <div className="container">
          <AnimatedSection>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-lleco-text mb-12">
              Exemples de cas d'usage
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { icon: Eye, title: "Agent de veille concurrentielle automatisé" },
              { icon: FileText, title: "Automatisation du traitement de documents entrants" },
              { icon: Headphones, title: "Assistant IA interne pour les équipes support" },
              { icon: Target, title: "Outil de qualification automatique de leads" },
              { icon: BarChart3, title: "Génération de rapports automatisés à partir de données brutes" },
              { icon: FileText, title: "Application de scan manuscrit de rendez-vous commerciaux et enrichissement IA" },
            ].map((item, i) => (
              <AnimatedSection key={i} delay={i * 80}>
                <GlassCard accentColor="orange" className="flex items-center gap-4">
                  <div className="p-2 rounded-lg bg-lleco-orange/10 shrink-0">
                    <item.icon className="w-5 h-5 text-lleco-orange" />
                  </div>
                  <p className="text-sm text-lleco-text font-medium">{item.title}</p>
                </GlassCard>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Un projet de solution IA en tête ?"
        subtitle="Discutons de votre besoin. On vous aide à cadrer et livrer rapidement."
        buttonText="Discutons de votre projet"
      />
    </>
  );
}
