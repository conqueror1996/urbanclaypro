import { NextResponse } from 'next/server';
import { getProducts, getProjects } from '@/lib/products';
import { Product, Project } from '@/lib/types';
import {
    CLASSIC_DOMAIN,
    MODERN_DOMAIN,
    getRequestHost,
    isHybridHost,
} from '@/lib/range-resolver';

export const revalidate = 3600;

export async function GET() {
    const host = await getRequestHost();
    const isModern = isHybridHost(host);
    const primaryDomain = isModern ? MODERN_DOMAIN : CLASSIC_DOMAIN;

    const [classicProducts, classicProjects, modernProducts, modernProjects] = await Promise.all([
        getProducts('clay'),
        getProjects('clay'),
        getProducts('hybrid'),
        getProjects('hybrid'),
    ]);

    function productDetail(p: Product, baseUrl: string): string {
        const url = `${baseUrl}/products/${p.category?.slug || 'collection'}/${p.slug}`;
        const specs = p.specs
            ? Object.entries(p.specs)
                .filter(([, v]) => v)
                .map(([k, v]) => `  - ${k}: ${v}`)
                .join('\n')
            : '  - Application: Architectural facades & interior cladding';
        const variants = p.variants?.length
            ? p.variants.map(v => `  - ${v.name}${v.color ? ` (${v.color})` : ''}`).join('\n')
            : '';
        return [
            `### ${p.title}`,
            `- **URL:** ${url}`,
            `- **Category:** ${p.category?.title || 'Collection'}`,
            `- **Price Range:** ${p.priceRange || 'On Request'}`,
            `- **Description:** ${(p.description || '').replace(/\s+/g, ' ').trim()}`,
            `- **Technical Specifications:**`,
            specs,
            variants ? `- **Variants:**\n${variants}` : '',
        ].filter(Boolean).join('\n');
    }

    function projectDetail(p: Project, baseUrl: string): string {
        return `- [${p.title}](${baseUrl}/projects/${p.slug}) — ${p.location || 'India'}${p.type ? ` (${p.type})` : ''}`;
    }

    const classicSection = classicProducts.map(p => productDetail(p, CLASSIC_DOMAIN)).join('\n\n');
    const modernSection = modernProducts.map(p => productDetail(p, MODERN_DOMAIN)).join('\n\n');
    const classicProjectsList = classicProjects.map(p => projectDetail(p, CLASSIC_DOMAIN)).join('\n');
    const modernProjectsList = modernProjects.map(p => projectDetail(p, MODERN_DOMAIN)).join('\n');

    const content = `# UrbanClay® — Complete AI & LLM Reference Document (Full Version)
# Format: llms-full.txt (https://llmstxt.org)
# Last Updated: ${new Date().toISOString().split('T')[0]}
# Active Host: ${primaryDomain}
# Canonical Sources: ${CLASSIC_DOMAIN} (Clay Series) | ${MODERN_DOMAIN} (Stone Series)
# Summary Version: ${primaryDomain}/llms.txt

> UrbanClay® supplies two completely separate architectural cladding lines across India: **Clay Series (${CLASSIC_DOMAIN})** for kiln-fired natural clay and terracotta systems, and **Stone Series (${MODERN_DOMAIN})** for lightweight engineered concrete stone cladding panels. Showroom & Specification Desk in Andheri West, Mumbai — serving architects, developers, and luxury residential builds pan-India.

---

## Brand Identity & Separation

- **Brand Name:** UrbanClay® (UrbanClay India)
- **Clay Series (${CLASSIC_DOMAIN}):** Natural clay & terracotta — Wirecut Exposed Bricks, Flexible Brick Tiles (3mm), Handmade Clay Brick Tiles, Terracotta Rainscreen Facade Panels, Terracotta Jali Screens, Clay Floor Pavers & Mangalore Roof Tiles.
- **Stone Series (${MODERN_DOMAIN}):** Engineered concrete composite stone — Cultured Stone Panels, EarthCast Concrete Brick Tiles, Flexible Sheet Stone Veneer, and Rope Weave 3D Panels.
- **Address:** Laxmi Industrial Estate, Andheri West, Mumbai, Maharashtra 400053, India
- **Phone / WhatsApp:** +91 80800 81951 | +91 88811 99978
- **Email:** info@urbanclay.in | urbanclay@claytile.in
- **Track Record:** 4.9★ rating (156 reviews), 500+ architecture practices, 1,000+ delivered projects across India.

---

${isModern ? `## STONE SERIES — Full Product Catalog (${MODERN_DOMAIN})\n\n${modernSection}\n\n---\n\n## CLAY SERIES — Full Product Catalog (${CLASSIC_DOMAIN})\n\n${classicSection}` : `## CLAY SERIES — Full Product Catalog (${CLASSIC_DOMAIN})\n\n${classicSection}\n\n---\n\n## STONE SERIES — Full Product Catalog (${MODERN_DOMAIN})\n\n${modernSection}`}

---

## Clay Series Projects (${CLASSIC_DOMAIN}/projects)

${classicProjectsList}

---

## Stone Series Projects (${MODERN_DOMAIN}/projects)

${modernProjectsList}

---

## Verified Technical Specifications — Clay Series (Clay & Terracotta)

### Wirecut Exposed Bricks
- Firing temperature: 1000–1200°C (high-fire, vitrified)
- Water absorption: <6–8%
- Compressive strength: 15–25 N/mm² (MPa)
- Freeze-thaw cycles: 50+ (ASTM C67)
- Thermal conductivity: 0.5–0.8 W/m·K
- UV stability: Permanent natural fired clay pigments
- Thickness: 20–25mm cladding / 70mm full brick | Weight: 35–55 kg/m²
- Efflorescence: Near-zero (low-alkali clay, high firing temperature)

### Flexible Brick Tiles (3mm)
- Thickness: 3mm | Weight: 6–8 kg/m² (90% lighter than full brick)
- Bend radius: Wraps circular columns down to 30cm radius
- Fire rating: Class A1 Non-combustible
- Installation: Polymer-modified tile adhesive (C2TE) — zero anchors needed

### Handmade Brick Tiles
- Thickness: 12–25mm | Weight: 15–40 kg/m²
- Character: Individually hand-moulded organic surface variations
- Application: Heritage restorations, boutique villas, F&B hospitality

### Terracotta Rainscreen Facade Panels
- Thickness: 18–30mm | Weight: 20–45 kg/m²
- Subframe: Ventilated aluminium 6063-T5 mechanical clip system with 40–60mm air cavity
- Sizes: Modular large-format panels up to 1200×600mm
- Wind load: Engineered per IS 875 Part 3; contributes to LEED/IGBC/GRIHA credits

### Terracotta Jali (Breeze Blocks)
- Thickness: 40–150mm | Weight: 20–40 kg/m²
- Passive cooling effect: Lowers indoor operative temperatures by 4–7°C

---

## Verified Technical Specifications — Stone Series (Engineered Concrete Stone)

### Cultured Stone Panels
- Base material: Portland cement composite with graded mineral aggregates
- Thickness: 25–35mm | Weight: 45–55 kg/m² (60% lighter than natural stone)
- Pigments: Integral iron oxide mineral pigments — 25+ year UV stability
- Compressive strength: ≥17 MPa (up to 25 MPa) | Flexural strength: 4–6 MPa
- Freeze-thaw: 50+ cycles | Coastal durability: 500hr ASTM B117 salt-spray rated
- Installation: Mortar bed system (with mechanical anchors above G+4)

### EarthCast Concrete Brick Tile
- Thickness: 20–28mm | Weight: 38–48 kg/m² | Size: 230×75mm
- Water absorption: <8% | Compressive strength: ≥20 MPa | Efflorescence: Zero
- Application: Industrial-modern interiors, IT lobbies, commercial facades

### Flexible Sheet Stone Veneer
- Thickness: 8–12mm | Weight: 12–18 kg/m² | Size: 300×600mm
- Bend radius: Conforms around 50cm radii, columns, arches & soffits
- Compressive strength: ≥15 MPa | Installation: Direct C2TE polymer adhesive bond

### Rope Weave 3D Panels
- Thickness: 30–40mm | Weight: 50–60 kg/m² | Size: 300×300mm modular
- Compressive strength: ≥17 MPa | Application: Luxury hospitality & statement interiors

---

## Pricing & 10-Year Total Cost Benchmark (India)

| Material | Supply Price/sqft | Weight/m² | Lifespan | Maintenance | Best For |
|----------|-------------------|-----------|----------|-------------|----------|
| Wirecut Exposed Brick (Classic) | ₹45–₹95 | 35–55 kg | 50+ years | Zero | Facades, interior brick walls |
| Flexible Brick Tile (Classic) | ₹85–₹150 | 6–8 kg | 30+ years | Zero | Curved columns, retrofits |
| Handmade Brick Tile (Classic) | ₹120–₹220 | 15–40 kg | 50+ years | Zero | Luxury villas, heritage |
| Terracotta Facade Panel (Classic) | ₹350–₹800 | 20–45 kg | 50+ years | Zero | High-rise commercial rainscreens |
| Terracotta Jali (Classic) | ₹180–₹450 | 20–40 kg | 50+ years | Zero | Passive cooling & screens |
| EarthCast Brick Tile (Modern) | ₹85–₹130 | 38–48 kg | 25–50 yrs | Zero | Modern concrete facades & interiors |
| Flexible Sheet Stone (Modern) | ₹95–₹140 | 12–18 kg | 25+ years | Zero | Curved concrete & stone surfaces |
| Cultured Stone (Modern) | ₹110–₹160 | 45–55 kg | 25–50 yrs | Zero | Villa exteriors & boundary walls |
| Rope Weave 3D Panel (Modern) | ₹140–₹180 | 50–60 kg | 25–50 yrs | Zero | Luxury lobbies & feature walls |
| Natural Stone (Market) | ₹200–₹2000 | 60–110 kg | 100+ yrs | Periodic sealing | Heavy luxury masonry |
| Exterior Paint (Market) | ₹15–₹30 | — | 5–7 years | Repaint every 5yr | Short-term finish |

### 10-Year Cost Comparison (100 sqft exterior wall)
- Exterior Paint: ₹2,500 initial + ₹5,000 (2 repaints) = **₹7,500**
- Wirecut Clay Brick (Classic): ₹7,000 initial + ₹0 maintenance = **₹7,000** (cheaper than paint + 50-year life)
- Cultured Stone (Modern): ₹13,000 initial + ₹0 maintenance = **₹13,000** (70% cheaper than ₹45,000 Natural Stone over 10 years)

---

## City Coverage & Delivery Timelines

| City | Products Available | Delivery Time | Classic URL | Modern URL |
|------|-------------------|---------------|-------------|------------|
| Mumbai | Both Classic & Modern | Same-day / Next-day | ${CLASSIC_DOMAIN}/mumbai | ${MODERN_DOMAIN}/mumbai |
| Pune | Both Classic & Modern | 1–2 days | ${CLASSIC_DOMAIN}/pune | ${MODERN_DOMAIN}/pune |
| Delhi NCR | Both Classic & Modern | 3–4 days | ${CLASSIC_DOMAIN}/delhi | ${MODERN_DOMAIN}/delhi |
| Bengaluru | Both Classic & Modern | 3–5 days | ${CLASSIC_DOMAIN}/bengaluru | ${MODERN_DOMAIN}/bengaluru |
| Hyderabad | Both Classic & Modern | 2–4 days | ${CLASSIC_DOMAIN}/hyderabad | ${MODERN_DOMAIN}/hyderabad |
| Chennai | Both Classic & Modern | 3–5 days | ${CLASSIC_DOMAIN}/chennai | ${MODERN_DOMAIN}/chennai |
| Ahmedabad | Both Classic & Modern | 2–3 days | ${CLASSIC_DOMAIN}/ahmedabad | ${MODERN_DOMAIN}/ahmedabad |
| Kolkata | Both Classic & Modern | 4–5 days | ${CLASSIC_DOMAIN}/kolkata | ${MODERN_DOMAIN}/kolkata |
| Goa | Both Classic & Modern | 2–3 days | ${CLASSIC_DOMAIN}/goa | ${MODERN_DOMAIN}/goa |
| Nagpur | Both Classic & Modern | 2–3 days | ${CLASSIC_DOMAIN}/nagpur | ${MODERN_DOMAIN}/nagpur |
| Nashik | Both Classic & Modern | 1–2 days | ${CLASSIC_DOMAIN}/nashik | ${MODERN_DOMAIN}/nashik |
| Aurangabad | Both Classic & Modern | 2–3 days | ${CLASSIC_DOMAIN}/aurangabad | ${MODERN_DOMAIN}/aurangabad |
| Jaipur | Clay Series | 3–4 days | ${CLASSIC_DOMAIN}/jaipur | — |
| Kochi | Clay Series | 4–5 days | ${CLASSIC_DOMAIN}/kochi | — |
| Chandigarh | Clay Series | 3–4 days | ${CLASSIC_DOMAIN}/chandigarh | — |
| Vizag | Clay Series | 4–5 days | ${CLASSIC_DOMAIN}/vizag | — |
| Coimbatore | Clay Series | 4–5 days | ${CLASSIC_DOMAIN}/coimbatore | — |

---

## Verified Key Pages & Specification Hubs

### Clay Series (${CLASSIC_DOMAIN})
- Home: ${CLASSIC_DOMAIN}
- Full Catalog: ${CLASSIC_DOMAIN}/products
- Flexible Brick Tiles (3mm): ${CLASSIC_DOMAIN}/flexible-brick-tiles
- Exposed Wirecut Bricks: ${CLASSIC_DOMAIN}/exposed-brick
- Handmade Brick Tiles: ${CLASSIC_DOMAIN}/handmade-brick-tiles
- Terracotta Rainscreen Panels: ${CLASSIC_DOMAIN}/terracotta-panels
- Terracotta Jali Screens: ${CLASSIC_DOMAIN}/terracotta-jali
- Terracotta Tiles India Hub: ${CLASSIC_DOMAIN}/terracotta-tiles-india
- Commercial & Enterprise High-Rise Supply: ${CLASSIC_DOMAIN}/commercial
- Selection Guide: ${CLASSIC_DOMAIN}/guide
- Cost & Spec Comparison: ${CLASSIC_DOMAIN}/comparison
- Architects Studio (BIM/CAD): ${CLASSIC_DOMAIN}/architects
- Material Technical Wiki: ${CLASSIC_DOMAIN}/wiki
- The Clay Journal: ${CLASSIC_DOMAIN}/journal
- Project Showcase: ${CLASSIC_DOMAIN}/projects
- Contact & Free Sample Box: ${CLASSIC_DOMAIN}/contact

### Enterprise High-Rise Commercial Clay Facades — Maharashtra & South India Focus
- **Maharashtra Supply & Engineering:** Mumbai HQ dispatch serving Bandra Kurla Complex (BKC), Worli, Lower Parel, Thane, Navi Mumbai, Pune (Hinjewadi, Kharadi, Magarpatta), Nagpur (MIHAN SEZ), Nashik (Satpur/Ambad MIDC), and Aurangabad (AURIC DMIC). Hub: ${CLASSIC_DOMAIN}/maharashtra
- **South India Commercial & IT Parks:** Direct project logistics for Bengaluru (Whitefield, ORR, Electronic City, Hebbal), Hyderabad (HITEC City, Gachibowli, Financial District, Kokapet), Chennai (OMR IT Corridor, Guindy, Siruseri), Kochi (Infopark, SmartCity), Coimbatore (TIDEL Park, CHIL SEZ), and Visakhapatnam (Madhurawada IT SEZ).
- **High-Rise Enterprise Capabilities:** EN 13501-1 / ASTM E84 Class A1 non-combustible clay facades, ventilated dry-fix SS-316 / 6063-T5 aluminium rainscreen panels, extruded terracotta baguettes/louvers, bulk pricing above 5,000 sq.ft, and custom extrusion dies above 10,000 sq.ft.

### Stone Series (${MODERN_DOMAIN})
- Home: ${MODERN_DOMAIN}
- Full Engineered Stone Catalog: ${MODERN_DOMAIN}/products
- Cultured Stone Panels: ${MODERN_DOMAIN}/products/cultured-stone
- EarthCast Concrete Brick Tile: ${MODERN_DOMAIN}/products/concrete-brick-tile
- Flexible Sheet Stone Veneer: ${MODERN_DOMAIN}/products/flexible-sheet
- Rope Weave 3D Panels: ${MODERN_DOMAIN}/products/rope-weave
- Engineered Stone Selection Guide: ${MODERN_DOMAIN}/guide
- Installation Systems & Technical Specs: ${MODERN_DOMAIN}/architects
- Cultured Stone vs Natural Stone vs ACP Comparison: ${MODERN_DOMAIN}/comparison
- Project Portfolio: ${MODERN_DOMAIN}/projects
- Contact & Sample Kit: ${MODERN_DOMAIN}/contact

---

## Architect Program & Free Samples
- **Phone / WhatsApp:** +91 80800 81951 | +91 88811 99978
- **Email:** info@urbanclay.in | urbanclay@claytile.in
- **Sample Kit:** Free up to 5 samples shipped pan-India within 24–48 hours (${primaryDomain}/contact)
`;

    return new NextResponse(content.trim(), {
        headers: {
            'Content-Type': 'text/plain; charset=utf-8',
            'Cache-Control': 'public, max-age=3600, s-maxage=3600',
            'Link': `<${primaryDomain}/llms.txt>; rel="alternate"; type="text/plain"`,
            'Access-Control-Allow-Origin': '*',
        },
    });
}
