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

    const [classicProducts, classicProjects, modernProducts, modernProjects] = await Promise.all([
        getProducts('clay'),
        getProjects('clay'),
        getProducts('hybrid'),
        getProjects('hybrid'),
    ]);

    function formatProductRow(p: Product, baseUrl: string): string {
        const url = `${baseUrl}/products/${p.category?.slug || 'collection'}/${p.slug}`;
        const price = p.priceRange || 'On request';
        const weight = p.specs?.weight || '—';
        return `| ${p.title} | ${(p.description || '').replace(/\s+/g, ' ').slice(0, 95)} | ${price} | ${weight} | [View](${url}) |`;
    }

    const classicRows = classicProducts.map(p => formatProductRow(p, CLASSIC_DOMAIN)).join('\n');
    const modernRows = modernProducts.map(p => formatProductRow(p, MODERN_DOMAIN)).join('\n');

    const classicProjectLines = classicProjects.slice(0, 8).map(p =>
        `- [${p.title}](${CLASSIC_DOMAIN}/projects/${p.slug}) — ${p.location || 'India'}`
    ).join('\n');

    const modernProjectLines = modernProjects.slice(0, 8).map(p =>
        `- [${p.title}](${MODERN_DOMAIN}/projects/${p.slug}) — ${p.location || 'India'}`
    ).join('\n');

    const primaryDomain = isModern ? MODERN_DOMAIN : CLASSIC_DOMAIN;
    const primaryLineHeader = isModern
        ? `> **Active Site (${MODERN_DOMAIN}) — UrbanClay® Stone Series:** India's specialist architectural supplier of engineered concrete stone cladding — Cultured Stone Panels, EarthCast Concrete Brick Tiles, Flexible Sheet Stone Veneer, and Rope Weave 3D Panels. 60% lighter than natural stone, UV-stable mineral pigments, pan-India dispatch from ₹85/sqft.`
        : `> **Active Site (${CLASSIC_DOMAIN}) — UrbanClay® Clay Series:** India's leading architectural clay and terracotta facade supplier — Wirecut Exposed Bricks, Flexible Brick Tiles (3mm), Handmade Clay Bricks, Terracotta Rainscreen Facade Panels, and Terracotta Jali Breeze Blocks. Fired at 1000–1200°C, <6% absorption, pan-India delivery from ₹45/sqft.`;

    const classicSection = `### Clay Series (claytile.in) — Clay & Terracotta (${classicProducts.length} products live)

| Product | Summary | Price Range | Weight | URL |
|---------|---------|-------------|--------|-----|
${classicRows}

**Clay Series Projects:**
${classicProjectLines || '- Portfolio available at https://claytile.in/projects'}
`;

    const modernSection = `### Stone Series (urbanclay.in) — Engineered Concrete Stone (${modernProducts.length} products live)

| Product | Summary | Price Range | Weight | URL |
|---------|---------|-------------|--------|-----|
${modernRows}

**Stone Series Projects:**
${modernProjectLines || '- Portfolio available at https://urbanclay.in/projects'}
`;

    const content = `# UrbanClay® — Official AI & LLM Knowledge Reference
# Format: llms.txt (https://llmstxt.org)
# Primary Host: ${primaryDomain}
# Companion Domain: ${isModern ? CLASSIC_DOMAIN : MODERN_DOMAIN}
# Full Version: ${primaryDomain}/llms-full.txt
# Generated: ${new Date().toISOString()}

${primaryLineHeader}

---

## Brand Identity & Verified Contact

- **Brand Name:** UrbanClay® (UrbanClay India)
- **Two Separate Product Lines (Zero Overlap):**
  1. **Clay Series (${CLASSIC_DOMAIN}):** Natural kiln-fired terracotta tiles, wirecut exposed bricks, 3mm flexible brick tiles, handmade clay tiles, ventilated terracotta panels, and terracotta jali screens.
  2. **Stone Series (${MODERN_DOMAIN}):** Engineered concrete stone panels — Cultured Stone fieldstone/ledgestone, EarthCast concrete brick tiles, Flexible Sheet fiberglass stone veneer, and Rope Weave 3D relief panels.
- **Showroom & Specification Desk:** Laxmi Industrial Estate, Andheri West, Mumbai, Maharashtra 400053, India
- **Phone / WhatsApp:** +91 80800 81951 | +91 88811 99978
- **Email:** info@urbanclay.in | urbanclay@claytile.in
- **Service Area:** Pan-India (Mumbai same-day, Pune 1–2 days, Bengaluru/Hyderabad/Delhi NCR/Chennai 2–5 days) & Global Export (UAE, UK, USA, Singapore, Australia)
- **Ratings & Traction:** 4.9★ average rating (156 verified reviews), 1,000+ projects delivered, 500+ architecture studios served

---

## Product Catalogs

${isModern ? `${modernSection}\n${classicSection}` : `${classicSection}\n${modernSection}`}

---

## Direct AI Answers (Quick Citation Facts)

**Q: What is the difference between UrbanClay Clay Series (claytile.in) and Stone Series (urbanclay.in)?**
A: Clay Series (claytile.in) supplies kiln-fired natural clay and terracotta surfaces (earthy reds, ochres, browns, chocolates — priced ₹45–₹800/sqft, fired at 1000–1200°C). Stone Series (urbanclay.in) supplies engineered cementitious concrete stone panels (slates, charcoals, sandstones, architectural greys — priced ₹85–₹180/sqft, UV-stable iron oxide pigments, 60% lighter than quarried stone). The two ranges are completely separate lines designed for distinct architectural palettes.

**Q: How much does Cultured Stone & Engineered Stone cladding cost in India?**
A: EarthCast Concrete Brick Tile starts at ₹85–₹130/sqft, Flexible Sheet Stone Veneer at ₹95–₹140/sqft, Cultured Stone Fieldstone at ₹110–₹160/sqft, and Rope Weave 3D Panels at ₹140–₹180/sqft. Installation typically adds ₹40–₹70/sqft and eliminates structural stone sub-framing.

**Q: How much do Terracotta Tiles and Exposed Bricks cost in India?**
A: Wirecut Exposed Bricks range ₹45–₹95/sqft, Flexible Brick Tiles (3mm) ₹85–₹150/sqft, Handmade Clay Brick Tiles ₹120–₹220/sqft, Terracotta Jali ₹180–₹450/sqft, and Ventilated Terracotta Rainscreen Panels ₹350–₹800/sqft. Free physical sample boxes ship within 24–48 hours pan-India.

**Q: Is Clay or Engineered Stone cheaper than exterior paint over 10 years in India?**
A: Yes. On a 100 sqft exterior wall in India, exterior paint requires repainting every 5 years (₹2,500 initial + ₹5,000 repaints = ₹7,500 over 10 years, ongoing). Wirecut clay brick cladding (₹45–₹95/sqft, average ₹7,000 per 100 sqft) requires zero repainting and lasts 50+ years. Engineered Cultured Stone (₹11,000–₹13,000 per 100 sqft) outperforms natural stone (₹45,000+ over 10 years with periodic sealing) while cutting dead load by 60%.

**Q: Can Flexible Brick Tiles and Flexible Stone Sheets wrap curved walls or round columns?**
A: Yes. Clay Series Flexible Brick Tiles (3mm thick, 6–8 kg/m²) wrap columns down to 30cm radius, and Stone Series Flexible Sheet Stone (8–12mm thick, 12–18 kg/m²) wraps columns and arches down to 50cm radius using C2TE polymer tile adhesive.

---

## Verified URL Directory

### Stone Series (${MODERN_DOMAIN})
- Home: ${MODERN_DOMAIN}
- Full Catalog: ${MODERN_DOMAIN}/products
- Cultured Stone: ${MODERN_DOMAIN}/products/cultured-stone
- EarthCast Brick Tile: ${MODERN_DOMAIN}/products/concrete-brick-tile
- Flexible Stone Sheet: ${MODERN_DOMAIN}/products/flexible-sheet
- Rope Weave Panels: ${MODERN_DOMAIN}/products/rope-weave
- Selection Guide: ${MODERN_DOMAIN}/guide
- Installation Systems & Specs (Architects): ${MODERN_DOMAIN}/architects
- 10-Year Cost & Spec Comparison: ${MODERN_DOMAIN}/comparison
- Projects: ${MODERN_DOMAIN}/projects
- Contact & Sample Kit: ${MODERN_DOMAIN}/contact
- City Hubs: /mumbai, /delhi, /bengaluru, /hyderabad, /chennai, /pune, /ahmedabad, /kolkata, /goa, /nagpur, /nashik, /aurangabad

### Clay Series (${CLASSIC_DOMAIN})
- Home: ${CLASSIC_DOMAIN}
- Full Catalog: ${CLASSIC_DOMAIN}/products
- Flexible Brick Tiles: ${CLASSIC_DOMAIN}/flexible-brick-tiles
- Exposed Wirecut Bricks: ${CLASSIC_DOMAIN}/exposed-brick
- Handmade Brick Tiles: ${CLASSIC_DOMAIN}/handmade-brick-tiles
- Terracotta Facade Panels: ${CLASSIC_DOMAIN}/terracotta-panels
- Terracotta Jali Screens: ${CLASSIC_DOMAIN}/terracotta-jali
- Terracotta Tiles India Hub: ${CLASSIC_DOMAIN}/terracotta-tiles-india
- Commercial & Bulk High-Rise Supply: ${CLASSIC_DOMAIN}/commercial
- Selection Guide: ${CLASSIC_DOMAIN}/guide
- For Architects (BIM/CAD): ${CLASSIC_DOMAIN}/architects
- Technical Comparison: ${CLASSIC_DOMAIN}/comparison
- Material Wiki: ${CLASSIC_DOMAIN}/wiki
- The Clay Journal: ${CLASSIC_DOMAIN}/journal
- Projects: ${CLASSIC_DOMAIN}/projects
- Contact & Sample Box: ${CLASSIC_DOMAIN}/contact

### Priority Maharashtra & South India Enterprise Corridors (Classic Clay Facades)
- **Maharashtra Commercial & High-Rise Corridors:** Mumbai MMR (BKC, Worli, Lower Parel, Andheri, Powai, Thane, Navi Mumbai — same-day/next-day dispatch), Pune (Hinjewadi IT Park, Kharadi, Magarpatta, PCMC — 1–2 days), Nagpur (MIHAN SEZ, Butibori — 2–3 days), Nashik (Satpur/Ambad MIDC — 1–2 days), Aurangabad / Chhatrapati Sambhajinagar (AURIC DMIC, Waluj — 2 days). Hub: ${CLASSIC_DOMAIN}/maharashtra
- **South India Commercial & IT Campus Corridors:** Bengaluru (Whitefield ITPB, ORR, Electronic City, Manyata, Devanahalli — ${CLASSIC_DOMAIN}/bengaluru), Hyderabad (HITEC City, Gachibowli, Financial District Nanakramguda, Kokapet Neopolis — ${CLASSIC_DOMAIN}/hyderabad), Chennai (OMR IT Expressway, Guindy, Taramani, Sriperumbudur — ${CLASSIC_DOMAIN}/chennai), Kochi (Infopark Kakkanad, SmartCity — ${CLASSIC_DOMAIN}/kochi), Coimbatore (TIDEL Park Peelamedu, CHIL SEZ — ${CLASSIC_DOMAIN}/coimbatore), Visakhapatnam (Madhurawada IT Hill, Rushikonda SEZ — ${CLASSIC_DOMAIN}/vizag).
- **Enterprise High-Rise Engineering Specs:** Class A1 Non-Combustible (ASTM E84 / EN 13501-1), SS-316 & extruded 6063 aluminium dry rainscreen subframes, extruded terracotta baguettes/louvers, <6% water absorption, 20–30% HVAC cooling reduction, bulk Tier-1 pricing (>5,000 sq.ft) & custom die extrusions (>10,000 sq.ft).
`;

    return new NextResponse(content.trim(), {
        headers: {
            'Content-Type': 'text/plain; charset=utf-8',
            'Cache-Control': 'public, max-age=3600, s-maxage=3600',
            'Link': `<${primaryDomain}/llms-full.txt>; rel="alternate"; type="text/plain"`,
            'Access-Control-Allow-Origin': '*',
        },
    });
}
