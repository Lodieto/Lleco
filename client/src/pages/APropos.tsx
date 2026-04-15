/*
  PAGE: À propos
  Design: Glassmorphism organique, fond sombre
  Sections: Qui est derrière Lleco, Valeurs, Vision
*/

import SEOHead from "@/components/SEOHead";
import AnimatedSection from "@/components/AnimatedSection";
import GlassCard from "@/components/GlassCard";
import CTASection from "@/components/CTASection";
import { Zap, Eye, MessageSquare } from "lucide-react";

const ABOUT_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663510135730/7MfTkCDKcwidz4c3F2BiH7/about-vision-bxPgcXFCMhXwCN9qNcFSR8.webp";

export default function APropos() {
  return (
    <>
      <SEOHead
        title="À propos — Lleco"
        description="Découvrez Lleco : une méthode, un objectif — rendre vos équipes autonomes avec l'IA."
      />

      {/* Hero */}
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-24 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={ABOUT_IMG}
            alt=""
            className="w-full h-full object-cover opacity-15"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-lleco-dark/50 via-lleco-dark/80 to-lleco-dark" />
        </div>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-lleco-turquoise/10 rounded-full blur-[150px]" />

        <div className="container relative">
          <AnimatedSection>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-lleco-text max-w-4xl leading-tight">
              Rendre vos équipes{" "}
              <span className="text-lleco-turquoise">autonomes</span> avec l'IA.
            </h1>
          </AnimatedSection>
        </div>
      </section>

      {/* Qui est derrière Lleco */}
      <section className="section-dark-alt py-20 md:py-28">
        <div className="container">
          <div className="max-w-3xl">
            <AnimatedSection>
              <p className="text-lg text-lleco-text leading-relaxed mb-6">
                Lleco est née d'un constat simple : la plupart des entreprises veulent avancer avec l'IA,
                mais se retrouvent face à des formations trop théoriques, des audits sans suite, et des
                prestataires qui créent de la dépendance. J'ai créé Lleco pour proposer l'inverse : un
                accompagnement concret, rapide, et qui vous rend autonome par la pratique.
              </p>
            </AnimatedSection>
            <AnimatedSection delay={150}>
              <p className="text-lg text-lleco-text-muted leading-relaxed">
                Ingénieur de formation, je dispose d'une double compétence technique et business, acquise à travers 7 années de pilotage d'une structure de conseil en ingénierie, au cours desquelles j'ai accompagné de nombreux clients dans la réalisation de leurs projets, études et développement d'outils. Je comprends la technologie et je comprends vos enjeux métier. C'est cette combinaison qui permet de transformer l'IA en levier opérationnel réel.
              </p>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Valeurs */}
      <section className="section-dark py-20 md:py-28">
        <div className="container">
          <AnimatedSection>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-lleco-text mb-14">
              Nos valeurs.
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Zap,
                title: "Autonomie",
                text: "Mon objectif, c'est que vous n'ayez plus besoin de nous.",
                accent: "text-lleco-turquoise",
                bg: "bg-lleco-turquoise/10",
                border: "border-l-lleco-turquoise",
              },
              {
                icon: Eye,
                title: "Pragmatisme",
                text: "Je préfère un cas d'usage qui marche à une stratégie qui brille.",
                accent: "text-lleco-green",
                bg: "bg-lleco-green/10",
                border: "border-l-lleco-green",
              },
              {
                icon: MessageSquare,
                title: "Transparence",
                text: "Pas de jargon, pas de promesses floues. On dit ce qu'on fait, on fait ce qu'on dit.",
                accent: "text-lleco-orange",
                bg: "bg-lleco-orange/10",
                border: "border-l-lleco-orange",
              },
            ].map((item, i) => (
              <AnimatedSection key={i} delay={i * 150}>
                <div className={`glass-card p-6 md:p-8 border-l-4 ${item.border} h-full`}>
                  <div className={`p-2.5 rounded-lg ${item.bg} w-fit mb-4`}>
                    <item.icon className={`w-5 h-5 ${item.accent}`} />
                  </div>
                  <h3 className={`font-display text-xl font-bold mb-3 ${item.accent}`}>
                    {item.title}
                  </h3>
                  <p className="text-lleco-text-muted leading-relaxed text-sm italic">
                    "{item.text}"
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Parlons de votre projet"
        subtitle="Discutons de vos enjeux IA. Premier échange sans engagement."
        buttonText="Prendre contact"
      />
    </>
  );
}
