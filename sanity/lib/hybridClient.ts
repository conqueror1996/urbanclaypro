import { createClient } from 'next-sanity'
import { apiVersion } from '../env'

/**
 * Dedicated read-only client for the Modern Look (hybrid) Sanity project.
 * Project: rq5up8pm | Dataset: production
 * Used by: sitemap.ts, server components that need hybrid data without range param
 */
export const hybridClient = createClient({
    projectId: process.env.NEXT_PUBLIC_SANITY_HYBRID_PROJECT_ID || 'rq5up8pm',
    dataset: process.env.NEXT_PUBLIC_SANITY_HYBRID_DATASET || 'production',
    apiVersion,
    useCdn: true,
    token: process.env.SANITY_HYBRID_API_TOKEN,
})

