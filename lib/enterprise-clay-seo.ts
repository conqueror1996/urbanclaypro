import { CLASSIC_DOMAIN } from './range-resolver';

export interface RegionalGeoProfile {
    slug: string;
    regionCode: string; // ISO 3166-2:IN code e.g. IN-MH
    placename: string;
    lat: number;
    lng: number;
    stateName: string;
    wikiStateId: string;
    corridors: string[];
    radiusKm: number;
    enterpriseKeywords: string[];
}

export const REGIONAL_GEO_PROFILES: Record<string, RegionalGeoProfile> = {
    national: {
        slug: '',
        regionCode: 'IN-MH; IN-KA; IN-TG; IN-TN; IN-KL; IN-AP',
        placename: 'Maharashtra (Mumbai, Pune, Nagpur, Nashik) & South India (Bengaluru, Hyderabad, Chennai, Kochi, Coimbatore, Visakhapatnam)',
        lat: 19.113,
        lng: 72.8279,
        stateName: 'Maharashtra & South India',
        wikiStateId: 'https://en.wikipedia.org/wiki/India',
        corridors: [
            'Bandra Kurla Complex (BKC) Mumbai',
            'Lower Parel & Worli Commercial Tower Belt',
            'Hinjewadi & Kharadi IT Parks Pune',
            'MIHAN SEZ Nagpur',
            'Whitefield & Outer Ring Road Bengaluru',
            'HITEC City & Financial District Hyderabad',
            'OMR IT Corridor & Guindy Chennai',
            'Infopark Kochi',
        ],
        radiusKm: 1200,
        enterpriseKeywords: [
            'high rise commercial clay facade india',
            'terracotta rainscreen facade manufacturer maharashtra',
            'ventilated clay facade panels south india',
            'IT park terracotta facade cladding mumbai pune',
            'grade a office building terracotta cladding bangalore hyderabad',
            'A1 fire rated clay facade high rise towers india',
            'corporate campus exposed brick facade maharashtra',
            'bulk commercial terracotta supplier builders developers',
            'extruded terracotta baguettes louvers high rise building',
            'NBC compliant non combustible clay facade cladding india',
        ],
    },
    commercial: {
        slug: 'commercial',
        regionCode: 'IN-MH; IN-KA; IN-TG; IN-TN; IN-KL; IN-AP',
        placename: 'Mumbai, Pune, Bengaluru, Hyderabad, Chennai, Nagpur — Commercial Towers & IT Parks',
        lat: 19.113,
        lng: 72.8279,
        stateName: 'Maharashtra & South India',
        wikiStateId: 'https://en.wikipedia.org/wiki/Maharashtra',
        corridors: [
            'BKC & Worli Commercial District Mumbai',
            'Navi Mumbai & Thane Wagle Estate',
            'Hinjewadi & Kharadi IT Parks Pune',
            'Whitefield & Electronic City Bengaluru',
            'HITEC City & Nanakramguda Financial District Hyderabad',
            'OMR IT Expressway & Guindy Chennai',
            'MIHAN SEZ Nagpur',
        ],
        radiusKm: 1200,
        enterpriseKeywords: [
            'commercial high rise clay facade cladding maharashtra',
            'terracotta rainscreen system IT park south india',
            'bulk clay brick cladding enterprise real estate developers',
            'grade A commercial tower terracotta panels mumbai pune',
            'corporate headquarters facade cladding bengaluru hyderabad',
            'hospital campus terracotta jali facade chennai kochi',
            'IGBC LEED platinum terracotta rainscreen panels india',
            'custom extrusion die clay facade panels > 10000 sqft',
            'EPC contractor commercial facade clay supplier india',
            'SS-316 dry cladding terracotta substructure commercial towers',
        ],
    },
    panels: {
        slug: 'terracotta-panels',
        regionCode: 'IN-MH; IN-KA; IN-TG; IN-TN; IN-KL; IN-AP',
        placename: 'Mumbai, Pune, Bengaluru, Hyderabad, Chennai — High-Rise Rainscreen Cladding',
        lat: 19.113,
        lng: 72.8279,
        stateName: 'Maharashtra & South India',
        wikiStateId: 'https://en.wikipedia.org/wiki/Maharashtra',
        corridors: [
            'Mumbai Worli, BKC & Andheri High-Rise Corridor',
            'Pune Hinjewadi, Baner & Kharadi IT Campuses',
            'Bengaluru Whitefield, Hebbal & ORR Tech Corridors',
            'Hyderabad HITEC City, Gachibowli & Kokapet',
            'Chennai OMR IT Expressway & Guindy',
        ],
        radiusKm: 1200,
        enterpriseKeywords: [
            'high rise terracotta rainscreen cladding maharashtra',
            'ventilated clay facade panels commercial building south india',
            'terracotta panels vs glass ACP high rise fire safety',
            'A1 fire rated clay facade panels mumbai high rise',
            'extruded terracotta baguettes IT park bengaluru hyderabad',
            'dry hung terracotta cladding commercial towers pune chennai',
            'windmill & cyclone wind load rated terracotta panels',
            'custom glazed terracotta panels corporate facade india',
        ],
    },
    maharashtra: {
        slug: 'maharashtra',
        regionCode: 'IN-MH',
        placename: 'Mumbai, Pune, Thane, Navi Mumbai, Nagpur, Nashik, Chhatrapati Sambhajinagar, Maharashtra, India',
        lat: 19.7515,
        lng: 75.7139,
        stateName: 'Maharashtra',
        wikiStateId: 'https://en.wikipedia.org/wiki/Maharashtra',
        corridors: [
            'Bandra Kurla Complex (BKC) & South Mumbai',
            'Thane Wagle Estate & Navi Mumbai Airoli-Vashi',
            'Hinjewadi, Kharadi & Magarpatta Pune',
            'MIHAN SEZ Nagpur',
            'MIDC Satpur & Ambad Nashik',
            'AURIC DMIC Shendra-Bidkin Chhatrapati Sambhajinagar',
        ],
        radiusKm: 450,
        enterpriseKeywords: [
            'commercial clay facade manufacturer maharashtra',
            'high rise terracotta panels mumbai pune nagpur',
            'MIDC industrial & IT park terracotta cladding maharashtra',
            'builders bulk clay brick tiles supplier maharashtra',
            'monsoon proof ventilated clay facade konkan maharashtra',
        ],
    },
    mumbai: {
        slug: 'mumbai',
        regionCode: 'IN-MH',
        placename: 'Mumbai, Bandra Kurla Complex, Worli, Lower Parel, Andheri, Powai, Thane, Navi Mumbai, Maharashtra, India',
        lat: 19.076,
        lng: 72.8777,
        stateName: 'Maharashtra',
        wikiStateId: 'https://en.wikipedia.org/wiki/Mumbai',
        corridors: [
            'Bandra Kurla Complex (BKC)',
            'Worli & Lower Parel',
            'Nariman Point & Fort',
            'Andheri MIDC & Goregaon Nesco',
            'Powai & Vikhroli',
            'Thane Ghodbunder & Wagle Estate',
            'Navi Mumbai Airoli, Vashi & Belapur',
        ],
        radiusKm: 85,
        enterpriseKeywords: [
            'high rise terracotta facade mumbai BKC worli',
            'commercial clay cladding panels lower parel powai',
            'A1 fire rated terracotta facade skyscraper mumbai',
            'coastal salt spray proof clay tiles navi mumbai thane',
            'redevelopment tower flexible brick cladding mumbai developers',
        ],
    },
    pune: {
        slug: 'pune',
        regionCode: 'IN-MH',
        placename: 'Pune, Hinjewadi, Kharadi, Magarpatta, Baner, Balewadi, Pimpri-Chinchwad, Maharashtra, India',
        lat: 18.5204,
        lng: 73.8567,
        stateName: 'Maharashtra',
        wikiStateId: 'https://en.wikipedia.org/wiki/Pune',
        corridors: [
            'Rajiv Gandhi Infotech Park Hinjewadi',
            'EON IT Park Kharadi',
            'Magarpatta City & Amanora',
            'Baner-Balewadi High Street',
            'Yerwada Commerzone & Kalyani Nagar',
            'Pimpri-Chinchwad PCMC',
        ],
        radiusKm: 75,
        enterpriseKeywords: [
            'IT park terracotta facade pune hinjewadi kharadi',
            'high rise commercial clay cladding pune PCMC',
            'corporate campus wirecut brick facade magarpatta yerwada',
            'LEED gold terracotta rainscreen pune IT buildings',
        ],
    },
    nagpur: {
        slug: 'nagpur',
        regionCode: 'IN-MH',
        placename: 'Nagpur, MIHAN SEZ, Butibori, Hingna, Civil Lines, Wardha Road, Vidarbha, Maharashtra, India',
        lat: 21.1458,
        lng: 79.0882,
        stateName: 'Maharashtra',
        wikiStateId: 'https://en.wikipedia.org/wiki/Nagpur',
        corridors: ['MIHAN SEZ', 'Butibori MIDC', 'Hingna Industrial Corridor', 'Wardha Road Commercial', 'Civil Lines'],
        radiusKm: 90,
        enterpriseKeywords: [
            'MIHAN SEZ commercial clay facade nagpur',
            'heat resistant terracotta panels high rise nagpur',
            'institutional hospital university brick facade vidarbha',
        ],
    },
    nashik: {
        slug: 'nashik',
        regionCode: 'IN-MH',
        placename: 'Nashik, Satpur MIDC, Ambad, Sinnar, Igatpuri, Gangapur Road, Maharashtra, India',
        lat: 19.9975,
        lng: 73.7898,
        stateName: 'Maharashtra',
        wikiStateId: 'https://en.wikipedia.org/wiki/Nashik',
        corridors: ['Satpur MIDC', 'Ambad MIDC', 'Sinnar SEZ', 'Gangapur Road', 'Igatpuri Hospitality Belt'],
        radiusKm: 70,
        enterpriseKeywords: [
            'commercial hospitality terracotta facade nashik',
            'industrial corporate campus clay cladding satpur ambad MIDC',
        ],
    },
    aurangabad: {
        slug: 'aurangabad',
        regionCode: 'IN-MH',
        placename: 'Chhatrapati Sambhajinagar, Aurangabad, AURIC Shendra-Bidkin DMIC, Waluj MIDC, Marathwada, Maharashtra, India',
        lat: 19.8762,
        lng: 75.3433,
        stateName: 'Maharashtra',
        wikiStateId: 'https://en.wikipedia.org/wiki/Aurangabad',
        corridors: ['AURIC DMIC Shendra-Bidkin', 'Waluj MIDC', 'Chikalthana MIDC', 'CIDCO'],
        radiusKm: 75,
        enterpriseKeywords: [
            'AURIC DMIC industrial commercial clay facade aurangabad',
            'luxury hotel heritage terracotta cladding sambhajinagar',
        ],
    },
    bengaluru: {
        slug: 'bengaluru',
        regionCode: 'IN-KA',
        placename: 'Bengaluru, Whitefield, Electronic City, Outer Ring Road, Manyata Tech Park, Hebbal, Devanahalli, Karnataka, India',
        lat: 12.9716,
        lng: 77.5946,
        stateName: 'Karnataka',
        wikiStateId: 'https://en.wikipedia.org/wiki/Bengaluru',
        corridors: [
            'Whitefield ITPB & EPIP Zone',
            'Outer Ring Road (ORR) Bellandur–Marathahalli',
            'Electronic City Phase 1 & 2',
            'Manyata Tech Park & Hebbal',
            'Devanahalli KIADB Aerospace Park',
            'Central Business District (MG Road / UB City)',
        ],
        radiusKm: 80,
        enterpriseKeywords: [
            'IT park terracotta facade panels bengaluru whitefield ORR',
            'high rise commercial clay cladding electronic city bangalore',
            'IGBC platinum terracotta rainscreen panels bangalore tech parks',
            'exposed wirecut facing bricks bulk developers bengaluru',
            'solar louver terracotta baguettes corporate campus karnataka',
        ],
    },
    hyderabad: {
        slug: 'hyderabad',
        regionCode: 'IN-TG',
        placename: 'Hyderabad, HITEC City, Gachibowli, Nanakramguda Financial District, Madhapur, Kokapet, Telangana, India',
        lat: 17.385,
        lng: 78.4867,
        stateName: 'Telangana',
        wikiStateId: 'https://en.wikipedia.org/wiki/Hyderabad',
        corridors: [
            'HITEC City & Mindspace',
            'Gachibowli',
            'Financial District Nanakramguda',
            'Kokapet Neopolis SEZ',
            'Madhapur & Kondapur',
            'Genome Valley & Shamshabad',
        ],
        radiusKm: 80,
        enterpriseKeywords: [
            'high rise commercial clay facade hyderabad financial district',
            'HITEC city gachibowli terracotta rainscreen panels',
            'kokapet neopolis skyscraper terracotta facade supplier',
            'passive cooling terracotta jali IT campus telangana',
            'heat insulating clay brick facade corporate towers hyderabad',
        ],
    },
    chennai: {
        slug: 'chennai',
        regionCode: 'IN-TN',
        placename: 'Chennai, OMR IT Corridor, Guindy, Taramani, Perungudi, Siruseri, Sriperumbudur, Tamil Nadu, India',
        lat: 13.0827,
        lng: 80.2707,
        stateName: 'Tamil Nadu',
        wikiStateId: 'https://en.wikipedia.org/wiki/Chennai',
        corridors: [
            'OMR IT Expressway (Perungudi–Sholinganallur–Siruseri)',
            'Taramani & TIDEL Park',
            'Guindy Industrial Estate',
            'Ambattur & Porur IT Parks',
            'Sriperumbudur & Oragadam',
        ],
        radiusKm: 85,
        enterpriseKeywords: [
            'OMR IT park terracotta rainscreen facade chennai',
            'coastal salt resistant clay cladding commercial towers chennai',
            'guindy taramani corporate office terracotta panels',
            'weathering cool clay roof & facade systems tamil nadu',
        ],
    },
    kochi: {
        slug: 'kochi',
        regionCode: 'IN-KL',
        placename: 'Kochi, Infopark Kakkanad, SmartCity Kochi, Ernakulam, Edappally, Kerala, India',
        lat: 9.9312,
        lng: 76.2673,
        stateName: 'Kerala',
        wikiStateId: 'https://en.wikipedia.org/wiki/Kochi',
        corridors: [
            'Infopark Kakkanad',
            'SmartCity Kochi',
            'Vyttila & Edappally Commercial Corridor',
            'Ernakulam Marine Drive & Fort Kochi',
        ],
        radiusKm: 85,
        enterpriseKeywords: [
            'infopark smartcity commercial clay facade kochi',
            'monsoon 3000mm waterproof terracotta panels kerala',
            'coastal high rise salt spray tested brick facade kochi',
        ],
    },
    coimbatore: {
        slug: 'coimbatore',
        regionCode: 'IN-TN',
        placename: 'Coimbatore, Peelamedu, Avinashi Road, Saravanampatti CHIL SEZ, TIDEL Park, Tamil Nadu, India',
        lat: 11.0168,
        lng: 76.9558,
        stateName: 'Tamil Nadu',
        wikiStateId: 'https://en.wikipedia.org/wiki/Coimbatore',
        corridors: ['TIDEL Park Peelamedu', 'CHIL SEZ Saravanampatti', 'Avinashi Road', 'Race Course'],
        radiusKm: 75,
        enterpriseKeywords: [
            'commercial IT park clay facade coimbatore peelamedu',
            'institutional university & hospital terracotta panels coimbatore',
        ],
    },
    vizag: {
        slug: 'vizag',
        regionCode: 'IN-AP',
        placename: 'Visakhapatnam, Madhurawada IT Hill, Rushikonda SEZ, Duvvada, Coastal Andhra Pradesh, India',
        lat: 17.6868,
        lng: 83.2185,
        stateName: 'Andhra Pradesh',
        wikiStateId: 'https://en.wikipedia.org/wiki/Visakhapatnam',
        corridors: ['Madhurawada IT Hill SEZ', 'Rushikonda', 'MVP Colony', 'Atchutapuram SEZ', 'Port Commercial Zone'],
        radiusKm: 90,
        enterpriseKeywords: [
            'coastal high rise terracotta facade visakhapatnam IT SEZ',
            'cyclone & salt spray resistant commercial clay cladding vizag',
        ],
    },
};

export function getRegionalGeoMeta(key: keyof typeof REGIONAL_GEO_PROFILES): Record<string, string> {
    const profile = REGIONAL_GEO_PROFILES[key] || REGIONAL_GEO_PROFILES.national;
    return {
        'geo.region': profile.regionCode,
        'geo.placename': profile.placename,
        'geo.position': `${profile.lat};${profile.lng}`,
        ICBM: `${profile.lat}, ${profile.lng}`,
        classification: 'B2B High-Rise Commercial Terracotta & Clay Facade Systems',
        'target-market': 'Maharashtra & South India Commercial Real Estate, IT Parks, Corporate Campuses',
    };
}

export function getRegionalEnterpriseKeywords(key: keyof typeof REGIONAL_GEO_PROFILES): string[] {
    const profile = REGIONAL_GEO_PROFILES[key] || REGIONAL_GEO_PROFILES.national;
    return profile.enterpriseKeywords;
}

/**
 * Generates an enterprise-grade, non-visual Schema.org Service + OfferCatalog + GeoCircle
 * entity graph specifically targeting high-rise commercial clay facades, IT parks, and
 * large-scale corporate developments across Maharashtra and South India.
 */
export function generateEnterpriseClayFacadeGraph(key: keyof typeof REGIONAL_GEO_PROFILES = 'national') {
    const profile = REGIONAL_GEO_PROFILES[key] || REGIONAL_GEO_PROFILES.national;
    const pageUrl = profile.slug ? `${CLASSIC_DOMAIN}/${profile.slug}` : CLASSIC_DOMAIN;
    const serviceId = `${pageUrl}#enterprise-clay-facade`;

    const maharashtraCities = ['Mumbai', 'Pune', 'Nagpur', 'Nashik', 'Chhatrapati Sambhajinagar', 'Thane', 'Navi Mumbai'];
    const southIndiaCities = ['Bengaluru', 'Hyderabad', 'Chennai', 'Kochi', 'Coimbatore', 'Visakhapatnam', 'Mysuru', 'Thiruvananthapuram'];

    const regionalAreaServed =
        key === 'maharashtra' || ['mumbai', 'pune', 'nagpur', 'nashik', 'aurangabad'].includes(key)
            ? [
                  { '@type': 'State', name: 'Maharashtra', '@id': 'https://en.wikipedia.org/wiki/Maharashtra' },
                  ...maharashtraCities.map((name) => ({ '@type': 'City', name, addressCountry: 'IN' })),
                  ...profile.corridors.map((name) => ({ '@type': 'Place', name })),
                  {
                      '@type': 'GeoCircle',
                      geoMidpoint: { '@type': 'GeoCoordinates', latitude: profile.lat, longitude: profile.lng },
                      geoRadius: profile.radiusKm * 1000,
                  },
              ]
            : ['bengaluru', 'hyderabad', 'chennai', 'kochi', 'coimbatore', 'vizag'].includes(key)
            ? [
                  { '@type': 'State', name: profile.stateName, '@id': profile.wikiStateId },
                  ...profile.corridors.map((name) => ({ '@type': 'Place', name })),
                  {
                      '@type': 'GeoCircle',
                      geoMidpoint: { '@type': 'GeoCoordinates', latitude: profile.lat, longitude: profile.lng },
                      geoRadius: profile.radiusKm * 1000,
                  },
              ]
            : [
                  { '@type': 'State', name: 'Maharashtra', '@id': 'https://en.wikipedia.org/wiki/Maharashtra' },
                  { '@type': 'State', name: 'Karnataka', '@id': 'https://en.wikipedia.org/wiki/Karnataka' },
                  { '@type': 'State', name: 'Telangana', '@id': 'https://en.wikipedia.org/wiki/Telangana' },
                  { '@type': 'State', name: 'Tamil Nadu', '@id': 'https://en.wikipedia.org/wiki/Tamil_Nadu' },
                  { '@type': 'State', name: 'Kerala', '@id': 'https://en.wikipedia.org/wiki/Kerala' },
                  { '@type': 'State', name: 'Andhra Pradesh', '@id': 'https://en.wikipedia.org/wiki/Andhra_Pradesh' },
                  ...[...maharashtraCities, ...southIndiaCities].map((name) => ({ '@type': 'City', name, addressCountry: 'IN' })),
                  {
                      '@type': 'GeoCircle',
                      geoMidpoint: { '@type': 'GeoCoordinates', latitude: 17.5, longitude: 76.5 },
                      geoRadius: 1100000,
                  },
              ];

    return {
        '@context': 'https://schema.org',
        '@type': 'Service',
        '@id': serviceId,
        name: `UrbanClay® Enterprise High-Rise Commercial Clay Facade Supply — ${profile.stateName}`,
        serviceType: 'High-Rise Commercial Ventilated Terracotta & Clay Facade Cladding Systems',
        url: pageUrl,
        provider: {
            '@type': 'Organization',
            '@id': `${CLASSIC_DOMAIN}/#organization`,
            name: 'UrbanClay',
            url: CLASSIC_DOMAIN,
        },
        audience: {
            '@type': 'BusinessAudience',
            audienceType: 'Commercial Real Estate Developers, IT/ITES Parks, Tier-1 EPC Contractors, Facade Consultants, Corporate & Institutional Campuses',
            geographicArea: {
                '@type': 'AdministrativeArea',
                name: profile.stateName,
            },
        },
        areaServed: regionalAreaServed,
        description: `Factory-direct architectural clay facade engineering and bulk commercial supply (>5,000 sq.ft Tier-1 project pricing, custom extrusion dies, Class A1 fire-rated ventilated rainscreens, SS-316/6063 aluminium dry-fix systems) for high-rise commercial towers, IT parks, hospitals, and corporate campuses in ${profile.placename}.`,
        termsOfService: `${CLASSIC_DOMAIN}/terms`,
        hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: `Commercial High-Rise Clay Facade Systems — ${profile.stateName}`,
            itemListElement: [
                {
                    '@type': 'Offer',
                    itemOffered: {
                        '@type': 'Product',
                        name: 'High-Rise Ventilated Terracotta Rainscreen Panels',
                        url: `${CLASSIC_DOMAIN}/terracotta-panels`,
                        description: 'EN 13501-1 / ASTM E84 Class A1 non-combustible hollow extruded clay panels mounted on dry aluminium Z-clip substructures for skyscrapers, IT parks, and corporate campuses (28–45 kg/m², 20–30% HVAC reduction).',
                        material: 'Vitrified Extruded Terracotta Clay (1100°C+)',
                        additionalProperty: [
                            { '@type': 'PropertyValue', name: 'Fire Classification', value: 'Class A1 Non-Combustible (ASTM E84 / NBC Part 4 Suitable)' },
                            { '@type': 'PropertyValue', name: 'Facade Substructure', value: 'SS-316 & Extruded 6063-T5 Aluminium Mechanical Dry-Fix' },
                            { '@type': 'PropertyValue', name: 'Water Absorption', value: '< 6%' },
                            { '@type': 'PropertyValue', name: 'Thermal / HVAC Benefit', value: 'Up to 20–30% cooling load reduction' },
                        ],
                    },
                    priceSpecification: {
                        '@type': 'PriceSpecification',
                        priceCurrency: 'INR',
                        minPrice: 350,
                        maxPrice: 800,
                        unitText: 'per sqft',
                    },
                },
                {
                    '@type': 'Offer',
                    itemOffered: {
                        '@type': 'Product',
                        name: 'Extruded Terracotta Baguettes & Solar Louvers',
                        url: `${CLASSIC_DOMAIN}/terracotta-panels`,
                        description: 'Precision extruded clay solar-shading fins and vertical louvers engineered for curtain-wall commercial office buildings and Grade-A IT campuses across Maharashtra and South India.',
                        material: 'Kiln-Fired Extruded Terracotta',
                    },
                },
                {
                    '@type': 'Offer',
                    itemOffered: {
                        '@type': 'Product',
                        name: 'High-Rise 3mm Flexible Clay Brick Cladding',
                        url: `${CLASSIC_DOMAIN}/flexible-brick-tiles`,
                        description: '6–8 kg/m² seismic-safe, ultra-lightweight clay facade cladding eliminating heavy dead-load buildup on tall towers, redevelopment skyscrapers, and curved lobbies.',
                        material: 'Natural Modified Clay Composite',
                    },
                    priceSpecification: {
                        '@type': 'PriceSpecification',
                        priceCurrency: 'INR',
                        minPrice: 85,
                        maxPrice: 150,
                        unitText: 'per sqft',
                    },
                },
                {
                    '@type': 'Offer',
                    itemOffered: {
                        '@type': 'Product',
                        name: 'Architectural Wirecut Exposed Brick & Terracotta Jali Screens',
                        url: `${CLASSIC_DOMAIN}/exposed-brick`,
                        description: 'Low-efflorescence (<0.05% soluble salt, 15–25 N/mm² strength) wirecut clay masonry and steel-reinforced jali screening for university, hospital, and hospitality giants.',
                        material: 'High-Fired Washed Terracotta Clay',
                    },
                    priceSpecification: {
                        '@type': 'PriceSpecification',
                        priceCurrency: 'INR',
                        minPrice: 45,
                        maxPrice: 450,
                        unitText: 'per sqft',
                    },
                },
            ],
        },
        potentialAction: {
            '@type': 'CommunicateAction',
            name: 'Request Enterprise BOQ, Wind-Load Subframe Details & Custom Extrusion Quote',
            target: `${CLASSIC_DOMAIN}/commercial#partner`,
        },
    };
}

/**
 * Resolves ISO geo headers & JSON-LD Graph for dynamic Sanity [city] routes
 * so Maharashtra and South Indian cities served by [city]/page.tsx receive equal GEO strength.
 */
export function getDynamicCitySeoEnhancement(citySlug: string, cityName: string, region?: string) {
    const slugLower = citySlug.toLowerCase();
    const isMh =
        region?.toLowerCase().includes('maharashtra') ||
        ['maharashtra', 'thane', 'navi-mumbai', 'kalyan', 'solapur', 'kolhapur', 'satara', 'sangli'].includes(slugLower);
    const isKa = region?.toLowerCase().includes('karnataka') || ['karnataka', 'bangalore', 'mysuru', 'mysore', 'mangaluru', 'mangalore', 'hubballi'].includes(slugLower);
    const isTg = region?.toLowerCase().includes('telangana') || ['telangana', 'warangal', 'secunderabad'].includes(slugLower);
    const isTn = region?.toLowerCase().includes('tamil') || ['tamil-nadu', 'madurai', 'trichy', 'tiruchirappalli', 'salem', 'hosur'].includes(slugLower);
    const isKl = region?.toLowerCase().includes('kerala') || ['kerala', 'thiruvananthapuram', 'trivandrum', 'kozhikode', 'thrissur'].includes(slugLower);
    const isAp = region?.toLowerCase().includes('andhra') || ['andhra-pradesh', 'vijayawada', 'amaravati', 'tirupati', 'guntur', 'kakinada'].includes(slugLower);

    const regionCode = isMh ? 'IN-MH' : isKa ? 'IN-KA' : isTg ? 'IN-TG' : isTn ? 'IN-TN' : isKl ? 'IN-KL' : isAp ? 'IN-AP' : 'IN';
    const isPriorityRegion = regionCode !== 'IN';

    const enterpriseKeywords = isPriorityRegion
        ? [
              `commercial high rise clay facade ${cityName}`,
              `terracotta rainscreen cladding ${cityName}`,
              `IT park corporate campus terracotta panels ${cityName}`,
              `A1 fire rated clay facade ${cityName}`,
              `exposed wirecut brick developers ${cityName}`,
          ]
        : [];

    const serviceGraph = isPriorityRegion
        ? {
              '@context': 'https://schema.org',
              '@type': 'Service',
              '@id': `${CLASSIC_DOMAIN}/${citySlug}#enterprise-facade`,
              name: `Commercial High-Rise Clay Facade & Terracotta Supply — ${cityName}`,
              serviceType: 'Ventilated Terracotta Rainscreen & Architectural Clay Facade Engineering',
              provider: { '@id': `${CLASSIC_DOMAIN}/#organization` },
              areaServed: { '@type': 'City', name: cityName, addressCountry: 'IN' },
              audience: {
                  '@type': 'BusinessAudience',
                  audienceType: 'Commercial Real Estate Developers, IT Parks, Architects, EPC Contractors',
              },
              description: `Bulk commercial clay facade panels, Class A1 fire-rated ventilated rainscreens, exposed bricks, and dry-fix SS-316 facade engineering supplied direct from factory to ${cityName}.`,
          }
        : null;

    return {
        regionCode,
        isPriorityRegion,
        enterpriseKeywords,
        geoMeta: {
            'geo.region': regionCode,
            'geo.placename': `${cityName}, India`,
            classification: 'B2B Architectural Clay & High-Rise Terracotta Facade Supplier',
        },
        serviceGraph,
    };
}
