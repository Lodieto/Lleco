import { nanoid } from "nanoid";
import crypto from "crypto";
import { TRPCError } from "@trpc/server";

/**
 * CSRF Token Management
 * Generates and validates CSRF tokens for form submissions
 */
const csrfTokens = new Map<string, { token: string; createdAt: number; sessionId: string }>();
const CSRF_TOKEN_EXPIRY = 1000 * 60 * 60; // 1 hour

export function generateCSRFToken(sessionId: string): string {
  const token = nanoid(32);
  csrfTokens.set(token, {
    token,
    createdAt: Date.now(),
    sessionId,
  });

  // Cleanup old tokens
  Array.from(csrfTokens.entries()).forEach(([key, value]) => {
    if (Date.now() - value.createdAt > CSRF_TOKEN_EXPIRY) {
      csrfTokens.delete(key);
    }
  });

  return token;
}

export function validateCSRFToken(token: string, sessionId: string): boolean {
  const stored = csrfTokens.get(token);

  if (!stored) {
    return false;
  }

  if (Date.now() - stored.createdAt > CSRF_TOKEN_EXPIRY) {
    csrfTokens.delete(token);
    return false;
  }

  if (stored.sessionId !== sessionId) {
    return false;
  }

  // Token is valid, delete it (one-time use)
  csrfTokens.delete(token);
  return true;
}

/**
 * Rate Limiting by IP
 * Prevents spam and abuse by limiting requests per IP
 */
interface RateLimitEntry {
  count: number;
  resetTime: number;
}

const rateLimitMap = new Map<string, RateLimitEntry>();
const RATE_LIMIT_WINDOW = 1000 * 60; // 1 minute
const RATE_LIMIT_MAX_REQUESTS = 5; // 5 requests per minute per IP

export function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);

  if (!entry || now > entry.resetTime) {
    // Create new entry
    rateLimitMap.set(ip, {
      count: 1,
      resetTime: now + RATE_LIMIT_WINDOW,
    });
    return true;
  }

  if (entry.count >= RATE_LIMIT_MAX_REQUESTS) {
    return false;
  }

  entry.count++;
  return true;
}

/**
 * Input Sanitization
 * Removes/escapes potentially dangerous content
 */
export function sanitizeInput(input: string): string {
  if (typeof input !== "string") {
    return "";
  }

  let sanitized = input;

  // Escape special characters first (before removing HTML)
  sanitized = sanitized
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;")
    .replace(/\//g, "&#x2F;");

  // Remove SQL injection patterns (case-insensitive, word boundaries)
  sanitized = sanitized.replace(/\b(UNION|SELECT|INSERT|UPDATE|DELETE|DROP|CREATE|ALTER|EXEC|EXECUTE|SCRIPT|JAVASCRIPT|ONERROR|ONLOAD)\b/gi, "");

  // Limit length
  sanitized = sanitized.substring(0, 1000);

  return sanitized.trim();
}

/**
 * Email Validation
 * Basic email format validation
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email) && email.length <= 254;
}

/**
 * Honeypot Detection
 * Detects bot submissions by checking if honeypot field is filled
 */
export function isHoneypotFilled(honeypotValue: string | null | undefined): boolean {
  return !!honeypotValue && honeypotValue.trim().length > 0;
}

/**
 * Generate Session ID
 * Creates a unique session identifier
 */
export function generateSessionId(): string {
  return crypto.randomBytes(16).toString("hex");
}

/**
 * Validate form submission
 * Comprehensive validation combining all security checks
 */
export interface FormValidationOptions {
  csrfToken: string;
  sessionId: string;
  clientIp: string;
  honeypot?: string | null;
  email?: string;
  name?: string;
  message?: string;
}

export function validateFormSubmission(options: FormValidationOptions): { valid: boolean; error?: string } {
  // Check rate limit
  if (!checkRateLimit(options.clientIp)) {
    return {
      valid: false,
      error: "Too many requests. Please try again later.",
    };
  }

  // Check CSRF token
  if (!validateCSRFToken(options.csrfToken, options.sessionId)) {
    return {
      valid: false,
      error: "Invalid security token. Please refresh and try again.",
    };
  }

  // Check honeypot
  if (isHoneypotFilled(options.honeypot)) {
    return {
      valid: false,
      error: "Invalid submission detected.",
    };
  }

  // Validate email (required)
  if (!options.email || !isValidEmail(options.email)) {
    return {
      valid: false,
      error: "Invalid email address.",
    };
  }

  // Validate name (required)
  if (!options.name || options.name.trim().length === 0) {
    return {
      valid: false,
      error: "Name is required.",
    };
  }

  // Validate message (required)
  if (!options.message || options.message.trim().length === 0) {
    return {
      valid: false,
      error: "Message is required.",
    };
  }

  return { valid: true };
}
