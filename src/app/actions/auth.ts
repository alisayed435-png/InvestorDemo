'use server';

import { headers } from 'next/headers';
import { revalidatePath } from 'next/cache';
import { prisma } from '@/lib/prisma';
import { login, logout as authLogout } from '@/lib/auth';
import { emailSchema } from '@/lib/validators';
import { checkRateLimit, getClientIP, hashIP } from '@/lib/rate-limit';

export interface ActionResult {
    success: boolean;
    message?: string;
    error?: string;
}

export async function submitEmail(formData: FormData): Promise<ActionResult> {
    try {
        const headersList = await headers();
        const clientIP = getClientIP(headersList);

        // Check rate limit
        const rateLimitResult = checkRateLimit(clientIP);
        if (!rateLimitResult.success) {
            return {
                success: false,
                error: `Too many attempts. Please try again in ${Math.ceil(rateLimitResult.resetIn / 1000)} seconds.`,
            };
        }

        // Parse and validate form data
        const rawData = {
            email: formData.get('email'),
            honeypot: formData.get('website'), // Honeypot field named "website"
        };

        const validationResult = emailSchema.safeParse(rawData);

        if (!validationResult.success) {
            const firstError = validationResult.error.issues[0];
            return {
                success: false,
                error: firstError.message,
            };
        }

        const { email } = validationResult.data;

        // Store in database
        const ipHash = hashIP(clientIP);

        await prisma.emailSubmission.upsert({
            where: { email },
            update: { lastAccessedAt: new Date() },
            create: {
                email,
                ipHash,
            },
        });

        // Create session
        await login(email);

        revalidatePath('/');

        return {
            success: true,
            message: 'Access granted! Welcome to the investor deck.',
        };
    } catch (error) {
        console.error('Email submission error:', error);
        return {
            success: false,
            error: 'An unexpected error occurred. Please try again.',
        };
    }
}

export async function demoLogin(): Promise<ActionResult> {
    try {
        await login('demo@investor.example');
        revalidatePath('/');

        return {
            success: true,
            message: 'Demo access granted!',
        };
    } catch (error) {
        console.error('Demo login error:', error);
        return {
            success: false,
            error: 'An unexpected error occurred. Please try again.',
        };
    }
}

export async function logout(): Promise<ActionResult> {
    try {
        await authLogout();
        revalidatePath('/');

        return {
            success: true,
            message: 'Logged out successfully.',
        };
    } catch (error) {
        console.error('Logout error:', error);
        return {
            success: false,
            error: 'An unexpected error occurred. Please try again.',
        };
    }
}
