import { useState, useEffect } from "react";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { Loader2, Send, AlertCircle, CheckCircle2 } from "lucide-react";

export default function SecureContactForm() {
  const [formState, setFormState] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [csrfToken, setCSRFToken] = useState<string>("");
  const [sessionId, setSessionId] = useState<string>("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    need: "",
    message: "",
    honeypot: "", // Hidden field for bot detection
  });

  // Get CSRF token on component mount
  const { data: csrfData } = trpc.contact.getCSRFToken.useQuery(undefined, {
    staleTime: Infinity,
  });

  useEffect(() => {
    if (csrfData) {
      setCSRFToken(csrfData.csrfToken);
      setSessionId(csrfData.sessionId);
    }
  }, [csrfData]);

  // Submit mutation
  const submitMutation = trpc.contact.submitForm.useMutation({
    onSuccess: () => {
      setFormState("success");
      setFormData({
        name: "",
        email: "",
        company: "",
        need: "",
        message: "",
        honeypot: "",
      });
      toast.success("Votre message a été envoyé avec succès !");

      // Reset form after 3 seconds
      setTimeout(() => {
        setFormState("idle");
      }, 3000);
    },
    onError: (error) => {
      setFormState("error");
      toast.error(error.message || "Une erreur est survenue. Veuillez réessayer.");
    },
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!csrfToken || !sessionId) {
      toast.error("Erreur de sécurité. Veuillez rafraîchir la page.");
      return;
    }

    // Basic client-side validation
    if (!formData.name.trim()) {
      toast.error("Veuillez entrer votre nom");
      return;
    }

    if (!formData.email.trim()) {
      toast.error("Veuillez entrer votre email");
      return;
    }

    if (!formData.message.trim()) {
      toast.error("Veuillez entrer votre message");
      return;
    }

    setFormState("sending");

    submitMutation.mutate({
      name: formData.name,
      email: formData.email,
      company: formData.company,
      need: formData.need,
      message: formData.message,
      csrfToken,
      sessionId,
      honeypot: formData.honeypot,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Honeypot field - hidden from users */}
      <input
        type="text"
        name="honeypot"
        value={formData.honeypot}
        onChange={handleChange}
        style={{ display: "none" }}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      {/* Success state */}
      {formState === "success" && (
        <div className="p-4 rounded-lg bg-green-50 border border-green-200 flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-green-900">Message envoyé !</p>
            <p className="text-sm text-green-700 mt-1">
              Nous vous recontacterons dans les plus brefs délais.
            </p>
          </div>
        </div>
      )}

      {/* Error state */}
      {formState === "error" && (
        <div className="p-4 rounded-lg bg-red-50 border border-red-200 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-red-900">Erreur lors de l'envoi</p>
            <p className="text-sm text-red-700 mt-1">
              Veuillez vérifier vos données et réessayer.
            </p>
          </div>
        </div>
      )}

      {/* Name field */}
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-lleco-text mb-2">
          Nom *
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          disabled={formState === "sending" || formState === "success"}
          className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-lleco-text placeholder-lleco-text-muted/50 focus:outline-none focus:ring-2 focus:ring-lleco-turquoise focus:border-transparent transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          placeholder="Votre nom"
          required
        />
      </div>

      {/* Email field */}
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-lleco-text mb-2">
          Email *
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          disabled={formState === "sending" || formState === "success"}
          className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-lleco-text placeholder-lleco-text-muted/50 focus:outline-none focus:ring-2 focus:ring-lleco-turquoise focus:border-transparent transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          placeholder="votre@email.com"
          required
        />
      </div>

      {/* Company field */}
      <div>
        <label htmlFor="company" className="block text-sm font-medium text-lleco-text mb-2">
          Entreprise
        </label>
        <input
          type="text"
          id="company"
          name="company"
          value={formData.company}
          onChange={handleChange}
          disabled={formState === "sending" || formState === "success"}
          className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-lleco-text placeholder-lleco-text-muted/50 focus:outline-none focus:ring-2 focus:ring-lleco-turquoise focus:border-transparent transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          placeholder="Nom de votre entreprise"
        />
      </div>

      {/* Need field */}
      <div>
        <label htmlFor="need" className="block text-sm font-medium text-lleco-text mb-2">
          Quel est votre besoin ?
        </label>
        <select
          id="need"
          name="need"
          value={formData.need}
          onChange={handleChange}
          disabled={formState === "sending" || formState === "success"}
          className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-lleco-text focus:outline-none focus:ring-2 focus:ring-lleco-turquoise focus:border-transparent transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <option value="">Sélectionnez un besoin</option>
          <option value="Conseil">Conseil & Audit IA</option>
          <option value="Formation">Formation IA</option>
          <option value="Développement">Développement de solutions IA</option>
          <option value="Autre">Autre</option>
        </select>
      </div>

      {/* Message field */}
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-lleco-text mb-2">
          Message *
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          disabled={formState === "sending" || formState === "success"}
          className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-lleco-text placeholder-lleco-text-muted/50 focus:outline-none focus:ring-2 focus:ring-lleco-turquoise focus:border-transparent transition-all disabled:opacity-50 disabled:cursor-not-allowed resize-none"
          placeholder="Décrivez votre projet ou votre question..."
          rows={5}
          required
        />
      </div>

      {/* Submit button */}
      <button
        type="submit"
        disabled={formState === "sending" || formState === "success" || !csrfToken}
        className="w-full px-6 py-3 rounded-lg bg-lleco-turquoise text-lleco-dark font-semibold hover:bg-lleco-turquoise/90 transition-all duration-300 hover:shadow-[0_0_30px_rgba(125,211,192,0.3)] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {formState === "sending" ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Envoi en cours...
          </>
        ) : (
          <>
            <Send className="w-4 h-4" />
            Envoyer le message
          </>
        )}
      </button>

      {/* Security notice */}
      <p className="text-xs text-lleco-text-muted/50 text-center">
        Ce formulaire est protégé par des mesures de sécurité (CSRF, rate limiting, validation serveur).
      </p>
    </form>
  );
}
