import { groq } from 'next-sanity';
import { Product, Project } from './types';
import { InspirationItem } from './inspirations';
import { enhanceProducts, enhanceProduct } from './seo-content';
import { getSanityClient } from '@/sanity/lib/client';
import {
    HYBRID_PRODUCTS,
    HYBRID_PROJECTS,
    findHybridCollection,
    findHybridProduct,
    findHybridProject,
} from './hybrid-catalog';

export type { Product, Project };

// Removed hardcoded client initialization to use getSanityClient helper



// GROQ Queries
const productsQuery = groq`*[_type == "product" && ($range == "hybrid" || coalesce(range, "") != "hybrid")] {
  _id,
  title,
  sku,
  "slug": slug.current,
  subtitle,
  tag,
  "category": category->{ title, "slug": slug.current, description },
  range,
  specs,
  priceRange,
  priceTier,
  description,
  distinctiveCharacter,
  faq,
  "imageUrl": coalesce(images[0].asset->url, variants[0].image.asset->url),
  "variants": variants[]{ _key, name, family, color, "slug": slug.current, "imageUrl": image.asset->url, "imageRef": image.asset._ref, "altText": image.alt, "gallery": gallery[].asset->url, "galleryRefs": gallery[].asset._ref, badge, variantSpecs, "seo": { "metaTitle": seo.metaTitle, "metaDescription": seo.metaDescription, "keywords": seo.keywords, "openGraphImage": seo.openGraphImage.asset->url } },

  "resources": {
    "technicalSheets": resources.technicalSheets[]{ title, "fileUrl": asset->url },
    "bimModels": resources.bimModels[]{ title, "fileUrl": asset->url },
    "productCatalogues": resources.productCatalogues[]{ title, "fileUrl": asset->url }
  },
  "relatedProjects": *[_type == "project" && references(^._id)] {
    title,
    "slug": slug.current,
    "imageUrl": image.asset->url,
    location
  },
  "seo": {
    "metaTitle": seo.metaTitle,
    "metaDescription": seo.metaDescription,
    "keywords": seo.keywords,
    "openGraphImage": seo.openGraphImage.asset->url
  }
}`;

const productBySlugQuery = groq`*[_type == "product" && slug.current == $slug && ($range == "hybrid" || coalesce(range, "") != "hybrid")][0] {
  ...,
  "slug": slug.current,
  priceTier,
  "images": images[].asset->url,
  "variants": variants[]{ _key, name, family, color, "slug": slug.current, "imageUrl": image.asset->url, "altText": image.alt, "gallery": gallery[].asset->url, badge, variantSpecs, "seo": { "metaTitle": seo.metaTitle, "metaDescription": seo.metaDescription, "keywords": seo.keywords, "openGraphImage": seo.openGraphImage.asset->url } },

  "resources": {
    "technicalSheets": resources.technicalSheets[]{ title, "fileUrl": asset->url },
    "bimModels": resources.bimModels[]{ title, "fileUrl": asset->url },
    "productCatalogues": resources.productCatalogues[]{ title, "fileUrl": asset->url }
  },
  "category": category->{ title, "slug": slug.current, description },
  "relatedProjects": *[_type == "project" && references(^._id)] {
    title,
    "slug": slug.current,
    "imageUrl": image.asset->url,
    location
  },
  "seo": {
    "metaTitle": seo.metaTitle,
    "metaDescription": seo.metaDescription,
    "keywords": seo.keywords,
    "openGraphImage": seo.openGraphImage.asset->url
  }
}`;

// Fetch functions
export async function getProducts(range: 'clay' | 'hybrid' = 'clay'): Promise<Product[]> {
    try {
        const client = getSanityClient(range).withConfig({ useCdn: true }); // Use CDN for faster reads
        console.log(`Fetching ${range} products from Sanity...`);
        const products = await client.fetch(productsQuery, { range }, { 
            next: { revalidate: 300 } // Cache for 5 minutes
        });

        if (!products || products.length === 0) {
            if (range === 'hybrid') {
                return HYBRID_PRODUCTS;
            }
            console.warn('No products found in Sanity.');
            return [];
        }

        console.log(`Fetched ${products.length} products from Sanity.`);
        // Enhanced via SEO Content Module
        return enhanceProducts(products);
    } catch (error) {
        console.error('Error fetching products:', error);
        return range === 'hybrid' ? HYBRID_PRODUCTS : [];
    }
}

export async function getDashboardProducts(range: 'clay' | 'hybrid' = 'clay'): Promise<Product[]> {
    try {
        const client = getSanityClient(range).withConfig({ useCdn: false });
        console.log(`Fetching fresh ${range} products for dashboard...`);
        const products = await client.fetch(productsQuery, { range }, {
            next: { revalidate: 0 },
            cache: 'no-store'
        });

        return enhanceProducts(products || []);
    } catch (error) {
        console.error('Error fetching dashboard products:', error);
        return [];
    }
}

export async function getCategories(range: 'clay' | 'hybrid' = 'clay'): Promise<any[]> {
    try {
        const client = getSanityClient(range);
        const categories = await client.fetch(groq`*[_type == "category"] | order(title asc) { title }`, {}, { next: { revalidate: 60 } });
        return categories.map((c: any) => c.title);
    } catch (error) {
        console.error('Error fetching categories:', error);
        return [];
    }
}

export async function getDashboardCategories(range: 'clay' | 'hybrid' = 'clay'): Promise<any[]> {
    try {
        const client = getSanityClient(range);
        console.log(`Fetching dashboard categories for ${range}...`);
        const categories = await client.fetch(groq`*[_type == "category"] | order(displayOrder asc, title asc) { 
            _id, 
            title, 
            description, 
            displayOrder,
            bottomContent,
            "imageUrl": image.asset->url,
            "pillarHeroImageUrl": pillarHeroImage.asset->url
        }`, {}, { next: { revalidate: 60 } });
        return categories;
    } catch (error) {
        console.error('Error fetching dashboard categories:', error);
        return [];
    }
}

export async function getProduct(slug: string, range: 'clay' | 'hybrid' = 'clay'): Promise<Product | undefined> {
    try {
        const client = getSanityClient(range).withConfig({ useCdn: false });
        console.log(`Fetching product detail for slug: ${slug} in range: ${range}`);
        
        const product = await client.fetch(productBySlugQuery, { slug, range }, { 
            cache: 'no-store',
            next: { revalidate: 0 }
        });
        
        console.log(`Product found: ${product ? 'yes' : 'no'}`);
        if (!product) {
            if (range === 'hybrid') {
                return findHybridProduct(slug);
            }
            return undefined;
        }
        // Enhanced via SEO Content Module
        return enhanceProduct(product);
    } catch (error) {
        console.error('Error fetching product:', error);
        return range === 'hybrid' ? findHybridProduct(slug) : undefined;
    }
}

export async function getRelatedProducts(category: string, currentSlug: string, range: 'clay' | 'hybrid' = 'clay'): Promise<Product[]> {
    const products = await getProducts(range);
    // Filter by category match (simple string match for now)
    return products
        .filter(p => (p.tag === category || p.category?.title === category || p.category?.slug === category) && p.slug !== currentSlug)
        .slice(0, 4);
}

// Enhanced Collection Fetcher (Unifies Category and Collection documents)
export async function getCollectionBySlug(collectionSlug: string, range: 'clay' | 'hybrid' = 'clay'): Promise<any | undefined> {
    try {
        const query = groq`*[(_type == "collection" || _type == "category") && slug.current == $slug][0] {
            "id": _id,
            "_type": _type,
            title,
            description,
            bottomContent,
            filterTags,
            "displayOrder": displayOrder,
            "seo": {
                "metaTitle": seo.metaTitle,
                "metaDescription": seo.metaDescription,
                "keywords": seo.keywords,
                "openGraphImage": seo.openGraphImage.asset->url,
                "openGraphImages": seo.openGraphImages[].asset->url
            },
            "imageUrl": select(
                _type == "collection" => featuredImage.asset->url,
                _type == "category" => image.asset->url
            )
        }`;

        const client = getSanityClient(range); // Use the requested range
        const collection = await client.fetch(query, { slug: collectionSlug }, { next: { revalidate: 60 } });
        if (collection && range === 'hybrid') {
            // Stone DB may hold only a bare category; keep the built-in copy for any empty field.
            const builtIn = findHybridCollection(collectionSlug);
            if (builtIn) {
                const filled = Object.fromEntries(Object.entries(collection).filter(([, v]) => v !== null && v !== undefined && v !== ''));
                return { ...builtIn, ...filled };
            }
        }
        if (collection) return collection;
        if (range === 'hybrid') {
            return findHybridCollection(collectionSlug);
        }
        return undefined;
    } catch (error) {
        console.error('Error fetching collection:', error);
        return range === 'hybrid' ? findHybridCollection(collectionSlug) : undefined;
    }
}

// Optimized query for OG Image generation for Categories
export async function getCategoryHero(categorySlug: string, range?: 'clay' | 'hybrid'): Promise<{ title: string, imageUrl: string } | undefined> {
    try {
        // 1. Try to find the actual Category document first
        const categoryQuery = groq`*[_type == "category" && slug.current == $slug][0] {
            title,
            "imageUrl": image.asset->url
        }`;

        const client = getSanityClient(range);
        const categoryDoc = await client.fetch(categoryQuery, { slug: categorySlug }, { next: { revalidate: 3600 } });

        // 2. Fallback: Find a representative product
        const productQuery = groq`*[_type == "product" && (category->slug.current == $slug || tag == $slug)][0] {
            title,
            "imageUrl": images[0].asset->url
        }`;

        const productDoc = await client.fetch(productQuery, { slug: categorySlug }, { next: { revalidate: 3600 } });

        // Mapping for Titles (Legacy Fallback)
        const slugToTitle: Record<string, string> = {
            'exposed-bricks': 'Exposed Bricks',
            'brick-wall-tiles': 'Brick Wall Tiles',
            'terracotta-jaali': 'Terracotta Jali',
            'floor-tiles': 'Floor Tiles',
            'roof-tiles': 'Roof Tiles',
            'facades': 'Clay Facade Panels'
        };

        // Logic: specific category doc > product fallback > hardcoded fallback
        const title = categoryDoc?.title
            || slugToTitle[categorySlug]
            || (productDoc ? `${productDoc.title} Collection` : 'UrbanClay Collection');

        const imageUrl = categoryDoc?.imageUrl || productDoc?.imageUrl;

        if (title && imageUrl) {
            return { title, imageUrl };
        }
        return undefined;
    } catch (e) {
        console.error('Error fetching category hero', e);
        return undefined;
    }
}





export async function getPillarHeroImage(categorySlug: string, fallbackSlug?: string, range?: 'clay' | 'hybrid'): Promise<string | undefined> {
    try {
        const query = groq`*[_type == "category" && slug.current in $slugs] | order(select(slug.current == $primary => 0, 1) asc)[0] {
            "imageUrl": pillarHeroImage.asset->url
        }`;
        const slugs = [categorySlug];
        if (fallbackSlug) slugs.push(fallbackSlug);

        const client = getSanityClient(range);
        const result = await client.fetch(query, { slugs, primary: categorySlug }, { next: { revalidate: 60 } });
        return result?.imageUrl;
    } catch (e) {
        console.error('Error fetching pillar hero image', e);
        return undefined;
    }
}

export async function getPillarToolkitImage(categorySlug: string, fallbackSlug?: string, range?: 'clay' | 'hybrid'): Promise<string | undefined> {
    try {
        const query = groq`*[_type == "category" && slug.current in $slugs] | order(select(slug.current == $primary => 0, 1) asc)[0] {
            "imageUrl": specifierToolkitImage.asset->url
        }`;
        const slugs = [categorySlug];
        if (fallbackSlug) slugs.push(fallbackSlug);

        const client = getSanityClient(range);
        const result = await client.fetch(query, { slugs, primary: categorySlug }, { next: { revalidate: 60 } });
        if (result?.imageUrl) return result.imageUrl;

        const homeFallback = await client.fetch(`*[_type == "homePage"][0]{ "imageUrl": specifierToolkitImage.asset->url }`, {}, { next: { revalidate: 60 } });
        return homeFallback?.imageUrl;
    } catch (e) {
        console.error('Error fetching pillar toolkit image', e);
        return undefined;
    }
}

const projectsQuery = groq`*[_type == "project"] {
  _id,
  title,
  "slug": slug.current,
  location,
  type,
  "isFeatured": isFeatured,
  description,
  "imageUrl": image.asset->url,
  "gallery": gallery[].asset->url,
  "categories": categories[]->{ title, "slug": slug.current },
  "productsUsed": productsUsed[]->{
    title,
    "slug": slug.current,
    "imageUrl": coalesce(images[0].asset->url, variants[0].image.asset->url), 
    "category": category->slug.current
  }
}`;

const projectBySlugQuery = groq`*[_type == "project" && slug.current == $slug] | order(defined(image.asset) desc)[0] {
  ...,
  "slug": slug.current,
  "imageUrl": image.asset->url,
  "gallery": gallery[].asset->url,
  "categories": categories[]->{ title, "slug": slug.current },
  "productsUsed": productsUsed[]->{
    title,
    "slug": slug.current,
    "imageUrl": coalesce(images[0].asset->url, variants[0].image.asset->url),
    "category": category->slug.current
  }
}`;

export async function getProjects(range?: 'clay' | 'hybrid'): Promise<Project[]> {
    try {
        const client = getSanityClient(range);
        const rawProjects = await client.fetch(projectsQuery, {}, { next: { revalidate: 60 } });
        if (!rawProjects || rawProjects.length === 0) {
            return range === 'hybrid' ? HYBRID_PROJECTS : [];
        }

        // Deduplicate globally to prevent any duplicate slug issues 
        const uniqueProjectsMap = new Map();
        for (const p of rawProjects) {
            if (uniqueProjectsMap.has(p.slug)) {
                const existing = uniqueProjectsMap.get(p.slug);
                if (!existing.imageUrl && p.imageUrl) {
                    uniqueProjectsMap.set(p.slug, p);
                }
            } else {
                uniqueProjectsMap.set(p.slug, p);
            }
        }
        return Array.from(uniqueProjectsMap.values());
    } catch (error) {
        console.error('Error fetching projects:', error);
        return [];
    }
}

export async function getDashboardProjects(range?: 'clay' | 'hybrid'): Promise<Project[]> {
    try {
        const client = getSanityClient(range).withConfig({ useCdn: false });
        const rawProjects = await client.fetch(projectsQuery, {}, {
            next: { revalidate: 0 },
            cache: 'no-store'
        });
        return rawProjects || [];
    } catch (error) {
        console.error('Error fetching dashboard projects:', error);
        return [];
    }
}

/**
 * Fetch projects that are tagged with a specific product category.
 * Used by Pillar Pages to show relevant "Field Evidence" projects.
 * @param categorySlug - the slug of the category (e.g. 'terracotta-jaali', 'exposed-bricks')
 */
export async function getProjectsByCategory(categorySlug: string, range?: 'clay' | 'hybrid'): Promise<Project[]> {
    try {
        const query = groq`*[_type == "project" && $categorySlug in categories[]->slug.current] | order(isFeatured desc) {
            _id,
            title,
            "slug": slug.current,
            location,
            type,
            "isFeatured": isFeatured,
            description,
            "imageUrl": image.asset->url,
            "categories": categories[]->{ title, "slug": slug.current },
            "productsUsed": productsUsed[]->{
                title,
                "slug": slug.current,
                "imageUrl": images[0].asset->url
            }
        }`;
        const client = getSanityClient(range);
        const projects = await client.fetch(query, { categorySlug }, { next: { revalidate: 60 } });
        return projects || [];
    } catch (error) {
        console.error('Error fetching projects by category:', error);
        return [];
    }
}

export async function getProject(slug: string, range?: 'clay' | 'hybrid'): Promise<Project | undefined> {
    try {
        const client = getSanityClient(range);
        const project = await client.fetch(projectBySlugQuery, { slug }, { next: { revalidate: 3600 } });
        if (!project) {
            return range === 'hybrid' ? findHybridProject(slug) : undefined;
        }
        return project;
    } catch (error) {
        console.error('Error fetching project:', error);
        return range === 'hybrid' ? findHybridProject(slug) : undefined;
    }
}

export interface HomePageData {
    heroImageUrl?: string;
    heroHeading?: string;
    heroSubheading?: string;
    ourStoryImageUrl?: string;
    technicalEdgeImageUrl?: string;
    specifierToolkitImageUrl?: string;
    trustedFirms?: { name: string }[];
    designIdeas?: InspirationItem[];
}

const homePageQuery = groq`*[_type == "homePage"][0] {
  "heroImageUrl": heroImage.asset->url,
  heroHeading,
  heroSubheading,
  "ourStoryImageUrl": ourStoryImage.asset->url,
  "technicalEdgeImageUrl": technicalEdgeImage.asset->url,
  "specifierToolkitImageUrl": specifierToolkitImage.asset->url,
  trustedFirms,
  "designIdeas": designIdeas[]{
    "_key": _key,
    "id": _key,
    title,
    category,
    "image": coalesce(image.asset->url, imageUrl),
    "imageAssetId": image.asset._ref,
    productName,
    productSlug,
    priceTag,
    size
  }
}`;

export async function getHomePageData(range?: 'clay' | 'hybrid'): Promise<HomePageData | null> {
    try {
        const client = getSanityClient(range);
        const data = await client.fetch(homePageQuery, {}, { next: { revalidate: 60 } });
        return data;
    } catch (error) {
        console.error('Error fetching home page data:', error);
        return null;
    }
}

export interface GuideData {
    heroImageUrl?: string;
    spectrumItems: {
        title: string;
        imageUrl: string;
        description: string;
        features: string[];
        bestFor?: string;
        link?: string;
    }[];
    comparisonRows: {
        feature: string;
        wirecut: string;
        pressed: string;
        handmade: string;
    }[];
    glossaryItems: {
        term: string;
        definition: string;
        icon?: any;
    }[];
}

const guideQuery = groq`*[_type == "selectionGuide"][0] {
  "heroImageUrl": heroImage.asset->url,
  "spectrumItems": spectrumItems[]{
    title,
    "imageUrl": image.asset->url,
    description,
    features
  },
  comparisonRows,
  glossaryItems
}`;

export async function getGuideData(): Promise<GuideData | null> {
    try {
        const client = getSanityClient();
        const data = await client.fetch(guideQuery, {}, { next: { revalidate: 60 } });
        return data;
    } catch (error) {
        console.error('Error fetching guide data:', error);
        return null;
    }
}

export interface ArchitectsGuideData {
    heroImageUrl?: string;
}

const architectsGuideQuery = groq`*[_type == "architectsGuide"][0] {
  "heroImageUrl": heroImage.asset->url
}`;

export async function getArchitectsGuideData(range?: 'clay' | 'hybrid'): Promise<ArchitectsGuideData | null> {
    try {
        const client = getSanityClient(range);
        const data = await client.fetch(architectsGuideQuery, {}, { next: { revalidate: 60 } });
        return data;
    } catch (error) {
        console.error('Error fetching architects guide data:', error);
        return null;
    }
}

export interface Resource {
    _id: string;
    title: string;
    description?: string;
    type: string;
    url?: string;
    size?: string;
    _createdAt: string;
}

export async function getResources(range?: 'clay' | 'hybrid'): Promise<Resource[]> {
    try {
        const query = groq`*[_type == "resource"] | order(_createdAt desc) {
            _id,
            title,
            description,
            type,
            "url": file.asset->url,
            size,
            _createdAt
        }`;
        const client = getSanityClient(range);
        const resources = await client.fetch(query, {}, { next: { revalidate: 60 } });
        return resources || [];
    } catch (error) {
        console.error('Error fetching resources:', error);
        return [];
    }
}

export async function getTextures(range?: 'clay' | 'hybrid'): Promise<any[]> {
    try {
        const query = groq`*[_type == "product" && defined(texturePackage.seamlessPreview)] {
            _id,
            title,
            "previewUrl": texturePackage.seamlessPreview.asset->url,
            "downloadUrl": texturePackage.downloadFile.asset->url
        }`;
        const client = getSanityClient(range);
        const textures = await client.fetch(query, {}, { next: { revalidate: 60 } });
        return textures || [];
    } catch (error) {
        console.error('Error fetching textures:', error);
        return [];
    }
}
