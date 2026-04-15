/*
  PAGE: Contact
  Design: Simple, sobre, rassurante. Formulaire sécurisé avec CSRF, honeypot, rate limiting.
*/

import SEOHead from "@/components/SEOHead";
import AnimatedSection from "@/components/AnimatedSection";
import SecureContactForm from "@/components/SecureContactForm";
import { Search, GraduationCap, Wrench, MessageSquare } from "lucide-react";

export default function Contact() {
  return (
    <>
      <SEOHead
        title="Contact — Lleco"
        description="Parlons de votre projet IA. Contactez Lleco pour un premier échange sans engagement."
      />

      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-lleco-turquoise/6 rounded-full blur-[120px]" />

        <div className="container relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Left: Info */}
            <div>
              <AnimatedSection>
                <h1 className="font-display text-4xl md:text-5xl font-bold text-lleco-text leading-tight mb-6">
                  Parlons de votre projet.
                </h1>
                <p className="text-lg text-lleco-text-muted leading-relaxed mb-10">
                  Que vous ayez un besoin précis ou une simple question, on est là pour en discuter.
                  Premier échange sans engagement.
                </p>
              </AnimatedSection>

              <AnimatedSection delay={150}>
                <p className="text-sm font-display font-medium text-lleco-text mb-4">
                  Vous pouvez nous contacter si :
                </p>
                <div className="space-y-3">
                  {[
                    { icon: Search, text: "Vous voulez identifier vos cas d'usages IA" },
                    { icon: GraduationCap, text: "Vous souhaitez former vos équipes sur des cas concrets" },
                    { icon: Wrench, text: "Vous avez un projet de solution IA à cadrer ou développer" },
                    { icon: MessageSquare, text: "Vous voulez simplement échanger sur vos enjeux liés à l'IA" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <item.icon className="w-4 h-4 text-lleco-turquoise shrink-0" />
                      <p className="text-sm text-lleco-text-muted">{item.text}</p>
                    </div>
                  ))}
                </div>
              </AnimatedSection>

              <AnimatedSection delay={300}>
                <div className="mt-10 p-4 rounded-lg bg-white/[0.03] border border-white/[0.06]">
                  <p className="text-sm text-lleco-text-muted">
                    Vous pouvez aussi nous écrire directement à{" "}
                    <a
                      href="mailto:contact@lleco.fr"
                      className="text-lleco-turquoise hover:underline"
                    >
                      contact@lleco.fr
                    </a>
                  </p>
                </div>
              </AnimatedSection>
            </div>

            {/* Right: Form */}
            <AnimatedSection delay={200}>
              <div className="glass-card p-6 md:p-8">
                <SecureContactForm />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </>
  );
}
