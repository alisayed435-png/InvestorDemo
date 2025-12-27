// In-memory rate limiter for demo purposes
// For production, use Redis/Upstash: https://upstash.com/docs/redis/sdks/ratelimit-ts/overview

interface RateLimitEntry {
    count: number;
    resetTime: number;
}

const rateLimitStore = new Map<string, RateLimitEntry>();

const WINDOW_MS = 60 * 1000; // 1 minute window
const MAX_REQUESTS = 5; // 5 requests per window

// Cleanup old entries periodically
setInterval(() => {
    const now = Date.now();
    for (const [key, entry] of rateLimitStore.entries()) {
        if (entry.resetTime < now) {
            rateLimitStore.delete(key);
        }
    }
}, 60 * 1000); // Cleanup every minute

export function checkRateLimit(identifier: string): { success: boolean; remaining: number; resetIn: number } {
    const now = Date.now();
    const entry = rateLimitStore.get(identifier);

    if (!entry || entry.resetTime < now) {
        // Create new entry
        rateLimitStore.set(identifier, {
            count: 1,
            resetTime: now + WINDOW_MS,
        });
        return { success: true, remaining: MAX_REQUESTS - 1, resetIn: WINDOW_MS };
    }

    if (entry.count >= MAX_REQUESTS) {
        return {
            success: false,
            remaining: 0,
            resetIn: entry.resetTime - now
        };
    }

    entry.count++;
    return {
        success: true,
        remaining: MAX_REQUESTS - entry.count,
        resetIn: entry.resetTime - now
    };
}

export function getClientIP(headers: Headers): string {
    // Try various headers for client IP
    const forwardedFor = headers.get('x-forwarded-for');
    if (forwardedFor) {
        return forwardedFor.split(',')[0].trim();
    }

    const realIP = headers.get('x-real-ip');
    if (realIP) {
        return realIP;
    }

    // Fallback for local development
    return '127.0.0.1';
}

// Simple hash function for IP anonymization
export function hashIP(ip: string): string {
    let hash = 0;
    for (let i = 0; i < ip.length; i++) {
        const char = ip.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash; // Convert to 32bit integer
    }
    return hash.toString(16);
}
