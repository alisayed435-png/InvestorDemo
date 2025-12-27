import { z } from 'zod';

export const emailSchema = z.object({
    email: z
        .string()
        .min(1, 'Email is required')
        .email('Please enter a valid email address')
        .transform((email) => email.trim().toLowerCase()),
    honeypot: z.string().max(0, 'Bot detected').optional(),
});

export type EmailFormData = z.infer<typeof emailSchema>;
