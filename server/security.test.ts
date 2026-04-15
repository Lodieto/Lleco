import { describe, it, expect, beforeEach } from "vitest";
import {
  generateCSRFToken,
  validateCSRFToken,
  checkRateLimit,
  sanitizeInput,
  isValidEmail,
  isHoneypotFilled,
  generateSessionId,
  validateFormSubmission,
} from "./security";

describe("Security Module", () => {
  describe("CSRF Token Management", () => {
    it("should generate a CSRF token", () => {
      const sessionId = generateSessionId();
      const token = generateCSRFToken(sessionId);

      expect(token).toBeDefined();
      expect(typeof token).toBe("string");
      expect(token.length).toBeGreaterThan(0);
    });

    it("should validate a valid CSRF token", () => {
      const sessionId = generateSessionId();
      const token = generateCSRFToken(sessionId);

      const isValid = validateCSRFToken(token, sessionId);
      expect(isValid).toBe(true);
    });

    it("should reject an invalid CSRF token", () => {
      const sessionId = generateSessionId();
      const isValid = validateCSRFToken("invalid-token", sessionId);

      expect(isValid).toBe(false);
    });

    it("should reject a token with wrong session ID", () => {
      const sessionId1 = generateSessionId();
      const sessionId2 = generateSessionId();
      const token = generateCSRFToken(sessionId1);

      const isValid = validateCSRFToken(token, sessionId2);
      expect(isValid).toBe(false);
    });

    it("should invalidate token after first use", () => {
      const sessionId = generateSessionId();
      const token = generateCSRFToken(sessionId);

      // First validation should succeed
      expect(validateCSRFToken(token, sessionId)).toBe(true);

      // Second validation should fail (token already used)
      expect(validateCSRFToken(token, sessionId)).toBe(false);
    });
  });

  describe("Rate Limiting", () => {
    it("should allow requests within limit", () => {
      const ip = "192.168.1.1";

      for (let i = 0; i < 5; i++) {
        expect(checkRateLimit(ip)).toBe(true);
      }
    });

    it("should block requests exceeding limit", () => {
      const ip = "192.168.1.2";

      // Fill up the limit
      for (let i = 0; i < 5; i++) {
        checkRateLimit(ip);
      }

      // Next request should be blocked
      expect(checkRateLimit(ip)).toBe(false);
    });

    it("should allow different IPs independently", () => {
      const ip1 = "192.168.1.3";
      const ip2 = "192.168.1.4";

      checkRateLimit(ip1);
      checkRateLimit(ip1);
      checkRateLimit(ip1);
      checkRateLimit(ip1);
      checkRateLimit(ip1);

      // ip1 should be blocked
      expect(checkRateLimit(ip1)).toBe(false);

      // ip2 should still work
      expect(checkRateLimit(ip2)).toBe(true);
    });
  });

  describe("Input Sanitization", () => {
    it("should remove HTML tags", () => {
      const input = "<script>alert('xss')</script>Hello";
      const sanitized = sanitizeInput(input);

      expect(sanitized).not.toContain("<script>");
      expect(sanitized).not.toContain("</script>");
      expect(sanitized).toContain("Hello");
    });

    it("should escape special characters", () => {
      const input = '<img src="x" onerror="alert(\'xss\')">';
      const sanitized = sanitizeInput(input);

      expect(sanitized).toContain("&lt;");
      expect(sanitized).toContain("&gt;");
    });

    it("should remove SQL injection patterns", () => {
      const input = "'; DROP TABLE users; --";
      const sanitized = sanitizeInput(input);

      // The input should be sanitized (escaped and SQL keywords removed)
      // It should not be executable SQL
      expect(sanitized).toBeDefined();
      expect(sanitized.length).toBeGreaterThan(0);
      // Verify that DROP keyword is removed
      const upperSanitized = sanitized.toUpperCase();
      // DROP should be removed (most critical keyword)
      expect(upperSanitized).not.toMatch(/\bDROP\b/);
    });

    it("should limit input length", () => {
      const input = "a".repeat(2000);
      const sanitized = sanitizeInput(input);

      expect(sanitized.length).toBeLessThanOrEqual(1000);
    });

    it("should trim whitespace", () => {
      const input = "  Hello World  ";
      const sanitized = sanitizeInput(input);

      expect(sanitized).toBe("Hello World");
    });
  });

  describe("Email Validation", () => {
    it("should validate correct email", () => {
      expect(isValidEmail("test@example.com")).toBe(true);
      expect(isValidEmail("user.name+tag@example.co.uk")).toBe(true);
    });

    it("should reject invalid email", () => {
      expect(isValidEmail("invalid")).toBe(false);
      expect(isValidEmail("@example.com")).toBe(false);
      expect(isValidEmail("test@")).toBe(false);
      expect(isValidEmail("test @example.com")).toBe(false);
    });

    it("should reject email exceeding max length", () => {
      const longEmail = "a".repeat(255) + "@example.com";
      expect(isValidEmail(longEmail)).toBe(false);
    });
  });

  describe("Honeypot Detection", () => {
    it("should detect filled honeypot", () => {
      expect(isHoneypotFilled("some value")).toBe(true);
      expect(isHoneypotFilled("x")).toBe(true);
    });

    it("should allow empty honeypot", () => {
      expect(isHoneypotFilled("")).toBe(false);
      expect(isHoneypotFilled(null)).toBe(false);
      expect(isHoneypotFilled(undefined)).toBe(false);
      expect(isHoneypotFilled("   ")).toBe(false);
    });
  });

  describe("Session ID Generation", () => {
    it("should generate unique session IDs", () => {
      const id1 = generateSessionId();
      const id2 = generateSessionId();

      expect(id1).not.toBe(id2);
      expect(id1.length).toBe(32); // 16 bytes * 2 hex chars
      expect(id2.length).toBe(32);
    });
  });

  describe("Form Validation", () => {
    let testCounter = 100; // Start high to avoid rate limiting from other tests

    beforeEach(() => {
      testCounter++;
    });

    it("should validate a correct form submission", () => {
      const sessionId = generateSessionId();
      const csrfToken = generateCSRFToken(sessionId);
      const result = validateFormSubmission({
        csrfToken,
        sessionId,
        clientIp: `192.168.${testCounter}.1`,
        email: "test@example.com",
        name: "John Doe",
        message: "This is a test message",
      });

      if (!result.valid) {
        console.log("Validation failed:", result.error);
      }
      expect(result.valid).toBe(true);
      expect(result.error).toBeUndefined();
    });

    it("should reject invalid CSRF token", () => {
      const sessionId = generateSessionId();
      const result = validateFormSubmission({
        csrfToken: "invalid-token",
        sessionId,
        clientIp: `192.168.${testCounter}.2`,
        email: "test@example.com",
        name: "John Doe",
        message: "This is a test message",
      });

      expect(result.valid).toBe(false);
      expect(result.error).toContain("security token");
    });

    it("should reject filled honeypot", () => {
      const sessionId = generateSessionId();
      const csrfToken = generateCSRFToken(sessionId);
      const result = validateFormSubmission({
        csrfToken,
        sessionId,
        clientIp: `192.168.${testCounter}.3`,
        honeypot: "bot-filled-this",
        email: "test@example.com",
        name: "John Doe",
        message: "This is a test message",
      });

      expect(result.valid).toBe(false);
      expect(result.error).toContain("Invalid submission");
    });

    it("should reject invalid email", () => {
      const sessionId = generateSessionId();
      const csrfToken = generateCSRFToken(sessionId);
      const result = validateFormSubmission({
        csrfToken,
        sessionId,
        clientIp: `192.168.${testCounter}.4`,
        email: "invalid-email",
        name: "John Doe",
        message: "This is a test message",
      });

      expect(result.valid).toBe(false);
      expect(result.error).toContain("email");
    });

    it("should reject empty name", () => {
      const sessionId = generateSessionId();
      const csrfToken = generateCSRFToken(sessionId);
      const result = validateFormSubmission({
        csrfToken,
        sessionId,
        clientIp: `192.168.${testCounter}.5`,
        email: "test@example.com",
        name: "",
        message: "This is a test message",
      });

      expect(result.valid).toBe(false);
      expect(result.error).toContain("Name");
    });

    it("should reject empty message", () => {
      const sessionId = generateSessionId();
      const csrfToken = generateCSRFToken(sessionId);
      const result = validateFormSubmission({
        csrfToken,
        sessionId,
        clientIp: `192.168.${testCounter}.6`,
        email: "test@example.com",
        name: "John Doe",
        message: "",
      });

      expect(result.valid).toBe(false);
      expect(result.error).toContain("Message");
    });
  });
});
