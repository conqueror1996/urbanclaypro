import { createClient } from 'next-sanity'
import { apiVersion, hybridProjectId, hybridDataset } from '../env'

/**
 * Dedicated read-only client for the Modern Look (hybrid) Sanity project.
 * Project: rq5up8pm | Dataset: production
 * Used by: sitemap.ts, server components that need hybrid data without range param
 */
export const hybridClient = createClient({
    projectId: hybridProjectId,
    dataset: hybridDataset,
    apiVersion,
    useCdn: true,
    token: process.env.SANITY_HYBRID_API_TOKEN,
})

