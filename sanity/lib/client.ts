import { createClient } from 'next-sanity'
import { apiVersion, dataset, projectId, useCdn } from '../env'

// Standard client for default operations (usually Clay/Production)
export const client = createClient({
    apiVersion,
    dataset,
    projectId,
    useCdn,
})

/**
 * Returns a configured Sanity client based on the requested material range.
 * This allows using separate databases (datasets) for different product lines.
 */
export function getSanityClient(range: 'clay' | 'hybrid' = 'clay') {
    const isHybrid = range === 'hybrid';
    
    const targetProjectId = isHybrid 
        ? (process.env.NEXT_PUBLIC_SANITY_HYBRID_PROJECT_ID || projectId) 
        : (process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || projectId);
        
    const targetDataset = isHybrid 
        ? (process.env.NEXT_PUBLIC_SANITY_HYBRID_DATASET || 'production') 
        : dataset;

    const targetToken = isHybrid 
        ? process.env.SANITY_HYBRID_API_TOKEN 
        : process.env.SANITY_API_TOKEN;

    return createClient({
        apiVersion,
        dataset: targetDataset,
        projectId: targetProjectId,
        useCdn: useCdn, // Follow the environment setting
        token: targetToken,
    });
}
