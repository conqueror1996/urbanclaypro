import { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { getProducts, getPillarHeroImage, getPillarToolkitImage, getProjectsByCategory } from '@/lib/products';
import PillarPageTemplate from '@/components/PillarPageTemplate';

export const metadata: Metadata = {
    title: "Flexible Brick Tiles | Ultra-Lightweight 3mm Wall Cladding India | UrbanClay",
    description: "Advanced flexible cladding systems offering 3mm ultra-lightweight solutions. Engineered to wrap columns and curved facades with zero structural load and maximum durability. India's most innovative brick veneer.",
    keywords: [
        'flexible brick tiles price india',
        'lightweight brick cladding',
        '3mm clay veneer',
        'bendable brick tiles',
        'curved wall cladding',
        'thin brick tiles india',
        'flexible brick wall tiles',
        'UrbanClay flexible tiles',
        'column cladding brick tiles',
        'ultra thin brick veneer'
    ],
    openGraph: {
        title: 'Flexible Brick Tiles | 3mm Lightweight Wall Cladding India | UrbanClay',
        description: 'Ultra-lightweight 3mm flexible brick tiles for curved facades, columns, and feature walls. Zero structural load. Pan-India delivery.',
        url: 'https://claytile.in/flexible-brick-tiles',
        siteName: 'UrbanClay',
        locale: 'en_IN',
        type: 'website',
        images: [{ url: 'https://claytile.in/images/products/flexible-brick.jpg', width: 1200, height: 630, alt: 'UrbanClay Flexible Brick Tiles — 3mm Lightweight Cladding India' }]
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Flexible Brick Tiles | 3mm Lightweight India | UrbanClay',
        description: 'Ultra-lightweight 3mm flexible brick tiles for curved facades. Pan-India delivery.',
        images: ['https://claytile.in/images/products/flexible-brick.jpg']
    },
    alternates: { canonical: 'https://claytile.in/flexible-brick-tiles' }
};

import { getJournalPosts } from '@/lib/journal';

export default async function FlexibleBrickTilesPillar({
    searchParams,
}: {
    searchParams: Promise<{ range?: string }>;
}) {
    const params = await searchParams;
    if (params.range === 'hybrid') redirect('/products?range=hybrid');
    const [products, heroImage, specifierToolkitImage, projects, allJournals] = await Promise.all([
        getProducts(),
        getPillarHeroImage('flexible-brick-tiles', 'flexible-brick-tile').then(img => img || "/images/premium-terracotta-facade.webp"),
        getPillarToolkitImage('flexible-brick-tiles', 'flexible-brick-tile'),
        getProjectsByCategory('flexible-brick-tiles'),
        getJournalPosts()
    ]);
    const flexProducts = products.filter(p => p.category?.slug === 'flexible-brick-tile' || p.category?.slug === 'flexible-brick-tiles' || p.title.toLowerCase().includes('flexible'));
    const flexJournals = allJournals.slice(0, 3);

    return (
        <PillarPageTemplate
            title="Flexible Brick Tiles"
            subtitle="The Future of Architectural Cladding"
            heroTitleOverride={
                <>
                    Bend the <br className="hidden md:block" /> <span className="text-[var(--terracotta)] italic">Rules</span> of Clay.
                </>
            }
            description="Our newest material innovation: Flexible Brick Tiles. At just 3mm thick, these ultra-lightweight, bendable clay tiles wrap effortlessly around curved walls, circular columns, and complex geometries. Real brick texture, zero structural overhead."
            heroImage={heroImage}
            specifierToolkitImage={specifierToolkitImage}
            keyword="Flexible Brick Tile"
            slug="flexible-brick-tiles"
            products={flexProducts}
            projects={projects}
            journals={flexJournals}
            metrics={[
                { label: "Fire Rating", val: "Class A", detail: "Self-Extinguishing" },
                { label: "Durability", val: "Crack Resistant", detail: "Bends 360°" },
                { label: "HVAC Energy", val: "Low Carbon", detail: "3mm Thin" },
                { label: "Installation", val: "Adhesive Fix", detail: "90% Faster" }
            ]}
            faqs={[
                {
                    q: "What is a flexible brick tile made of?",
                    a: "Flexible brick tiles are made from modified natural clay polymers and mineral powders. This combination creates a material that looks and feels exactly like traditional brick, but maintains elasticity and is incredibly thin."
                },
                {
                    q: "Can I use flexible tiles on a curved column?",
                    a: "Yes! That is their primary advantage. Flexible brick tiles can bend up to 360 degrees without cracking, making them perfect for cladding heavy rounded columns or undulating feature walls."
                },
                {
                    q: "What is the weight compared to standard brick tiles?",
                    a: "At roughly 3-4 kg per square meter, flexible brick tiles weigh nearly 90% less than traditional clay brick cladding. This drastically reduces shipping costs and eliminates the need for heavy-duty structural anchoring."
                }
            ]}
        />
    );
}
