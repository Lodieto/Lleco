import { z } from "zod";
import { publicProcedure, router } from "../_core/trpc";
import { TRPCError } from "@trpc/server";
import {
  generateCSRFToken,
  validateFormSubmission,
  sanitizeInput,
  generateSessionId,
} from "../security";
import { notifyOwner } from "../_core/notification";
import { ENV } from "../_core/env";

export const contactRouter = router({
  /**
   * Generate CSRF token for form
   * Called when form loads to get a fresh CSRF token
   */
  getCSRFToken: publicProcedure.query(({ ctx }) => {
    const sessionId = generateSessionId();
    const csrfToken = generateCSRFToken(sessionId);

    return {
      csrfToken,
      sessionId,
    };
  }),

  /**
   * Submit contact form
   * Validates all inputs, checks CSRF, rate limits, and sends notification
   */
  submitForm: publicProcedure
    .input(
      z.object({
        name: z.string().min(1, "Name is required").max(100),
        email: z.string().email("Invalid email"),
        company: z.string().max(100).optional(),
        need: z.string().max(50).optional(),
        message: z.string().min(10, "Message must be at least 10 characters").max(5000),
        csrfToken: z.string(),
        sessionId: z.string(),
        honeypot: z.string().optional(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      // Get client IP
      const clientIp =
        (ctx.req.headers["x-forwarded-for"] as string)?.split(",")[0] ||
        (ctx.req.headers["x-real-ip"] as string) ||
        ctx.req.socket?.remoteAddress ||
        "unknown";

      // Validate form submission (CSRF, rate limit, honeypot)
      const validation = validateFormSubmission({
        csrfToken: input.csrfToken,
        sessionId: input.sessionId,
        clientIp,
        honeypot: input.honeypot,
        email: input.email,
        name: input.name,
        message: input.message,
      });

      if (!validation.valid) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: validation.error || "Form validation failed",
        });
      }

      // Sanitize inputs
      const sanitizedName = sanitizeInput(input.name);
      const sanitizedCompany = input.company ? sanitizeInput(input.company) : "";
      const sanitizedNeed = input.need ? sanitizeInput(input.need) : "";
      const sanitizedMessage = sanitizeInput(input.message);

      // Send to Web3Forms
      let web3FormsSuccess = false;
      try {
        const formData = new FormData();
        formData.append("access_key", ENV.web3formsAccessKey || "");
        formData.append("name", sanitizedName);
        formData.append("email", input.email);
        formData.append("company", sanitizedCompany);
        formData.append("need", sanitizedNeed);
        formData.append("message", sanitizedMessage);
        formData.append("from_name", "Lleco Contact Form");

        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          body: formData,
        });

        const data = await response.json();
        web3FormsSuccess = data.success === true;

        if (web3FormsSuccess) {
          console.log("[Contact] Web3Forms submission successful");
        } else {
          console.error("[Contact] Web3Forms submission failed:", data);
        }
      } catch (error) {
        console.error("[Contact] Web3Forms request failed:", error);
      }

      // Send notification to owner
      try {
        await notifyOwner({
          title: `Nouveau contact Lleco — ${sanitizedNeed || "Général"}`,
          content: `
**Nom:** ${sanitizedName}
**Email:** ${input.email}
**Entreprise:** ${sanitizedCompany || "Non spécifiée"}
**Besoin:** ${sanitizedNeed || "Non spécifié"}

**Message:**
${sanitizedMessage}

**IP Client:** ${clientIp}
**Web3Forms:** ${web3FormsSuccess ? "✓ Envoyé" : "✗ Échoué"}
          `,
        });
      } catch (error) {
        console.error("[Contact] Failed to send notification:", error);
        // Don't fail the submission if notification fails
      }

      // Return success (even if Web3Forms fails, the notification was sent)
      return {
        success: true,
        web3FormsSuccess,
        message: web3FormsSuccess
          ? "Votre message a été envoyé avec succès. Nous vous recontacterons bientôt."
          : "Votre message a été reçu. Nous vous recontacterons bientôt.",
      };
    }),
});
