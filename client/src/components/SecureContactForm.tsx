import { useState } from "react";
import { toast } from "sonner";
import { Loader2, Send, AlertCircle, CheckCircle2 } from "lucide-react";

const WEB3FORMS_KEY = "2c39a687-0f7a-4f9a-bb61-3d4bd7549f98";

export default function SecureContactForm() {
  const [formState, setFormState] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    need: "",
    message: "",
    honeypot: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Bot detection via honeypot
    if (formData.honeypot) return;

    if (!formData.name.trim()) {
      toast.error("Veuillez entrer votre nom");
      return;
    }
    if (!formData.email.trim()) {
      toast.error("Veuillez entrer votre email");
      return;
    }
    if (!formData.need) {
      toast.error("Veuillez sélectionner votre besoin");
      return;
    }
    if (formData.message.trim().length < 10) {
      toast.error("Le message doit contenir au moins 10 caractères");
      return;
    }

    setFormState("sending");

    const data = new FormData();
    data.append("access_key", WEB3FORMS_KEY);
    data.append("name", formData.name);
    data.append("email", formData.email);
    data.append("company", formData.company || "");
    data.append("need", formData.need || "");
    data.append("message", formData.message);
    data.append("from_name", "Lleco Contact Form");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
      });
      const result = await response.json();

      if (result.success) {
        setFormState("success");
        setFormData({ name: "", email: "", company: "", need: "", message: "", honeypot: "" });
        toast.success("Votre message a été envoyé avec succès !");
        setTimeout(() => setFormState("idle"), 3000);
      } else {
        throw new Error(result.message || "Erreur Web3Forms");
      }
    } catch {
      setFormState("error");
      toast.error("Une erreur est survenue. Veuillez réessayer.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Honeypot — invisible aux humains */}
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

      {/* Success */}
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

      {/* Error */}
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

      {/* Nom */}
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

      {/* Email */}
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

      {/* Entreprise */}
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

      {/* Besoin */}
      <div>
        <label htmlFor="need" className="block text-sm font-medium text-lleco-text mb-2">
          Quel est votre besoin ? *
        </label>
        <select
          id="need"
          name="need"
          value={formData.need}
          onChange={handleChange}
          disabled={formState === "sending" || formState === "success"}
          className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-lleco-text focus:outline-none focus:ring-2 focus:ring-lleco-turquoise focus:border-transparent transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          style={{ colorScheme: "dark" }}
        >
          <option value="" style={{ backgroundColor: "#0d1f1c", color: "#7dd3c0" }}>Sélectionnez un besoin</option>
          <option value="Conseil" style={{ backgroundColor: "#0d1f1c", color: "#7dd3c0" }}>Conseil & Audit IA</option>
          <option value="Formation" style={{ backgroundColor: "#0d1f1c", color: "#7dd3c0" }}>Formation IA</option>
          <option value="Développement" style={{ backgroundColor: "#0d1f1c", color: "#7dd3c0" }}>Développement de solutions IA</option>
          <option value="Autre" style={{ backgroundColor: "#0d1f1c", color: "#7dd3c0" }}>Autre</option>
        </select>
      </div>

      {/* Message */}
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

      {/* Bouton */}
      <button
        type="submit"
        disabled={formState === "sending" || formState === "success"}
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

      <p className="text-xs text-lleco-text-muted/50 text-center">
        Vos données sont utilisées uniquement pour vous recontacter.
      </p>
    </form>
  );
}
