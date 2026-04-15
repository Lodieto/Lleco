/*
  PAGE: Mentions légales & Politique de confidentialité
  Template à personnaliser par le client
*/

import AnimatedSection from "@/components/AnimatedSection";

export default function MentionsLegales() {
  return (
    <section className="pt-32 pb-20 md:pt-40 md:pb-28">
      <div className="container max-w-3xl">
        <AnimatedSection>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-lleco-text mb-12">
            Mentions légales & Politique de confidentialité
          </h1>
        </AnimatedSection>

        <AnimatedSection delay={100}>
          <div className="prose prose-invert prose-sm max-w-none space-y-8">
            {/* Mentions légales */}
            <div>
              <h2 className="font-display text-xl font-bold text-lleco-text mb-4">
                1. Mentions légales
              </h2>
              <div className="space-y-3 text-lleco-text-muted leading-relaxed">
                <p>
                  <strong className="text-lleco-text">Éditeur du site :</strong><br />
                  Lleco<br />
                  [Forme juridique à compléter]<br />
                  [Adresse du siège social à compléter]<br />
                  [SIRET à compléter]<br />
                  Email : contact@lleco.fr
                </p>
                <p>
                  <strong className="text-lleco-text">Directeur de la publication :</strong><br />
                  [Nom du directeur de la publication à compléter]
                </p>
                <p>
                  <strong className="text-lleco-text">Hébergeur :</strong><br />
                  [Nom et adresse de l'hébergeur à compléter]
                </p>
              </div>
            </div>

            {/* Propriété intellectuelle */}
            <div>
              <h2 className="font-display text-xl font-bold text-lleco-text mb-4">
                2. Propriété intellectuelle
              </h2>
              <p className="text-lleco-text-muted leading-relaxed">
                L'ensemble du contenu de ce site (textes, images, graphismes, logo, icônes, etc.)
                est la propriété exclusive de Lleco, sauf mention contraire. Toute reproduction,
                représentation, modification, publication, adaptation de tout ou partie des éléments
                du site, quel que soit le moyen ou le procédé utilisé, est interdite sans
                l'autorisation écrite préalable de Lleco.
              </p>
            </div>

            {/* Politique de confidentialité */}
            <div>
              <h2 className="font-display text-xl font-bold text-lleco-text mb-4">
                3. Politique de confidentialité
              </h2>
              <div className="space-y-4 text-lleco-text-muted leading-relaxed">
                <p>
                  <strong className="text-lleco-text">Données collectées :</strong><br />
                  Le formulaire de contact de ce site collecte les données suivantes : nom, adresse
                  email, nom d'entreprise, type de besoin et message. Ces données sont collectées
                  dans le seul but de répondre à votre demande de contact.
                </p>
                <p>
                  <strong className="text-lleco-text">Finalité du traitement :</strong><br />
                  Les données collectées via le formulaire de contact sont utilisées exclusivement
                  pour répondre à vos demandes et vous recontacter dans le cadre d'une relation
                  commerciale potentielle.
                </p>
                <p>
                  <strong className="text-lleco-text">Durée de conservation :</strong><br />
                  Vos données sont conservées pendant une durée maximale de 3 ans à compter de
                  votre dernière interaction avec Lleco.
                </p>
                <p>
                  <strong className="text-lleco-text">Vos droits :</strong><br />
                  Conformément au Règlement Général sur la Protection des Données (RGPD), vous
                  disposez d'un droit d'accès, de rectification, de suppression, de limitation du
                  traitement, de portabilité et d'opposition concernant vos données personnelles.
                  Pour exercer ces droits, contactez-nous à : contact@lleco.fr.
                </p>
                <p>
                  <strong className="text-lleco-text">Cookies :</strong><br />
                  Ce site utilise des cookies strictement nécessaires à son fonctionnement et des
                  cookies d'analyse anonymisés pour mesurer l'audience. Aucun cookie publicitaire
                  n'est utilisé.
                </p>
              </div>
            </div>

            {/* Limitation de responsabilité */}
            <div>
              <h2 className="font-display text-xl font-bold text-lleco-text mb-4">
                4. Limitation de responsabilité
              </h2>
              <p className="text-lleco-text-muted leading-relaxed">
                Lleco s'efforce d'assurer l'exactitude et la mise à jour des informations diffusées
                sur ce site. Toutefois, Lleco ne peut garantir l'exactitude, la précision ou
                l'exhaustivité des informations mises à disposition. Lleco décline toute
                responsabilité pour toute imprécision, inexactitude ou omission portant sur des
                informations disponibles sur le site.
              </p>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
