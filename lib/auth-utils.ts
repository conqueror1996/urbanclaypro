import { optimizeFormDataImages } from './image-optimizer';

/**
 * Ensures the authentication cookie is set before making API calls
 * This prevents "Unauthorized" errors when the cookie gets cleared
 */
export function ensureAuthCookie(): boolean {
    if (typeof window === 'undefined') return false;

    // Check if cookie exists
    if (document.cookie.includes('uc_admin_token=')) {
        return true;
    }

    // Try to restore from localStorage
    const storedPassword = localStorage.getItem('uc_admin_password');
    if (storedPassword) {
        document.cookie = `uc_admin_token=${storedPassword}; path=/; max-age=31536000; SameSite=Lax`;
        return true;
    }

    return false;
}

/**
 * Makes an authenticated API call with automatic cookie restoration
 */
export async function authenticatedFetch(url: string, options: RequestInit = {}): Promise<Response> {
    // Ensure cookie is set
    if (!ensureAuthCookie()) {
        throw new Error('Authentication required. Please log in again.');
    }

    const headers: Record<string, string> = {
        ...(options.headers as Record<string, string> || {}),
    };

    // Only set Content-Type to JSON if body is present and NOT FormData
    if (options.body && !(options.body instanceof FormData)) {
        if (!headers['Content-Type']) {
            headers['Content-Type'] = 'application/json';
        }
    }

    // Optimize raster image uploads before sending to cut Sanity storage & stay under body caps
    const preparedBody =
        options.body instanceof FormData && url.startsWith('/api/upload')
            ? await optimizeFormDataImages(options.body)
            : options.body;

    // Make the request
    const response = await fetch(url, {
        ...options,
        body: preparedBody,
        headers,
        credentials: 'include', // Ensure cookies are sent
    });

    // If unauthorized, try one more time after ensuring cookie
    if (response.status === 401) {
        console.warn(`Authenticated fetch to ${url} failed with 401. Retrying once...`);
        ensureAuthCookie();
        return fetch(url, {
            ...options,
            body: preparedBody,
            headers,
            credentials: 'include',
        });
    }

    if (!response.ok) {
        const text = await response.text();
        console.error(`Authenticated fetch to ${url} failed with status ${response.status}: ${text}`);
        throw new Error(`Server Error (${response.status}): ${text || response.statusText}`);
    }

    return response;
}
