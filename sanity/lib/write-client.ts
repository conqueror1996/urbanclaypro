import { createClient } from 'next-sanity'
import { apiVersion, dataset, projectId, hybridProjectId, hybridDataset } from '../env'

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
        ? hybridProjectId
        : projectId;
        
    const targetDataset = isHybrid 
        ? hybridDataset
        : dataset;

    const targetToken = isHybrid 
        ? process.env.SANITY_HYBRID_API_TOKEN 
        : process.env.SANITY_API_TOKEN;

    // Hard wall: a Stone write must never land in the Clay project.
    if (isHybrid && targetProjectId === projectId) {
        throw new Error('Stone Series write blocked: Stone client resolved to the Clay Sanity project.');
    }

    return createClient({
        apiVersion,
        dataset: targetDataset,
        projectId: targetProjectId,
        useCdn: false,
        token: targetToken,
    });
}
