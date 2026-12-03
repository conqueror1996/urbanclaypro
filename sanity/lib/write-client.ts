import { createClient } from 'next-sanity'
import { apiVersion, dataset, projectId } from '../env'

export const writeClient = createClient({
    apiVersion,
    dataset,
    projectId,
    useCdn: false, // Always fresher for writes
    token: process.env.SANITY_API_TOKEN,
})

/**
 * Returns a configured Sanity write client (with token) based on range.
 */
export function getSanityWriteClient(range: 'clay' | 'hybrid' = 'clay') {
    const isHybrid = range === 'hybrid';
    
    // We favor explicit env vars if available, otherwise fall back to the default env config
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
        useCdn: false,
        token: targetToken,
    });
}
