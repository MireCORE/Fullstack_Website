import { z } from "zod";

// Mirrors backend/schemas/auth.schema.js: the server remains the real authority.
const email = z.string().trim().min(1, "Enter your email address.").email("Enter a valid email address.").max(254);

export const newPasswordSchema = z
  .string()
  .min(8, "Use at least 8 characters.")
  .max(72, "Use 72 characters or fewer.")
  .regex(/[A-Za-z]/, "Include at least one letter.")
  .regex(/\d/, "Include at least one number.");

export const signInSchema = z.object({
  email,
  password: z.string().min(1, "Enter your password."),
  remember: z.boolean(),
});

export const signUpSchema = z
  .object({
    name: z.string().trim().min(2, "Enter your name (at least 2 characters).").max(60, "Use 60 characters or fewer."),
    email,
    password: newPasswordSchema,
    confirmPassword: z.string().min(1, "Confirm your password."),
    remember: z.boolean(),
  })
  .refine((values) => values.password === values.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match.",
  });

export function getPasswordStrength(password = "") {
  let score = 0;
  if (password.length >= 8) score += 1;
  if (password.length >= 12) score += 1;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score += 1;
  if (/\d/.test(password) && /[^A-Za-z0-9]/.test(password)) score += 1;
  if (!password) return { score: 0, label: "" };
  return { score, label: ["Too weak", "Weak", "Fair", "Good", "Strong"][score] };
}
