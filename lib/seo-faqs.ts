export interface FAQ {
    question: string;
    answer: string;
}

export type HomepageFaqItem = FAQ;

export const CLASSIC_HOMEPAGE_FAQS: HomepageFaqItem[] = [
    {
        question: 'Does clay brick cladding really cost less than exterior paint over 10 years?',
        answer: 'Yes. Exterior paint requires repainting every 5 years (₹2,500 initial plus ₹5,000 in repaints for 100 sqft = ₹7,500 over 10 years, ongoing). Wirecut clay brick cladding (₹45–₹95/sqft, ~₹7,000 per 100 sqft) is kiln-fired at 1000–1200°C and requires zero repainting over a 50+ year lifespan.'
    },
    {
        question: 'Can UrbanClay flexible brick tiles be installed over existing plastered or painted walls?',
        answer: 'Yes. Flexible brick tiles are 3mm thick and weigh 6–8 kg/m² (90% lighter than full brick). They bond directly onto cured cement plaster, concrete, brick, drywall, or tile using polymer-modified C2TE tile adhesive — and wrap around circular columns down to 30cm radius without structural reinforcement.'
    },
    {
        question: 'What types of terracotta tiles and exposed bricks does UrbanClay offer?',
        answer: 'UrbanClay Clay Series supplies five core systems: Wirecut Exposed Bricks (₹45–₹95/sqft), 3mm Flexible Brick Tiles (₹85–₹150/sqft), Handmade Clay Brick Tiles (₹120–₹220/sqft), Terracotta Jali Breeze Blocks (₹180–₹450/sqft), and Ventilated Terracotta Rainscreen Panels (₹350–₹800/sqft).'
    },
    {
        question: 'How do you prevent white efflorescence in exposed terracotta facades?',
        answer: 'UrbanClay uses washed, low-alkali clay fired at 1000–1200°C to eliminate soluble salts before dispatch. Combined with proper polymer adhesive and breathable water-repellent sealing after installation, facades remain virtually efflorescence-free through heavy Indian monsoons.'
    },
    {
        question: 'Are terracotta tiles and jalis effective in hot cities like Delhi, Hyderabad, and Ahmedabad?',
        answer: 'Yes. Kiln-fired clay provides high thermal mass and low thermal conductivity (0.5–0.8 W/m·K), buffering heat transfer. Ventilated terracotta jalis and rainscreen panels lower indoor temperatures by 4–7°C and cut HVAC cooling loads by up to 20–30%.'
    },
    {
        question: 'How fast does UrbanClay deliver samples and bulk orders across India?',
        answer: 'Free physical sample boxes (up to 5 samples) ship within 24–48 hours pan-India. Bulk deliveries reach Mumbai and Pune within 1–2 days, and Bengaluru, Hyderabad, Chennai, Delhi NCR, Ahmedabad, Goa, and Kolkata within 2–5 working days.'
    }
];

export const HYBRID_HOMEPAGE_FAQS: HomepageFaqItem[] = [
    {
        question: 'How is Cultured Stone different from natural quarried stone in India?',
        answer: 'Cultured stone is factory-cast concrete composite reinforced with mineral aggregates and integral iron oxide pigments. It replicates natural fieldstone and ledgestone while weighing 60% less (45–55 kg/m² vs 110+ kg/m²), costing 40–60% less (₹110–₹160/sqft vs ₹250–₹2000/sqft), and requiring zero periodic sealing.'
    },
    {
        question: 'What engineered stone cladding products are in UrbanClay Stone Series?',
        answer: 'Stone Series comprises four specialized lines: Cultured Stone Fieldstone Panels (₹110–₹160/sqft), EarthCast Concrete Brick Tiles (₹85–₹130/sqft), Flexible Sheet Stone Veneer (8–12mm, ₹95–₹140/sqft), and Rope Weave 3D Panels (₹140–₹180/sqft).'
    },
    {
        question: 'Can engineered stone cladding withstand Mumbai, Goa, and Chennai coastal weather?',
        answer: 'Yes. Stone Series panels are tested to 500-hour ASTM B117 coastal salt spray resistance, 50+ freeze-thaw cycles, <10% water absorption, and ≥17–20 MPa compressive strength. Integral iron oxide mineral pigments ensure UV-stable colour permanence for 25+ years.'
    },
    {
        question: 'Can Flexible Sheet Stone wrap curved walls, pillars, and exterior soffits?',
        answer: 'Yes. UrbanClay Flexible Sheet Stone is 8–12mm thin, backed by high-tensile fiberglass mesh, and weighs only 12–18 kg/m². It bends around circular columns and curved walls with radii as tight as 50cm using C2TE polymer adhesive.'
    },
    {
        question: 'What is the 10-year cost comparison between Cultured Stone, ACP, and Natural Stone?',
        answer: 'Over 10 years on a 100 sqft exterior wall in India, Natural Stone totals ~₹45,000 including periodic sealing, and ACP totals ~₹25,000 with cleaning and panel fading. UrbanClay Cultured Stone totals ₹11,000–₹13,000 installed once with zero ongoing maintenance.'
    },
    {
        question: 'Does UrbanClay support architects and developers on commercial IT parks and high-rise projects?',
        answer: 'Yes. UrbanClay provides free architect sample kits, CAD section details, substrate load recommendations (mechanical anchor specs above G+4), bulk developer pricing, and direct dispatch across Mumbai, Pune, Bengaluru, Hyderabad, Delhi NCR, Chennai, Ahmedabad, Kolkata, and Goa.'
    }
];

export function getCategoryFaqs(category: string, productName?: string, range: 'clay' | 'hybrid' = 'clay'): FAQ[] {
    const name = productName || category;
    const isHybrid = range === 'hybrid';

    const generalFaqs: FAQ[] = isHybrid ? [
        {
            question: `What material is UrbanClay ${name} made from?`,
            answer: `UrbanClay Stone Series ${name} panels are factory-cast from Portland cement composite, graded mineral aggregates, and integral iron oxide pigments. Designed specifically for contemporary facades, they replicate natural stone or architectural brick at 60% less weight with zero efflorescence.`
        },
        {
            question: `What is the price and weight of ${name} in India?`,
            answer: `UrbanClay Stone Series stone panels range from ₹85 to ₹180/sqft depending on texture and relief depth (Cultured Stone ₹110–₹160, EarthCast Brick ₹85–₹130, Flexible Sheet ₹95–₹140, Rope Weave ₹140–₹180). Weight ranges from 12–18 kg/m² for Flexible Sheets up to 45–60 kg/m² for relief panels.`
        },
        {
            question: `Is ${name} weatherproof for coastal and monsoon climates in India?`,
            answer: `Yes. Panels pass 500-hour ASTM B117 coastal salt-spray testing, 50+ freeze-thaw cycles, and <10% water absorption (<8% on EarthCast). Integral mineral oxide pigments provide 25+ years of UV-stable colour permanence across Mumbai, Goa, Chennai, Bengaluru, Hyderabad, and Delhi NCR.`
        },
        {
            question: `Can I order free samples of ${name} before bulk ordering?`,
            answer: `Yes. Architects, developers, and builders can request free physical sample kits shipped pan-India within 24–48 hours along with CAD details and substrate installation specs.`
        }
    ] : [
        {
            question: `Do you deliver ${category} across India?`,
            answer: `Yes, UrbanClay provides pan-India delivery for all our ${category} products, serving Mumbai, Pune, Delhi NCR, Bengaluru, Hyderabad, Chennai, Ahmedabad, Kolkata, Goa, and Tier-2 hubs within 1–5 working days.`
        },
        {
            question: `Can I order free physical samples of ${name}?`,
            answer: `Yes! You can order up to 5 free samples from our architectural collection to verify clay firing tone, texture, and bond in your site lighting before placing a project order.`
        },
        {
            question: `Why specify UrbanClay for ${category}?`,
            answer: `UrbanClay supplies low-efflorescence architectural clay fired at 1000–1200°C for permanent UV colour, <6–8% water absorption, Class A1 fire safety, and zero exterior repainting for 50+ years.`
        }
    ];

    const categorySpecific: Record<string, FAQ[]> = {
        'cultured-stone': [
            {
                question: 'How is Cultured Stone different from quarried natural stone?',
                answer: 'Cultured Stone weighs 45–55 kg/m² (60% lighter than quarried stone), has calibrated ±1mm flat backs for fast mortar-bed laying, costs 40–60% less installed, and never needs chemical sealing.'
            }
        ],
        'concrete-brick-tile': [
            {
                question: 'Does EarthCast Concrete Brick Tile suffer from white salt efflorescence?',
                answer: 'No. EarthCast is precision-cast from dense cementitious mineral composite with <8% absorption and ≥20 MPa compressive strength, eliminating soluble clay salt efflorescence completely.'
            }
        ],
        'flexible-sheet': [
            {
                question: 'Can Flexible Sheet Stone wrap circular columns and arches?',
                answer: 'Yes. Backed by high-tensile fiberglass mesh at just 8–12mm thickness (12–18 kg/m²), Flexible Sheet wraps curved walls and columns down to a 50cm radius using flexible C2TE polymer adhesive.'
            }
        ],
        'rope-weave': [
            {
                question: 'Where are Rope Weave 3D panels used?',
                answer: 'Rope Weave 300×300mm modular relief panels (30–40mm deep) are engineered for hotel lobbies, executive boardrooms, retail flagships, and architectural feature walls with grazing LED illumination.'
            }
        ],
        'terracotta-jaali': [
            {
                question: 'Are terracotta jaalis durable for exterior facades?',
                answer: 'Yes, our terracotta jaalis are kiln-fired at 1000°C+, making them weather-resistant and ideal for exterior facades, boundary privacy screens, and passive cooling (lowering indoor heat by 4–7°C).'
            },
            {
                question: 'How do I install terracotta jaali blocks?',
                answer: 'Jaali blocks are installed within an RCC or MS angle frame using polymer-modified cement mortar, with internal SS threaded rod reinforcement recommended for spans above 8 feet.'
            }
        ],
        'exposed-bricks': [
            {
                question: 'What is the benefit of wirecut bricks over local country bricks?',
                answer: 'Wirecut exposed bricks offer 15–25 N/mm² compressive strength, ±1mm crisp edges, low water absorption (<6–8%), and washed low-alkali clay to eliminate patchy white efflorescence.'
            }
        ],
        'flexible-brick-tiles': [
            {
                question: 'Can 3mm flexible clay brick tiles wrap curved columns?',
                answer: 'Yes. At 3mm thickness and 6–8 kg/m² weight, Flexible Brick Tiles conform cleanly around cylindrical columns (down to 30cm radius), curved facades, and soffits over plastered concrete or drywall.'
            }
        ]
    };

    const slug = category.toLowerCase().replace(/\s+/g, '-');
    return [...(categorySpecific[slug] || []), ...generalFaqs];
}
