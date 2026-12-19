import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { getSanityWriteClient } from '@/sanity/lib/write-client';
import crypto from 'crypto';
import { isValidAdminToken } from '@/lib/auth-constants';


export async function GET(req: NextRequest) {
    // 1. Auth Check
    const token = req.cookies.get('uc_admin_token')?.value;
    if (!isValidAdminToken(token)) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const intent = searchParams.get('intent');
    const range = (searchParams.get('range') as 'clay' | 'hybrid') || 'clay';
    const client = getSanityWriteClient(range);

    if (intent === 'cities') {
        const cities = await client.fetch(`*[_type == "cityPage"] | order(name asc) { 
            _id, 
            name,
            "slug": slug.current,
            region, 
            metaTitle, 
            metaDescription, 
            richContent,
            areasServed
         }`);
        return NextResponse.json(cities);
    }

    if (intent === 'categories') {
        const categories = await client.fetch(`*[_type == "category" && (count(*[_type == "product" && references(^._id)]) > 0 || !(_id match "imported-cat-*"))] | order(title asc) { title }`);
        return NextResponse.json(categories.map((c: any) => c.title));
    }

    if (intent === 'categories_full') {
        const categories = await client.fetch(`*[_type == "category" && (count(*[_type == "product" && references(^._id)]) > 0 || !(_id match "imported-cat-*"))] | order(displayOrder asc, title asc) { 
            _id, 
            title, 
            description, 
            displayOrder,
            bottomContent,
            "imageUrl": image.asset->url,
            "pillarHeroImageUrl": pillarHeroImage.asset->url,
            "specifierToolkitImageUrl": specifierToolkitImage.asset->url
        }`);
        return NextResponse.json(categories);
    }

    if (intent === 'design_ideas') {
        const doc = await client.fetch(`*[_type == "homePage"][0] {
            _id,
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
        }`);
        const cfg = client.config();
        return NextResponse.json({
            success: true,
            range,
            projectId: cfg.projectId,
            dataset: cfg.dataset,
            items: Array.isArray(doc?.designIdeas) ? doc.designIdeas : [],
        });
    }

    return NextResponse.json({ error: 'Invalid Intent' }, { status: 400 });
}

export async function POST(req: NextRequest) {
    // 1. Auth Check
    const token = req.cookies.get('uc_admin_token')?.value;
    if (!isValidAdminToken(token)) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
        const body = await req.json();
        const { action, data, range = 'clay' } = body;
        const client = getSanityWriteClient(range as 'clay' | 'hybrid');
        console.log(`[API/MANAGE] Action: ${action} | Range: ${range}`, data);

        // ==========================================
        // PRODUCTS
        // ==========================================

        if (action === 'create_category') {
            const { title, description, displayOrder, imageAssetId, pillarHeroImageAssetId, specifierToolkitImageAssetId, bottomContent } = data;
            const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 96);

            const doc: any = {
                _type: 'category',
                title,
                slug: { current: slug, _type: 'slug' },
                description: description || '',
                displayOrder: displayOrder || 0,
                bottomContent: bottomContent || ''
            };

            if (imageAssetId) {
                doc.image = { _type: 'image', asset: { _type: 'reference', _ref: imageAssetId } };
            }
            if (pillarHeroImageAssetId) {
                doc.pillarHeroImage = { _type: 'image', asset: { _type: 'reference', _ref: pillarHeroImageAssetId } };
            }
            if (specifierToolkitImageAssetId) {
                doc.specifierToolkitImage = { _type: 'image', asset: { _type: 'reference', _ref: specifierToolkitImageAssetId } };
            }

            const result = await client.create(doc);
            return NextResponse.json({ success: true, category: result });
        }

        if (action === 'update_category') {
            const { _id, title, description, displayOrder, imageAssetId, pillarHeroImageAssetId, specifierToolkitImageAssetId, bottomContent } = data;

            const patch: any = { title, description, displayOrder, bottomContent };
            if (imageAssetId) {
                patch.image = { _type: 'image', asset: { _type: 'reference', _ref: imageAssetId } };
            }
            if (pillarHeroImageAssetId) {
                patch.pillarHeroImage = { _type: 'image', asset: { _type: 'reference', _ref: pillarHeroImageAssetId } };
            }
            if (specifierToolkitImageAssetId) {
                patch.specifierToolkitImage = { _type: 'image', asset: { _type: 'reference', _ref: specifierToolkitImageAssetId } };
            }

            await client.patch(_id).set(patch).commit();
            return NextResponse.json({ success: true });
        }

        if (action === 'create_product') {
            const { title, category } = data;
            const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 96);

            // 1. Resolve Category Reference
            // specific query to find category by title
            const catQuery = `*[_type == "category" && title == $title][0]._id`;
            let catId = await client.fetch(catQuery, { title: category });

            if (!catId) {
                // Create if not exists (auto-seed categories)
                const newCat = await client.create({
                    _type: 'category',
                    title: category,
                    slug: { _type: 'slug', current: category.toLowerCase().replace(/[^a-z0-9]+/g, '-') }
                });
                catId = newCat._id;
            }

            // AUTO-GENERATE CONTENT (AI Logic)
            // Use local mock Product object for generator
            const mockProduct: any = { title, tag: category };
            const { generateArtisticDescription } = await import('@/lib/catalogue-content');
            const autoDescription = generateArtisticDescription(mockProduct);

            const metaTitle = `${title} - Premium ${category} | Urban Clay`;
            const metaDescription = `${autoDescription} Available in Mumbai, Bangalore, and across India.`;

            const doc = {
                _type: 'product',
                title,
                tag: category, 
                range: range, // Explicitly tag range (clay or hybrid)
                category: { _type: 'reference', _ref: catId }, 
                slug: { current: slug, _type: 'slug' },
                description: autoDescription, 
                priceRange: 'On Request',
                variants: [],
                images: [],
                seo: {
                    metaTitle,
                    metaDescription,
                    keywords: [title, category, range === 'hybrid' ? 'Hybrid' : 'Terracotta', 'Architecture']
                }
            };

            const result = await client.create(doc);
            try { revalidatePath('/dashboard/products'); } catch (e) {}
            return NextResponse.json({ success: true, product: result });
        }

        if (action === 'update_product') {
            const { _id, ...fields } = data;

            // If tag is being updated, sync the category reference
            if (fields.tag) {
                const catQuery = `*[_type == "category" && title == $title][0]._id`;
                let catId = await client.fetch(catQuery, { title: fields.tag });
                if (!catId) {
                    const newCat = await client.create({
                        _type: 'category',
                        title: fields.tag,
                        slug: { _type: 'slug', current: fields.tag.toLowerCase().replace(/[^a-z0-9]+/g, '-') }
                    });
                    catId = newCat._id;
                }
                fields.category = { _type: 'reference', _ref: catId };
            }

            // Clean up undefined fields
            Object.keys(fields).forEach(key => fields[key] === undefined && delete fields[key]);

            await client.patch(_id).set(fields).commit();
            try { revalidatePath('/dashboard/products'); } catch (e) {}
            try { revalidatePath('/products'); } catch (e) {}
            return NextResponse.json({ success: true });
        }

        const sanitizeVariantSpecs = (
            existing: Record<string, string> | undefined,
            incoming: Record<string, string | undefined> | undefined
        ) => {
            const merged: Record<string, string> = { ...(existing || {}) };
            if (incoming) {
                for (const key of ['dimensions', 'thickness', 'weight', 'innerCurve']) {
                    if (key in incoming) {
                        const val = typeof incoming[key] === 'string' ? incoming[key]!.trim() : '';
                        if (val) merged[key] = val;
                        else delete merged[key];
                    }
                }
            }
            return Object.keys(merged).length > 0 ? merged : undefined;
        };

        if (action === 'add_variant') {
            const { productId, name, family, imageAssetId, galleryAssetIds, variantSpecs } = data;
            const cleanedSpecs = sanitizeVariantSpecs(undefined, variantSpecs);

            const newVariant = {
                _key: crypto.randomUUID(),
                name,
                family: family || undefined,
                ...(cleanedSpecs ? { variantSpecs: cleanedSpecs } : {}),
                image: imageAssetId ? {
                    _type: 'image',
                    asset: { _type: 'reference', _ref: imageAssetId }
                } : undefined,
                gallery: galleryAssetIds ? galleryAssetIds.map((id: string) => ({
                    _type: 'image',
                    _key: crypto.randomUUID(),
                    asset: { _type: 'reference', _ref: id }
                })) : []
            };

            // Add to root variants
            await client.patch(productId)
                .setIfMissing({ variants: [] })
                .append('variants', [newVariant])
                .commit();

            try {
                revalidatePath('/dashboard/products');
                revalidatePath('/dashboard/modern-products');
                revalidatePath('/products');
            } catch (e) {}
            return NextResponse.json({ success: true });
        }

        if (action === 'update_variant') {
            const { productId, variantKey, data: variantData } = data;
            const { name, family, badge, imageAssetId, galleryAssetIds, variantSpecs } = variantData;

            // Preserve existing metadata (slug, color, seo, image alt, innerCurve)
            const existing = await client.fetch(
                `*[_id == $productId][0].variants[_key == $variantKey][0]`,
                { productId, variantKey }
            ) || {};

            const mergedSpecs = sanitizeVariantSpecs(existing.variantSpecs, variantSpecs);

            const variantUpdate: Record<string, unknown> = {
                ...existing,
                _key: variantKey,
                _type: existing._type || 'object',
                name,
                family: family || undefined,
                badge: badge || undefined,
                image: imageAssetId ? {
                    ...(existing.image || {}),
                    _type: 'image',
                    asset: { _type: 'reference', _ref: imageAssetId }
                } : undefined,
                gallery: galleryAssetIds ? galleryAssetIds.map((id: string) => ({
                    _type: 'image',
                    _key: crypto.randomUUID(),
                    asset: { _type: 'reference', _ref: id }
                })) : []
            };

            if (mergedSpecs) {
                variantUpdate.variantSpecs = mergedSpecs;
            } else {
                delete variantUpdate.variantSpecs;
            }

            await client.patch(productId)
                .insert('replace', `variants[_key=="${variantKey}"]`, [variantUpdate])
                .commit();

            try {
                revalidatePath('/dashboard/products');
                revalidatePath('/dashboard/modern-products');
                revalidatePath('/products');
            } catch (e) {}
            return NextResponse.json({ success: true });
        }

        if (action === 'delete_variant') {
            const { productId, variantKey } = data;

            // Remove the variant from the variants array
            await client.patch(productId)
                .unset([`variants[_key=="${variantKey}"]`])
                .commit();

            try { revalidatePath('/dashboard/products'); } catch (e) {}
            try { revalidatePath('/products'); } catch (e) {}
            return NextResponse.json({ success: true });
        }

        // ==========================================
        // PROJECTS
        // ==========================================

        if (action === 'create_project') {
            const { title, location, type } = data;
            const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 96);
            const doc = {
                _type: 'project',
                title,
                location,
                type,
                slug: { current: slug, _type: 'slug' },
                description: '',
                gallery: []
            };
            const result = await client.create(doc);
            try { revalidatePath('/dashboard/projects'); } catch (e) {}
            return NextResponse.json({ success: true, project: result });
        }

        if (action === 'update_project') {
            const { _id, ...fields } = data;
            Object.keys(fields).forEach(key => fields[key] === undefined && delete fields[key]);

            await client.patch(_id).set(fields).commit();
            try { revalidatePath('/dashboard/projects'); } catch (e) {}
            try { revalidatePath('/projects'); } catch (e) {}
            return NextResponse.json({ success: true });
        }

        if (action === 'add_project_gallery_image') {
            const { _id, assetId } = data;
            if (!_id || !assetId) throw new Error("Missing ID or Asset");

            await client.patch(_id)
                .setIfMissing({ gallery: [] })
                .append('gallery', [{
                    _type: 'image',
                    asset: { _type: 'reference', _ref: assetId },
                    _key: crypto.randomUUID()
                }])
                .commit();

            try { revalidatePath('/dashboard/projects'); } catch (e) {}
            return NextResponse.json({ success: true });
        }

        if (action === 'remove_project_gallery_image') {
            const { _id, imageUrl } = data;
            if (!_id || !imageUrl) throw new Error("Missing ID or Image URL");

            // We need to find the element in the array that matches this URL.
            // Since we can't easily query "which element has this URL" inside a patch operation directly without a query first...
            // We'll trust the client to maybe provide the index? No, race conditions.
            // Robust way: Fetch the doc, find the key, then unset.

            const doc = await client.fetch(`*[_id == $_id][0] { gallery[]{_key, asset->{url}} }`, { _id });
            if (!doc || !doc.gallery) return NextResponse.json({ success: true }); // Already gone?

            const itemToRemove = doc.gallery.find((g: any) => g.asset?.url === imageUrl);

            if (itemToRemove && itemToRemove._key) {
                await client.patch(_id)
                    .unset([`gallery[_key=="${itemToRemove._key}"]`])
                    .commit();
            }

            try { revalidatePath('/dashboard/projects'); } catch (e) {}
            return NextResponse.json({ success: true });
        }

        // ==========================================
        // RESOURCES
        // ==========================================

        if (action === 'create_resource') {
            const { title, type, description } = data;
            const doc = {
                _type: 'resource',
                title,
                type,
                description: description || '',
            };
            const result = await client.create(doc);
            try { revalidatePath('/dashboard/resources'); } catch (e) {}
            return NextResponse.json({ success: true, resource: result });
        }

        if (action === 'update_resource') {
            const { _id, ...fields } = data;

            // Handle file upload specifically if present (though usually handled by separate upload + link)
            // If fields contains 'fileAssetId', we need to link it.
            if (fields.fileAssetId) {
                fields.file = { _type: 'file', asset: { _type: 'reference', _ref: fields.fileAssetId } };
                delete fields.fileAssetId;
            }

            Object.keys(fields).forEach(key => fields[key] === undefined && delete fields[key]);

            await client.patch(_id).set(fields).commit();
            try { revalidatePath('/dashboard/resources'); } catch (e) {}
            try { revalidatePath('/resources'); } catch (e) {} // Revalidate public page
            return NextResponse.json({ success: true });
        }

        if (action === 'delete_document') {
            const { id } = data;
            await client.delete(id);
            try { revalidatePath('/dashboard/products'); } catch (e) {}
            try { revalidatePath('/products'); } catch (e) {}
            return NextResponse.json({ success: true });
        }

        if (action === 'update_city') {
            const { _id, ...fields } = data;
            // Clean up undefined fields
            Object.keys(fields).forEach(key => fields[key] === undefined && delete fields[key]);

            await client.patch(_id).set(fields).commit();
            try { revalidatePath('/dashboard/seo/city-manager'); } catch (e) {}
            // Revalidate the specific city page (we don't know the slug here easily without fetch, but we can try generic)
            return NextResponse.json({ success: true });
        }

        if (action === 'update_design_ideas') {
            const rawItems: Array<Record<string, unknown>> = Array.isArray(data?.items) ? data.items : [];
            const sanitizedIdeas = rawItems.map((item) => {
                const key = String(item._key || item.id || crypto.randomUUID());
                const base: Record<string, unknown> = {
                    _key: key,
                    _type: 'designIdeaItem',
                    title: String(item.title || 'Architectural Space').trim(),
                    category: String(item.category || 'Exterior').trim(),
                    productName: String(item.productName || '').trim(),
                    productSlug: String(item.productSlug || 'products').trim(),
                    priceTag: String(item.priceTag || '').trim(),
                    size: item.size === 'large' ? 'large' : 'medium',
                };
                if (item.imageAssetId) {
                    base.image = {
                        _type: 'image',
                        asset: { _type: 'reference', _ref: String(item.imageAssetId) },
                    };
                } else if (item.image) {
                    base.imageUrl = String(item.image);
                }
                return base;
            });

            const existingHome = await client.fetch(`*[_type == "homePage"][0] { _id }`);
            if (!existingHome?._id) {
                await client.create({
                    _type: 'homePage',
                    title: range === 'hybrid' ? 'Stone Series Home Page' : 'Main Home Page',
                    designIdeas: sanitizedIdeas,
                });
            } else {
                await client.patch(existingHome._id).set({ designIdeas: sanitizedIdeas }).commit();
            }

            try {
                revalidatePath('/');
                revalidatePath('/dashboard/content');
                revalidatePath('/dashboard/design-ideas');
            } catch (e) {}

            const updated = await client.fetch(`*[_type == "homePage"][0] {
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
            }`);
            const cfg = client.config();
            return NextResponse.json({
                success: true,
                range,
                projectId: cfg.projectId,
                dataset: cfg.dataset,
                items: Array.isArray(updated?.designIdeas) ? updated.designIdeas : [],
            });
        }

        return NextResponse.json({ error: 'Invalid Action' }, { status: 400 });

    } catch (error: unknown) {
        const message = error instanceof Error ? error.message : String(error);
        console.error("Manage API Error:", error);
        return NextResponse.json({ 
            error: 'Server Error', 
            message,
            details: error instanceof Error ? error.stack : undefined 
        }, { status: 500 });
    }
}
