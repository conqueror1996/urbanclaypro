
interface FAQ {
    question: string;
    answer: string;
}

export function getCategoryFaqs(category: string, productName?: string, range: 'clay' | 'hybrid' = 'clay'): FAQ[] {
    const name = productName || category;
    const isHybrid = range === 'hybrid';

    const generalFaqs: FAQ[] = isHybrid ? [
        {
            question: `Is the Hybrid ${name} range made of real clay?`,
            answer: `The Hybrid collection is a high-performance engineered system. While it maintains the authentic texture of masonry, it is composed of advanced fiber-reinforced composites and mineral binders to provide superior strength and lower weight compared to traditional heavy clay.`
        },
        {
            question: `What are the benefits of choosing Hybrid ${category}?`,
            answer: `Choosing the Hybrid range offers significant technical advantages: 60% lighter than traditional bricks, zero water absorption issues, rapid adhesive-based installation, and absolute color consistency across large-scale architectural projects.`
        },
        {
            question: `Does UrbanClay provide installation support for Hybrid products?`,
            answer: `Yes, we provide comprehensive technical drawings, adhesive specifications, and site supervision for all Hybrid ${category} installations across India, ensuring your facade remains pristine for decades.`
        }
    ] : [
        {
            question: `Do you deliver ${category} across India?`,
            answer: `Yes, UrbanClay is a leading manufacturer and exporter providing pan-India delivery for all our ${category} products. We serve major construction hubs including Mumbai, Delhi, Bangalore, Pune, Hyderabad, and Chennai with secure logistics.`
        },
        {
            question: `Can I get a sample of ${name}?`,
            answer: `Absolutely! We offer sample kits for our premium ${category} range, including Facing Bricks, Cladding Tiles, and Clay Pavers. Order directly through the website to check the texture and color consistency before placing a bulk order.`
        },
        {
            question: `Why choose UrbanClay for ${category}?`,
            answer: `UrbanClay is India's trusted brand for sustainable, low-efflorescence architectural terracotta. Our ${category} products are precision wire-cut or hand-molded, complying with international quality standards, and are the first choice for eco-conscious architects.`
        }
    ];

    const categorySpecific: Record<string, FAQ[]> = {
        'terracotta-jaali': [
            {
                question: isHybrid ? "Are Hybrid jaalis weather resistant?" : "Are terracotta jaalis durable for exterior use?",
                answer: isHybrid 
                    ? "Our Hybrid Jaali systems are ultra-stabilized against UV and monsoon cycles, making them the most durable screen option for high-rise facades in India."
                    : "Yes, our terracotta jaalis are high-fired at 1000°C+, making them weather-resistant and ideal for exterior facades, partition walls, and passive cooling screens in tropical Indian climates."
            },
            {
                question: "How do I install jaali blocks?",
                answer: "Jaali blocks are installed using high-grade adhesive or cement mortar. For heights above 8 feet, we recommend internal reinforcement using SS rods. We provide detailed installation specifications for architects and architects."
            }
        ],
        'exposed-bricks': [
            {
                question: isHybrid ? "How is Hybrid brick different from traditional wirecut?" : "What is the benefit of wirecut bricks over normal bricks?",
                answer: isHybrid 
                    ? "Hybrid bricks are engineered for weight-sensitive applications. They offer the exact visual profile of wirecut bricks but at a fraction of the weight, eliminating the need for heavy structural support."
                    : "Wirecut bricks offer superior compressive strength, sharp edges for modern aesthetics, and significantly lower efflorescence (white salt deposits) compared to traditional table-molded bricks."
            }
        ],
        'flexible-brick-tiles': [
             {
                question: "Can Hybrid flexible tiles be used on curved surfaces?",
                answer: "Yes, the defining feature of our Hybrid Flexible series is its elasticity. It can easily wrap around pillars, curved balconies, and organic architectural shapes without cracking."
            }
        ]
    };

    const slug = category.toLowerCase().replace(/ /g, '-');
    return [...(categorySpecific[slug] || []), ...generalFaqs];
}
