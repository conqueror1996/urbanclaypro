'use client';

import { useState, useEffect } from 'react';

interface GeoResult {
    lat: number | null;
    lng: number | null;
    city: string | null;
    source: 'gps' | 'ip' | null;
    loading: boolean;
    error: string | null;
}

/**
 * Hook to auto-detect user's location.
 * Tries browser Geolocation API first, falls back to IP-based lookup.
 * Silently captures — no visible UI prompt beyond the browser's native dialog.
 */
export function useAutoLocation(): GeoResult {
    const [result, setResult] = useState<GeoResult>({
        lat: null,
        lng: null,
        city: null,
        source: null,
        loading: true,
        error: null,
    });

    useEffect(() => {
        let cancelled = false;

        async function detect() {
            // Try browser Geolocation API
            if ('geolocation' in navigator) {
                try {
                    const position = await new Promise<GeolocationPosition>((resolve, reject) => {
                        navigator.geolocation.getCurrentPosition(resolve, reject, {
                            enableHighAccuracy: false,
                            timeout: 5000,
                            maximumAge: 300000, // Cache for 5 minutes
                        });
                    });

                    if (!cancelled) {
                        setResult({
                            lat: position.coords.latitude,
                            lng: position.coords.longitude,
                            city: null, // Could reverse geocode but not needed
                            source: 'gps',
                            loading: false,
                            error: null,
                        });
                        return;
                    }
                } catch {
                    // GPS denied or failed — fall through to IP
                }
            }

            // Fallback: IP-based geolocation (free, no API key)
            try {
                const res = await fetch('http://ip-api.com/json/?fields=lat,lon,city', {
                    signal: AbortSignal.timeout(3000),
                });
                if (res.ok) {
                    const data = await res.json();
                    if (!cancelled && data.lat && data.lon) {
                        setResult({
                            lat: data.lat,
                            lng: data.lon,
                            city: data.city || null,
                            source: 'ip',
                            loading: false,
                            error: null,
                        });
                        return;
                    }
                }
            } catch {
                // IP lookup failed too
            }

            if (!cancelled) {
                setResult(prev => ({
                    ...prev,
                    loading: false,
                    error: 'Could not detect location',
                }));
            }
        }

        detect();
        return () => { cancelled = true; };
    }, []);

    return result;
}
