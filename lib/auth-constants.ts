import crypto from 'crypto';
import { cleanEnvVar } from './env-utils';

/**
 * Validates an admin token against the configured ADMIN_PASSWORD environment variable
 * using constant-time comparison. Fails closed when ADMIN_PASSWORD is not set.
 */
export function isValidAdminToken(token?: string): boolean {
    if (!token) return false;

    const envPassword = cleanEnvVar(process.env.ADMIN_PASSWORD);
    if (!envPassword) return false;

    const tokenBuffer = Buffer.from(token, 'utf8');
    const passwordBuffer = Buffer.from(envPassword, 'utf8');

    if (tokenBuffer.length !== passwordBuffer.length) {
        return false;
    }

    return crypto.timingSafeEqual(tokenBuffer, passwordBuffer);
}
