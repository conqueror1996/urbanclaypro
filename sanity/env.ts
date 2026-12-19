export const apiVersion =
    process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2024-11-28'

export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || '22qqjddz';
export const useCdn = false

/**
 * Stone Series has its OWN Sanity project. It must never resolve to the Clay
 * project: if the env var is missing, or was set to the Clay ID by mistake,
 * we still use the Stone project. This is what keeps the two ranges apart.
 */
export const STONE_PROJECT_ID = 'rq5up8pm';

function resolveStoneProjectId(): string {
    const fromEnv = (process.env.NEXT_PUBLIC_SANITY_HYBRID_PROJECT_ID || '').trim();
    if (fromEnv && fromEnv !== projectId) return fromEnv;
    return STONE_PROJECT_ID;
}

export const hybridProjectId = resolveStoneProjectId();
export const hybridDataset = process.env.NEXT_PUBLIC_SANITY_HYBRID_DATASET || 'production';
