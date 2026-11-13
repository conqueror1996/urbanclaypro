import { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { getProducts, getPillarHeroImage, getPillarToolkitImage, getProjectsByCategory } from '@/lib/products';
import PillarPageTemplate from '@/components/PillarPageTemplate';

export const metadata: Metadata = {
    title: "Terracotta Jali Screen Blocks & Architectural Clay Breeze Blocks India | UrbanClay",
    description: "Premium architectural terracotta jali blocks for natural ventilation, privacy screens, and facade sun breakers. Handcrafted clay breezeway blocks for sustainable passive cooling.",
    keywords: [
        'terracotta jali blocks india',
        'breezeway clay blocks',
        'clay jali screens architectural',
        'sun breaker terracotta screens',
        'terracotta screen blocks',
        'clay ventilation blocks',
        'UrbanClay terracotta jali',
        'jaali design architecture',
        'terracotta breeze blocks price',
        'passive cooling facade india'
    ],
    openGraph: {
        title: 'Terracotta Jali Screen Blocks | Architectural Clay Breeze Blocks India | UrbanClay',
        description: 'Handcrafted terracotta jali blocks for passive cooling, privacy screens, and facade sun shading. Sustainable architecture solution.',
        url: 'https://claytile.in/terracotta-jali',
        siteName: 'UrbanClay',
        locale: 'en_IN',
        type: 'website',
        images: [{ url: 'https://claytile.in/images/products/terracotta-jali.jpg', width: 1200, height: 630, alt: 'UrbanClay Terracotta Jali Blocks — Clay Breeze Screens India' }]
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Terracotta Jali Blocks | Clay Breeze Screens India | UrbanClay',
        description: 'Handcrafted clay jali blocks for passive cooling and architectural screening. Pan-India delivery.',
        images: ['https://claytile.in/images/products/terracotta-jali.jpg']
    },
    alternates: { canonical: 'https://claytile.in/terracotta-jali' }
};

export default async function TerracottaJaliPillar({
    searchParams,
}: {
    searchParams: Promise<{ range?: string }>;
}) {
    const params = await searchParams;
    if (params.range === 'hybrid') redirect('/products?range=hybrid');
    const [products, heroImage, specifierToolkitImage, projects] = await Promise.all([
        getProducts(),
        getPillarHeroImage('terracotta-jaalis', 'terracotta-jali').then(img => img || "/images/products/pressed-texture.jpg"),
        getPillarToolkitImage('terracotta-jaalis', 'terracotta-jali'),
        getProjectsByCategory('terracotta-jaalis'),
    ]);

    // Filter for Jali products - Exclude Cement
    const jaliProducts = products.filter(p => {
        const isJali = p.category?.title?.toLowerCase().includes('jali') ||
            p.tag?.toLowerCase().includes('jali') ||
            p.category?.title?.toLowerCase().includes('jaali') ||
            p.tag?.toLowerCase().includes('jaali');

        const isCement = p.category?.title?.toLowerCase().includes('cement') ||
            p.tag?.toLowerCase().includes('cement') ||
            p.title.toLowerCase().includes('cement');

        return isJali && !isCement;
    });

    return (
        <PillarPageTemplate
            title="India’s Most Engineered Terracotta Screen System"
            subtitle="Designed for architects who refuse site failures."
            description="Timeless terracotta screens that balance light, privacy, and airflow. Our jaalis are handcrafted from natural clay, offering a sustainable and aesthetic solution for facades, balconies, and partitions."
            heroImage={heroImage}
            specifierToolkitImage={specifierToolkitImage}
            keyword="Terracotta Jali"
            slug="terracotta-jali"
            products={jaliProducts}
            projects={projects}
            metrics={[
                { label: "Fire Rating", val: "Fire Resistant (A1)", detail: "Non-Combustible" },
                { label: "Durability", val: "Weather Proof", detail: "Fired @ 1100°C" },
                { label: "HVAC Energy", val: "Natural Cooling", detail: "Passive Airflow" },
                { label: "Installation", val: "Reinforced Fix", detail: "Structural Mesh" }
            ]}
            faqs={[
                {
                    q: "What are the common sizes for Jali?",
                    a: "Standard sizes include 8x8x2 inches, 6x6x2 inches, and various rectangular patterns like 9x4x3 inches."
                },
                {
                    q: "Can these be used for exterior walls?",
                    a: "Yes, our terracotta jaalis are weather-resistant and designed for both interior and exterior applications, particularly for sun-shading and natural ventilation."
                },
                {
                    q: "How are they installed?",
                    a: "They are typically installed using mortar or specialized adhesives, reinforcing the structure with horizontal metal bars if the span is large."
                }
            ]}
        />
    );
}
