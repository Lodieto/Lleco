/*
  PAGE: Accueil — Lleco
  Design: "Fluid Depth" — Glassmorphism organique
  Fond sombre #0a0f1c, accents turquoise/vert/orange, cartes glass, animations scroll
  Typo: Satoshi (display) + Plus Jakarta Sans (body)
*/

import { useAuth } from "@/_core/hooks/useAuth";
import { Link } from "wouter";
import SEOHead from "@/components/SEOHead";
import AnimatedSection from "@/components/AnimatedSection";
import GlassCard from "@/components/GlassCard";
import CTASection from "@/components/CTASection";
import {
  Search,
  Target,
  Zap,
  ArrowRight,
  Map,
  Route,
  Users,
  Wrench,
  TrendingUp,
  Shield,
  Clock,
  Lightbulb,
  Factory,
  ShoppingBag,
  HeartPulse,
  Landmark,
  Cpu,
  Briefcase,
} from "lucide-react";

const HERO_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663510135730/7MfTkCDKcwidz4c3F2BiH7/hero-bg-DUZq3ZGBcdSHwshaVKQYj2.webp";

export default function Home() {
  // The userAuth hooks provides authentication state
  // To implement login/logout functionality, simply call logout() or redirect to getLoginUrl()
  let { user, loading, error, isAuthenticated, logout } = useAuth();

  return (
    <>
      <SEOHead
        title="Lleco — Conseil, Formation & Développement IA"
        description="Lleco aide vos équipes à devenir autonomes avec l'IA. Conseil, formation et développement de solutions IA concrètes pour PME et ETI."
      />

      {/* ===== SECTION 1: HERO ===== */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0">
          <img
            src={HERO_BG}
            alt=""
            className="w-full h-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-lleco-dark/25 via-lleco-dark/55 to-lleco-dark/90" />
        </div>

        {/* Animated glow orbs */}
        <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-lleco-turquoise/8 rounded-full blur-[150px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] bg-lleco-orange/6 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: "2s" }} />

        <div className="container relative pt-32 pb-20 md:pt-40 md:pb-28">
          <div className="max-w-3xl">
            <AnimatedSection delay={0}>
              <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-lleco-text leading-[1.1] tracking-tight">
                Rendez vos équipes{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-lleco-turquoise via-lleco-green to-lleco-orange">
                  autonomes
                </span>{" "}
                avec l'IA.
              </h1>
            </AnimatedSection>

            <AnimatedSection delay={200}>
              <p className="mt-6 text-lg md:text-xl text-lleco-text-muted leading-relaxed max-w-2xl">
                On identifie vos cas d'usage concrets, on active les bons outils en pratiquant ensemble, et on vous rend capable de continuer sans nous.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={400}>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center px-7 py-3.5 rounded-lg text-base font-semibold bg-lleco-turquoise text-lleco-dark hover:bg-lleco-turquoise/90 transition-all duration-300 hover:shadow-[0_0_30px_rgba(125,211,192,0.3)] hover:-translate-y-0.5"
                >
                  Parlons de votre projet
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
                <a
                  href="#services"
                  className="inline-flex items-center justify-center px-7 py-3.5 rounded-lg text-base font-semibold border border-white/10 text-lleco-text hover:bg-white/5 hover:border-white/20 transition-all duration-300"
                >
                  Découvrir nos services
                </a>
              </div>
            </AnimatedSection>

            {/* Slogan with IA highlighted */}
            <AnimatedSection delay={600}>
              <p className="mt-12 text-sm text-lleco-text-muted/60 font-display tracking-wider">
                <span className="text-lleco-turquoise font-bold">A</span>utonom<span className="text-lleco-turquoise font-bold">I</span>e
                {" · "}
                opér<span className="text-lleco-green font-bold">A</span>t<span className="text-lleco-green font-bold">I</span>onnel
                {" · "}
                <span className="text-lleco-orange font-bold">A</span>ct<span className="text-lleco-orange font-bold">I</span>on
              </p>
            </AnimatedSection>
          </div>
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-lleco-dark to-transparent" />
      </section>

      {/* ===== SECTION 2: CONSTAT / PROBLÈME ===== */}
      <section className="section-dark-alt py-20 md:py-28">
        <div className="container">
          <AnimatedSection>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-lleco-text text-center max-w-3xl mx-auto leading-tight">
              L'IA ne manque pas de promesses.{" "}
              <span className="text-lleco-text-muted">Ce qui manque, c'est du concret.</span>
            </h2>
          </AnimatedSection>

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {[
              {
                icon: Lightbulb,
                text: "Des formations IA qui restent théoriques et déconnectées de votre métier",
              },
              {
                icon: Target,
                text: "Des audits qui produisent des rapports, pas des actions",
              },
              {
                icon: Clock,
                text: "Des POC qui n'aboutissent jamais en production",
              },
              {
                icon: Shield,
                text: "Une dépendance au prestataire qui ne transfère jamais la compétence",
              },
            ].map((item, i) => (
              <AnimatedSection key={i} delay={i * 100}>
                <GlassCard className="flex items-start gap-4 h-full">
                  <div className="shrink-0 p-2.5 rounded-lg bg-white/5">
                    <item.icon className="w-5 h-5 text-lleco-text-muted" />
                  </div>
                  <p className="text-lleco-text-muted leading-relaxed">{item.text}</p>
                </GlassCard>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection delay={500}>
            <p className="mt-12 text-center text-lg font-display font-medium text-lleco-turquoise">
              Chez Lleco, on fait différemment.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* ===== SECTION 3: LES 3 VERTICALES ===== */}
      <section id="services" className="section-dark py-20 md:py-28">
        <div className="container">
          <AnimatedSection>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-lleco-text text-center mb-4">
              Conseil, Formation, Développement
            </h2>
            <p className="text-lg text-lleco-text-muted text-center max-w-xl mx-auto">
              Une approche complète pour intégrer l'IA dans votre quotidien.
            </p>
          </AnimatedSection>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Search,
                title: "Conseil & Audit IA",
                accroche: "Identifiez vos opportunités IA et passez à l'action.",
                tags: ["Audit de maturité", "Cas d'usage prioritaires", "Feuille de route"],
                href: "/conseil-audit-ia",
                accent: "turquoise" as const,
                accentClass: "text-lleco-turquoise",
                borderClass: "group-hover:border-lleco-turquoise/30",
                bgClass: "bg-lleco-turquoise/10",
              },
              {
                icon: Users,
                title: "Formation IA",
                accroche: "Vos équipes apprennent sur leurs vrais cas d'usage.",
                tags: ["Ateliers pratiques", "Prompt engineering", "Agents IA"],
                href: "/formation-ia",
                accent: "green" as const,
                accentClass: "text-lleco-green",
                borderClass: "group-hover:border-lleco-green/30",
                bgClass: "bg-lleco-green/10",
              },
              {
                icon: Wrench,
                title: "Développement de solutions IA",
                accroche: "Du cadrage métier à la solution déployée.",
                tags: ["Agents IA", "Automatisations", "Applications métier"],
                href: "/developpement-solutions-ia",
                accent: "orange" as const,
                accentClass: "text-lleco-orange",
                borderClass: "group-hover:border-lleco-orange/30",
                bgClass: "bg-lleco-orange/10",
              },
            ].map((service, i) => (
              <AnimatedSection key={i} delay={i * 150}>
                <Link href={service.href} className="group block h-full">
                  <GlassCard accentColor={service.accent} className="h-full flex flex-col">
                    <div className={`p-3 rounded-xl ${service.bgClass} w-fit mb-5`}>
                      <service.icon className={`w-6 h-6 ${service.accentClass}`} />
                    </div>
                    <h3 className={`font-display text-xl font-bold mb-3 ${service.accentClass}`}>
                      {service.title}
                    </h3>
                    <p className="text-lleco-text-muted text-sm leading-relaxed mb-5 flex-1">
                      {service.accroche}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-5">
                      {service.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 text-xs rounded-md bg-white/5 text-lleco-text-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className={`inline-flex items-center text-sm font-medium ${service.accentClass} group-hover:gap-2 transition-all`}>
                      En savoir plus
                      <ArrowRight className="ml-1 w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </GlassCard>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SECTION 4: CE QUE VOUS OBTENEZ ===== */}
      <section className="section-dark-alt py-20 md:py-28">
        <div className="container">
          <AnimatedSection>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-lleco-text text-center mb-4">
              Des livrables, pas des promesses.
            </h2>
            <p className="text-lg text-lleco-text-muted text-center max-w-xl mx-auto">
              Ce que vous obtenez concrètement.
            </p>
          </AnimatedSection>

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { icon: Map, text: "Une cartographie de vos cas d'usage IA prioritaires" },
              { icon: Route, text: "Une feuille de route actionnable à 30 jours" },
              { icon: Users, text: "Des équipes formées qui utilisent l'IA au quotidien" },
              { icon: Wrench, text: "Des outils et agents IA déployés et fonctionnels" },
              { icon: TrendingUp, text: "Des gains mesurables dès les premières semaines" },
              { icon: Zap, text: "Une autonomie réelle : vous continuez sans nous" },
            ].map((item, i) => (
              <AnimatedSection key={i} delay={i * 80}>
                <GlassCard className="flex items-start gap-4 h-full">
                  <div className="shrink-0 p-2 rounded-lg bg-lleco-turquoise/10">
                    <item.icon className="w-5 h-5 text-lleco-turquoise" />
                  </div>
                  <p className="text-lleco-text text-sm leading-relaxed">{item.text}</p>
                </GlassCard>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SECTION 5: POURQUOI CHOISIR LLECO ===== */}
      <section className="section-dark py-20 md:py-28">
        <div className="container">
          <AnimatedSection>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-lleco-text text-center mb-14">
              Ce qui nous différencie.
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Autonomie, pas dépendance",
                text: "On ne crée pas de lien de dépendance. Notre objectif : que vous n'ayez plus besoin de nous. On transfère la compétence, les outils et la méthode.",
                accent: "text-lleco-turquoise",
                border: "border-l-lleco-turquoise",
              },
              {
                title: "Vos tâches d'abord, les outils ensuite",
                text: "On ne commence pas par vous parler de GPT ou de LLM. On commence par comprendre vos tâches, vos irritants, vos priorités. Les outils viennent après.",
                accent: "text-lleco-green",
                border: "border-l-lleco-green",
              },
              {
                title: "Moins de slides, plus d'actions",
                text: "Pas de POC de 6 mois. Pas de comité de pilotage sans fin. On cadre, on active, on mesure. Vous voyez des résultats en semaines, pas en trimestres.",
                accent: "text-lleco-orange",
                border: "border-l-lleco-orange",
              },
            ].map((item, i) => (
              <AnimatedSection key={i} delay={i * 150}>
                <div className={`glass-card p-6 md:p-8 border-l-4 ${item.border} h-full`}>
                  <h3 className={`font-display text-xl font-bold mb-4 ${item.accent}`}>
                    {item.title}
                  </h3>
                  <p className="text-lleco-text-muted leading-relaxed text-sm">
                    {item.text}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SECTION 6: NOTRE MÉTHODE ===== */}
      <section className="section-dark-alt py-24 md:py-36">
        <div className="container">
          <AnimatedSection>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-lleco-text text-center mb-4">
              Du diagnostic à l'autonomie, en 4 étapes.
            </h2>
          </AnimatedSection>

          <div className="mt-14 relative">
            {/* Connecting line (desktop) */}
            <div className="hidden md:block absolute top-12 left-0 right-0 h-px bg-gradient-to-r from-lleco-turquoise/30 via-lleco-green/30 to-lleco-orange/30" />

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-6">
              {[
                {
                  step: "01",
                  title: "Diagnostic",
                  text: "On analyse vos processus, vos outils, vos irritants. On identifie où l'IA a un impact réel.",
                  color: "text-lleco-turquoise",
                  dotColor: "bg-lleco-turquoise",
                },
                {
                  step: "02",
                  title: "Cadrage",
                  text: "On priorise les cas d'usage, on définit les livrables, on construit le plan d'action.",
                  color: "text-lleco-green",
                  dotColor: "bg-lleco-green",
                },
                {
                  step: "03",
                  title: "Activation",
                  text: "On déploie : formation des équipes par la pratique, mise en place des outils et solutions IA.",
                  color: "text-lleco-green",
                  dotColor: "bg-lleco-green",
                },
                {
                  step: "04",
                  title: "Autonomie",
                  text: "On ne fait pas à votre place, on vous rend capable de faire. Vous êtes équipés pour continuer, évoluer et créer vos outils.",
                  color: "text-lleco-orange",
                  dotColor: "bg-lleco-orange",
                },
              ].map((item, i) => (
                <AnimatedSection key={i} delay={i * 150}>
                  <div className="relative text-center">
                    {/* Dot on the line */}
                    <div className="flex items-center justify-center mb-6">
                      <div className={`w-5 h-5 rounded-full ${item.dotColor} shadow-lg`}>
                        <div className={`w-full h-full rounded-full ${item.dotColor} animate-ping opacity-20`} />
                      </div>
                    </div>
                    {/* Mobile step number */}
                    <div className="md:hidden flex items-center gap-3 mb-3">
                      <span className={`font-display text-3xl font-bold ${item.color} opacity-40`}>
                        {item.step}
                      </span>
                      <div className="h-px flex-1 bg-white/10" />
                    </div>
                    <h3 className={`font-display text-lg font-bold ${item.color} mb-2`}>
                      {item.title}
                    </h3>
                    <p className="text-sm text-lleco-text-muted leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== SECTION 7: CRÉDIBILITÉ ===== */}
      <section className="section-dark py-24 md:py-36">
        <div className="container">
          <AnimatedSection>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-lleco-text text-center mb-14">
              Notre terrain de jeu.
            </h2>
          </AnimatedSection>

          {/* Sectors */}
          <AnimatedSection delay={100}>
            <div className="flex flex-wrap justify-center gap-3 mb-14">
              {[
                { icon: Factory, name: "Industrie" },
                { icon: Briefcase, name: "Services" },
                { icon: ShoppingBag, name: "Retail" },
                { icon: HeartPulse, name: "Santé" },
                { icon: Landmark, name: "Finance" },
                { icon: Cpu, name: "Tech" },
              ].map((sector) => (
                <div
                  key={sector.name}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-full glass-card !p-0 px-4 py-2.5 bg-white/[0.03] border border-white/[0.06]"
                >
                  <sector.icon className="w-4 h-4 text-lleco-text-muted" />
                  <span className="text-sm text-lleco-text-muted">{sector.name}</span>
                </div>
              ))}
            </div>
          </AnimatedSection>

          {/* Key figures */}
          <AnimatedSection delay={200}>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl mx-auto">
              {[
                { value: "X", label: "entreprises accompagnées" },
                { value: "X", label: "collaborateurs formés" },
                { value: "X", label: "solutions déployées" },
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <p className="font-display text-4xl font-bold text-lleco-turquoise">{stat.value}</p>
                  <p className="text-sm text-lleco-text-muted mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </AnimatedSection>

          {/* Testimonials placeholder */}
          <AnimatedSection delay={300}>
            <div className="mt-16">
              <p className="text-center text-sm text-lleco-text-muted/50 font-display mb-6">
                Ils nous font confiance
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {[1, 2, 3].map((i) => (
                  <GlassCard key={i} className="h-32 flex items-center justify-center">
                    <p className="text-sm text-lleco-text-muted/30 italic">Témoignage à venir</p>
                  </GlassCard>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ===== SECTION 8: CTA FINAL ===== */}
      <CTASection />
    </>
  );
}
