import { z } from 'zod';

/**
 * Validates student credentials and emails.
 * Restricts to popular educational domains (optional rule, but good UX) or typical standard emails.
 */
export const studentEmailSchema = z
  .string()
  .email({ message: 'Please enter a valid email address.' })
  .refine((email) => {
    // Standard validation, can be configured for .edu or university domains if requested
    return email.length > 0;
  }, { message: 'Email cannot be empty.' });

/**
 * Schema for Newsletter Subscription.
 */
export const newsletterSchema = z.object({
  email: z.string().email({ message: 'Please enter a valid student email address.' }),
});

export type NewsletterInput = z.infer<typeof newsletterSchema>;

/**
 * Schema for Editorial Contact Form.
 */
export const contactSchema = z.object({
  name: z
    .string()
    .min(2, { message: 'Name must be at least 2 characters.' })
    .max(50, { message: 'Name must be under 50 characters.' }),
  email: z.string().email({ message: 'Please enter a valid student email.' }),
  message: z
    .string()
    .min(10, { message: 'Please provide more details (at least 10 characters).' })
    .max(1000, { message: 'Message exceeds safety limits (max 1000 characters).' }),
});

export type ContactInput = z.infer<typeof contactSchema>;

/**
 * Schema for Student Login/Signup.
 */
export const loginSchema = z.object({
  email: z.string().email({ message: 'Must be a valid college email.' }),
  password: z.string().min(6, { message: 'Password must be at least 6 characters.' }),
});

export type LoginInput = z.infer<typeof loginSchema>;
