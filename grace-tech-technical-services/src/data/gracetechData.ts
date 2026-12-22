export type ServiceCategory =
  | 'All'
  | 'HVAC & Cooling'
  | 'MEP & Electrical'
  | 'Steel & Civil'
  | 'Doors & Gates'
  | 'Interiors & Fit-out'
  | 'General & IT';

export interface ServiceItem {
  id: number;
  slug: string;
  name: string;
  category: Exclude<ServiceCategory, 'All'>;
  shortDesc: string;
  fullDesc: string;
  image: string;
  highlights: string[];
  sla: string;
  basePriceAED: number;
  unitLabel: string;
  amcAvailable: boolean;
  warranty: string;
}

export const COMPANY_INFO = {
  shortName: 'GRACETECH',
  fullName: 'Grace Tech Technical Services LLC',
  acronym: 'GTTS',
  tagline: 'HVAC - MEP - GATE & BARRIERS - STEEL FABRICATION - CIVIL - CARPENTRY',
  city: 'Dubai, UAE',
  since: 1981,
  poBox: '12796',
  address: 'PO Box no: 12796, WH NO.5 Kharbash Building Ras Al Khor, Dubai, UAE',
  officePhone: '+971-4-3246061',
  officeTel: '+97143246061',
  director: {
    name: 'Shibu Thomas',
    title: 'Mng. Director',
    phone: '+971-55-5561004',
    tel: '+971555561004',
    whatsapp: '971555561004',
  },
  admin: {
    name: 'Lijo Mathew',
    title: 'Admin Manager',
    phone: '+971-555561007',
    tel: '+971555561007',
    whatsapp: '971555561007',
  },
  email: 'mail@gracetechme.com',
  hours: 'Contact center open 7 days a week',
};

export const HERO_ROTATING_SPECIALTIES = [
  'HVAC',
  'MEP',
  'Gate & Barriers',
  'Steel Fabrication',
  'Civil',
  'Carpentry',
];

export const HERO_STATS = [
  { label: 'Years of Experience', value: 30, suffix: '+', sub: 'Serving Dubai Since 1981' },
  { label: 'Happy Clients', value: 2450, suffix: '+', sub: 'Residential & Corporate' },
  { label: 'Total Projects', value: 8900, suffix: '+', sub: 'Completed Across UAE' },
  { label: 'Total Staff', value: 185, suffix: '+', sub: 'Certified In-House Crew' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 1,
    slug: 'ac-repairing',
    name: 'AC Repairing',
    category: 'HVAC & Cooling',
    shortDesc: 'Air conditioning system at office and home — rapid diagnostics, gas refilling, and coil servicing.',
    fullDesc:
      'Complete air conditioning system troubleshooting, repair, and preventative maintenance at office and home across Dubai. Our certified HVAC technicians handle split, window, ducted, package, and VRF systems with genuine spare parts and calibrated pressure testing for peak cooling in extreme UAE summers.',
    image: '/images/services/ac-repairing.jpg',
    highlights: [
      'Split, Ducted, Window & VRF AC diagnostics',
      'Compressor, capacitor & thermostat replacement',
      'Evaporator & condenser deep chemical coil wash',
      'R410A / R32 refrigerant leak test & recharge',
    ],
    sla: '2–4 Hours Emergency',
    basePriceAED: 180,
    unitLabel: 'AC Unit',
    amcAvailable: true,
    warranty: '90-Day Service Warranty',
  },
  {
    id: 2,
    slug: 'electrical-services',
    name: 'Electrical Services',
    category: 'MEP & Electrical',
    shortDesc: 'Electricity is an indispensable part of our lives — safe wiring, DB panels, and fault resolution.',
    fullDesc:
      'Electricity is an indispensable part of our lives. Grace Tech delivers DEWA-compliant electrical installation, repair, load balancing, DB panel dressing, lighting upgrades, and emergency short-circuit recovery for villas, apartments, offices, and industrial warehouses throughout Dubai.',
    image: '/images/services/electrical-services.jpg',
    highlights: [
      'DB panel inspection, breaker replacement & labeling',
      'Short-circuit & earth-leakage fault tracing',
      'LED architectural, emergency & outdoor lighting',
      'Socket, isolator, UPS & earthing installations',
    ],
    sla: '2 Hours Urgent Response',
    basePriceAED: 200,
    unitLabel: 'Zone / Point Group',
    amcAvailable: true,
    warranty: '6-Month Workmanship',
  },
  {
    id: 3,
    slug: 'plumbing-system',
    name: 'Plumbing System',
    category: 'MEP & Electrical',
    shortDesc: 'When it comes to plumbing — leak detection, booster pumps, sanitary ware, and drainage.',
    fullDesc:
      'When it comes to plumbing, reliability protects your entire property. We handle concealed pipe leak repairs, water heater replacements, booster pump servicing, bathroom sanitary fitting, PPR/UPVC line installations, and hydro-jet drain clearing with clean finishing.',
    image: '/images/services/plumbing-system.jpg',
    highlights: [
      'Water leak detection & burst pipe restoration',
      'Booster pumps, water tanks & float valves',
      'Water heater (boiler) repair & replacement',
      'Drainage unblocking & sanitary fixture upgrades',
    ],
    sla: '2–4 Hours Response',
    basePriceAED: 175,
    unitLabel: 'Bathroom / Zone',
    amcAvailable: true,
    warranty: '90-Day Warranty',
  },
  {
    id: 4,
    slug: 'duct-work',
    name: 'Duct Work',
    category: 'HVAC & Cooling',
    shortDesc: 'When it comes to duct work at home or workplace — fabrication, insulation, and airflow balancing.',
    fullDesc:
      'When it comes to duct work at home or workplace, clean and balanced airflow directly determines comfort and energy bills. GTTS fabricates, installs, seals, insulates, and deep-cleans GI and pre-insulated HVAC ducts for commercial buildings, restaurants, warehouses, and luxury villas.',
    image: '/images/services/duct-work.jpg',
    highlights: [
      'GI & pre-insulated phenolic duct fabrication',
      'Acoustic lining & thermal cladding replacement',
      'Kitchen exhaust hood & fresh-air ducting',
      'Airflow balancing, dampers & diffuser fitting',
    ],
    sla: 'Same-Day Site Survey',
    basePriceAED: 450,
    unitLabel: 'Duct Section / Run',
    amcAvailable: true,
    warranty: '1-Year Installation Warranty',
  },
  {
    id: 5,
    slug: 'handyman-services',
    name: 'Handyman Services',
    category: 'General & IT',
    shortDesc: 'Hundreds of maintenance and repair tasks which you cannot do on your own — solved in one visit.',
    fullDesc:
      'Hundreds of maintenance and repair tasks which you cannot do on your own are handled effortlessly by our multi-skilled GraceTech technicians. From TV mounting, curtain rods, shelving, and door locks to minor tile and silicone repairs, we arrive fully stocked with precision tools.',
    image: '/images/services/handyman-services.jpg',
    highlights: [
      'TV brackets, mirrors, frames & curtain track mounting',
      'Door hinges, handles, smart locks & closers',
      'Flat-pack furniture assembly & anchoring',
      'Silicone resealing, caulking & minor fixtures',
    ],
    sla: 'Same-Day Booking',
    basePriceAED: 150,
    unitLabel: 'Hour / Task Bundle',
    amcAvailable: true,
    warranty: '30-Day Guarantee',
  },
  {
    id: 6,
    slug: 'gypsum-false-ceiling',
    name: 'Gypsum False Ceiling',
    category: 'Interiors & Fit-out',
    shortDesc: 'For newly constructed workplace or residential property and restaurant — seamless ceiling designs.',
    fullDesc:
      'For newly constructed workplace or residential property and restaurant interiors, we craft precision gypsum board false ceilings, concealed LED coves, acoustic grid ceilings, and lightweight partition walls. Delivered with razor-straight joints, primer, and smooth paint-ready finishes.',
    image: '/images/services/gypsum-false-ceiling.jpg',
    highlights: [
      'Multi-level decorative gypsum & cove ceilings',
      '60x60 acoustic modular office ceiling tiles',
      'Fire-rated & moisture-resistant wet-area boards',
      'Gypsum partitions, bulkheads & access hatches',
    ],
    sla: '24-Hour Measurement',
    basePriceAED: 650,
    unitLabel: 'Room / 10 sqm',
    amcAvailable: false,
    warranty: '1-Year Structural Fit',
  },
  {
    id: 7,
    slug: 'carpentry-services',
    name: 'Carpentry Services',
    category: 'Interiors & Fit-out',
    shortDesc: 'For your wooden furniture — custom joinery, doors, kitchens, wardrobes, and restoration.',
    fullDesc:
      'For your wooden furniture and interior woodwork, our experienced carpenters build, repair, and refinish doors, wardrobes, kitchen cabinets, wooden decks, pergolas, and bespoke office joinery using kiln-dried hardwoods and premium laminates.',
    image: '/images/services/carpentry-services.jpg',
    highlights: [
      'Bespoke wardrobes, kitchen cabinets & reception desks',
      'Solid wood door hanging, planing & polishing',
      'Wooden deck, pergola & gazebo repairs',
      'Soft-close hinges, drawer runners & laminate refurb',
    ],
    sla: '24-Hour Dispatch',
    basePriceAED: 280,
    unitLabel: 'Job / Furniture Unit',
    amcAvailable: true,
    warranty: '6-Month Craftsmanship',
  },
  {
    id: 8,
    slug: 'chiller-work',
    name: 'Chiller Work',
    category: 'HVAC & Cooling',
    shortDesc: 'For construction project in Dubai — chilled water systems, pumps, AHUs, and FCU commissioning.',
    fullDesc:
      'For construction project in Dubai and large commercial towers, GTTS delivers industrial chiller servicing, chilled water pipeline modifications, AHU/FAHU overhauls, actuator valve replacement, and thermal flushing backed by experienced mechanical engineers.',
    image: '/images/services/chiller-work.jpg',
    highlights: [
      'Air-cooled & water-cooled chiller maintenance',
      'Chilled water pump alignment & mechanical seals',
      'AHU, FAHU & FCU coil servicing & belt drives',
      'PICV / motorized valve & BMS sensor calibration',
    ],
    sla: '4-Hour Priority SLA',
    basePriceAED: 850,
    unitLabel: 'Chiller / AHU Unit',
    amcAvailable: true,
    warranty: '6-Month Mechanical',
  },
  {
    id: 9,
    slug: 'refrigeration',
    name: 'Refrigeration / Refrigerators',
    category: 'HVAC & Cooling',
    shortDesc: 'Commercial cold rooms, display chillers, freezers, and residential refrigerator repair.',
    fullDesc:
      'Keep your kitchens, supermarkets, and home appliances running at exact temperatures. We repair and maintain walk-in cold rooms, blast freezers, stainless display chillers, ice makers, and domestic refrigerators with original compressors, gaskets, and controllers.',
    image: '/images/services/refrigeration.jpg',
    highlights: [
      'Walk-in cold room & freezer room servicing',
      'Commercial kitchen chillers & ice machines',
      'Domestic fridge compressor, gas & PCB repair',
      'Door gasket, fan motor & defrost timer replacement',
    ],
    sla: '2–4 Hours Urgent',
    basePriceAED: 220,
    unitLabel: 'Appliance / Unit',
    amcAvailable: true,
    warranty: '90-Day Repair Warranty',
  },
  {
    id: 10,
    slug: 'painting-services',
    name: 'Painting Services',
    category: 'Interiors & Fit-out',
    shortDesc: 'For home or workplace — flawless interior, exterior, villa, and protective epoxy coatings.',
    fullDesc:
      'For home or workplace refreshment, our painting crews deliver dust-free prep, putty skimming, primer, and spotless coats using Jotun, National, and Dulux paints. Full furniture masking, crisp edge lines, weatherproof villa facades, and industrial floor epoxy.',
    image: '/images/services/painting-services.jpg',
    highlights: [
      'Villa, apartment & commercial office repainting',
      'Weather-resistant exterior & texture coatings',
      'Crack filling, damp treatment & putty skimming',
      'Warehouse epoxy & parking bay line marking',
    ],
    sla: 'Same-Day Quote Visit',
    basePriceAED: 550,
    unitLabel: 'Room / Area',
    amcAvailable: true,
    warranty: '1-Year Finish Warranty',
  },
  {
    id: 11,
    slug: 'parking-barriers',
    name: 'Parking Barriers',
    category: 'Doors & Gates',
    shortDesc: 'Parking barriers are used to secure the parking area — automated boom barriers & access control.',
    fullDesc:
      'Parking barriers are used to secure the parking area of towers, malls, warehouses, and gated communities. We supply, install, automate, and service heavy-duty boom barriers, RFID/ANPR readers, loop detectors, bollards, and wheel stoppers.',
    image: '/images/services/parking-barriers.jpg',
    highlights: [
      'Heavy-duty automatic boom barrier installation',
      'Control board, spring & motor replacement',
      'RFID tags, remotes, loop detectors & photocells',
      'Steel safety bollards, humps & convex mirrors',
    ],
    sla: '2–4 Hours Emergency',
    basePriceAED: 680,
    unitLabel: 'Barrier Lane',
    amcAvailable: true,
    warranty: '1-Year Hardware & Service',
  },
  {
    id: 12,
    slug: 'garage-door-repairing',
    name: 'Garage Door Repairing',
    category: 'Doors & Gates',
    shortDesc: 'Garage door repair in Dubai — sectional overhead doors, roller shutters, springs & motors.',
    fullDesc:
      'Fast, dependable garage door repair in Dubai for residential villas and commercial loading bays. We replace snapped torsion springs, frayed lift cables, bent tracks, remote receivers, safety sensors, and motorized roller shutter openers.',
    image: '/images/services/garage-door-repairing.jpg',
    highlights: [
      'Torsion & extension spring replacement',
      'Sectional overhead & rolling shutter repairs',
      'Remote programming, PCB & safety photocell alignment',
      'Track realignment, rollers & weather bottom seals',
    ],
    sla: 'Same-Day Repair',
    basePriceAED: 340,
    unitLabel: 'Door / Shutter',
    amcAvailable: true,
    warranty: '6-Month Parts & Labor',
  },
  {
    id: 13,
    slug: 'fabrication-works',
    name: 'Fabrication Works',
    category: 'Steel & Civil',
    shortDesc: 'Top leading Metal Welding and Steel Fabrication company in Dubai — custom industrial builds.',
    fullDesc:
      'As a top leading Metal Welding and Steel Fabrication company in Dubai, our Ras Al Khor workshop fabricates stainless steel, aluminum, and mild steel structures, handrails, canopies, equipment skids, custom frames, and MIG/TIG/Arc welded assemblies to tight tolerances.',
    image: '/images/services/fabrication-works.jpg',
    highlights: [
      'TIG, MIG & Arc welding for MS, SS & aluminum',
      'Custom stainless steel handrails & balustrades',
      'Warehouse racking guards, ladders & platforms',
      'Shot blasting, zinc primer & powder-coated finish',
    ],
    sla: '24-Hour Site Visit',
    basePriceAED: 750,
    unitLabel: 'Custom Project Lot',
    amcAvailable: true,
    warranty: '1-Year Weld Integrity',
  },
  {
    id: 14,
    slug: 'water-proofing',
    name: 'Water Proofing',
    category: 'Steel & Civil',
    shortDesc: 'Grace Tech Technical Services delivers roof, terrace, bathroom & basement leak protection.',
    fullDesc:
      'Grace Tech Technical Services provides proven waterproofing systems built for Dubai heat and sudden winter rains. We apply torch-on bituminous membranes, polyurethane liquid coatings, crystalline cementitious treatments, and thermal roof insulation.',
    image: '/images/services/water-proofing.jpg',
    highlights: [
      'Flat roof & terrace torch-on membrane systems',
      'PU elastomeric & UV-reflective roof coatings',
      'Wet-area bathroom, balcony & kitchen tanking',
      'Expansion joint sealing & water tank lining',
    ],
    sla: '24-Hour Inspection',
    basePriceAED: 900,
    unitLabel: 'Area / 25 sqm',
    amcAvailable: false,
    warranty: 'Up to 5-Year System Warranty',
  },
  {
    id: 15,
    slug: 'renovation-works',
    name: 'Renovation Works',
    category: 'Interiors & Fit-out',
    shortDesc: 'Small apartment or a big house — turnkey remodeling, tiling, kitchens, baths & office fit-outs.',
    fullDesc:
      'Whether it is a small apartment or a big house, or a commercial corporate office, GTTS executes complete turnkey renovation works with one accountable in-house team covering civil, MEP, flooring, gypsum, carpentry, glass, and final deep cleaning.',
    image: '/images/services/renovation-works.jpg',
    highlights: [
      'Kitchen & luxury bathroom full remodeling',
      'Ceramic, porcelain, marble & wood flooring',
      'Office fit-outs, glass partitions & branding',
      'End-to-end project management & snag-free handover',
    ],
    sla: 'Free Site Consultation',
    basePriceAED: 2500,
    unitLabel: 'Room / Scope Package',
    amcAvailable: false,
    warranty: '1-Year Turnkey Warranty',
  },
  {
    id: 16,
    slug: 'mezzanine-floor',
    name: 'Mezzanine Floor',
    category: 'Steel & Civil',
    shortDesc: 'To get extra usable space — engineered structural steel mezzanine floors for warehouses & offices.',
    fullDesc:
      'To get extra usable space without relocating, Grace Tech engineers, fabricates, and installs load-rated structural steel mezzanine floors for Dubai warehouses, showrooms, workshops, and retail units — complete with staircases, handrails, decking, and lighting.',
    image: '/images/services/mezzanine-floor.jpg',
    highlights: [
      'Structural steel I-beam & H-beam fabrication',
      'Checkered plate, plywood or concrete deck options',
      'Safety stairs, handrails & pallet loading gates',
      'High-load industrial storage & office expansion',
    ],
    sla: '48-Hour Engineering Proposal',
    basePriceAED: 4800,
    unitLabel: 'Bay / 20 sqm Section',
    amcAvailable: false,
    warranty: '5-Year Structural Warranty',
  },
  {
    id: 17,
    slug: 'it-services',
    name: 'IT Services',
    category: 'General & IT',
    shortDesc: 'Web development / IT solutions — structured cabling, CCTV, networks, Wi-Fi & digital presence.',
    fullDesc:
      'Modern facilities depend on reliable connectivity and digital systems. GTTS provides structured Cat6/fiber cabling, enterprise Wi-Fi, CCTV security integration, biometric access control, server rack tidying, corporate web development, and ongoing IT support.',
    image: '/images/services/it-services.jpg',
    highlights: [
      'Corporate web development & maintenance solutions',
      'Structured Cat6/Fiber cabling & server rack setup',
      'CCTV cameras, NVR storage & remote viewing',
      'Biometric access control & enterprise Wi-Fi',
    ],
    sla: 'Same-Day Tech Support',
    basePriceAED: 450,
    unitLabel: 'System / Support Lot',
    amcAvailable: true,
    warranty: '6-Month Support Warranty',
  },
  {
    id: 18,
    slug: 'hvac-services',
    name: 'HVAC Services',
    category: 'HVAC & Cooling',
    shortDesc: 'Complete heating, ventilation & air conditioning design, installation, balancing & AMC.',
    fullDesc:
      'End-to-end commercial and residential HVAC services across Dubai. From VRF/VRV multi-split systems and fresh air handling units to rooftop package units and energy-saving smart thermostats, our HVAC division guarantees year-round climate precision.',
    image: '/images/services/hvac-services.jpg',
    highlights: [
      'VRF / VRV & rooftop package unit installation',
      'Ventilation, exhaust & ecology unit servicing',
      'Annual Maintenance Contracts (AMC) with SLA',
      'Indoor air quality testing & smart zoning controls',
    ],
    sla: '2–4 Hours Priority',
    basePriceAED: 350,
    unitLabel: 'Zone / System',
    amcAvailable: true,
    warranty: '1-Year Service Coverage',
  },
  {
    id: 19,
    slug: 'mep-services',
    name: 'MEP Services',
    category: 'MEP & Electrical',
    shortDesc: 'Integrated Mechanical, Electrical & Plumbing engineering, commissioning & facility AMC.',
    fullDesc:
      'Full-spectrum Mechanical, Electrical, and Plumbing (MEP) contracting and maintenance under one roof. Our multidisciplinary engineering teams coordinate seamlessly across commercial towers, industrial facilities, retail spaces, and luxury residences.',
    image: '/images/services/mep-services.jpg',
    highlights: [
      'Integrated mechanical, electrical & plumbing works',
      'Fire-fighting & emergency lighting maintenance',
      'Pump rooms, risers, manifolds & switchgear',
      'Preventative MEP Annual Maintenance Contracts',
    ],
    sla: '24/7 Contracted Support',
    basePriceAED: 600,
    unitLabel: 'Inspection / Scope',
    amcAvailable: true,
    warranty: '1-Year MEP Warranty',
  },
  {
    id: 20,
    slug: 'gate-and-barriers',
    name: 'Gate & Barriers',
    category: 'Doors & Gates',
    shortDesc: 'Automatic sliding gates, swing gates, intercom access & industrial perimeter security.',
    fullDesc:
      'Custom fabrication and full automation of sliding gates, double-swing villa gates, folding industrial gates, and perimeter security barriers. Built to withstand coastal humidity with heavy-duty Italian/European automation motors and smartphone access.',
    image: '/images/services/gate-and-barriers.jpg',
    highlights: [
      'Automated sliding, swing & folding steel gates',
      'Video intercom, keypad & mobile app control',
      'Motor upgrades, gear racks & safety beams',
      'Annual lubrication, calibration & safety audits',
    ],
    sla: 'Same-Day Service',
    basePriceAED: 580,
    unitLabel: 'Gate System',
    amcAvailable: true,
    warranty: '1-Year Automation Warranty',
  },
  {
    id: 21,
    slug: 'steel-fabrication',
    name: 'Steel Fabrication',
    category: 'Steel & Civil',
    shortDesc: 'Heavy structural steel, warehouse portals, canopies, car parking shades & staircases.',
    fullDesc:
      'Precision structural steel fabrication engineered in our Ras Al Khor facility. We deliver portal frames, car parking shade structures, industrial canopies, steel staircases, pipe supports, and architectural metalwork erected safely on site across the UAE.',
    image: '/images/services/steel-fabrication.jpg',
    highlights: [
      'Structural steel frames, columns & roof trusses',
      'Car parking shades & industrial warehouse canopies',
      'Fire-escape staircases & heavy catwalk gratings',
      'On-site rigging, welding & anti-corrosion coating',
    ],
    sla: '48-Hour Engineering Quote',
    basePriceAED: 1200,
    unitLabel: 'Structural Lot',
    amcAvailable: false,
    warranty: '5-Year Structural Integrity',
  },
  {
    id: 22,
    slug: 'civil-works',
    name: 'Civil Works',
    category: 'Steel & Civil',
    shortDesc: 'Blockwork, plastering, concrete pads, paving interlocks, excavation & structural repairs.',
    fullDesc:
      'Dependable civil engineering and masonry services for commercial, industrial, and villa projects in Dubai. We handle concrete equipment plinths, blockwork, plastering, interlock paving, compound walls, structural crack injection, and demolition works.',
    image: '/images/services/civil-works.jpg',
    highlights: [
      'Concrete foundations, machine pads & ramps',
      'AAC blockwork, plastering & boundary walls',
      'Interlock paving, kerbstones & asphalt patching',
      'Structural spalling repair & core cutting',
    ],
    sla: '24-Hour Site Survey',
    basePriceAED: 850,
    unitLabel: 'Work Package',
    amcAvailable: false,
    warranty: '1-Year Civil Warranty',
  },
  {
    id: 23,
    slug: 'cleaning-services',
    name: 'Cleaning Services',
    category: 'General & IT',
    shortDesc: 'Residential, corporate office, post-construction deep cleaning & high-level glass care.',
    fullDesc:
      'Spotless residential and corporate cleaning delivered by background-verified crews using eco-safe hospital-grade solutions. Specializing in villa move-in/out deep cleaning, post-renovation dust removal, kitchen degreasing, upholstery, and water tank disinfection.',
    image: '/images/services/cleaning-services.jpg',
    highlights: [
      'Villa & apartment deep move-in/move-out cleaning',
      'Corporate office daily & scheduled janitorial teams',
      'Post-construction & renovation handover cleanup',
      'Water tank cleaning & kitchen exhaust degreasing',
    ],
    sla: 'Same-Day Dispatch',
    basePriceAED: 290,
    unitLabel: 'Area / Team Session',
    amcAvailable: true,
    warranty: '100% Spotless Satisfaction',
  },
  {
    id: 24,
    slug: 'general-maintenance',
    name: 'General Maintenance',
    category: 'General & IT',
    shortDesc: 'All-in-one preventative & reactive facility care on Annual Maintenance Contract (AMC) basis.',
    fullDesc:
      'Comprehensive general maintenance covering every technical corner of your home, building, or commercial facility. One dedicated call center open 7 days a week coordinates HVAC, electrical, plumbing, civil, carpentry, painting, and cleaning under tailored AMC plans.',
    image: '/images/services/general-maintenance.jpg',
    highlights: [
      'Single-point Annual Maintenance Contracts (AMC)',
      'Scheduled quarterly preventative inspections',
      'Dedicated 7-day customer care & reporting desk',
      'Fixed transparent SLAs for corporate portfolios',
    ],
    sla: '24/7 Priority AMC Desk',
    basePriceAED: 390,
    unitLabel: 'Monthly / Visit Scope',
    amcAvailable: true,
    warranty: 'Full AMC Coverage',
  },
];

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  'All',
  'HVAC & Cooling',
  'MEP & Electrical',
  'Steel & Civil',
  'Doors & Gates',
  'Interiors & Fit-out',
  'General & IT',
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Browse Services',
    description:
      'We provide all these services at your door step as one-stop solutions. Pick up the services you required and let us know.',
  },
  {
    step: '02',
    title: 'Schedule Service',
    description:
      'Schedule the service as per your convenience. We always ask you to choose your time and your day. We will manage our services as per your requirements.',
  },
  {
    step: '03',
    title: 'Book Service',
    description:
      'Fill the contact form and book your services. We will update our schedule and confirm delivery as soon as we receive your query.',
  },
  {
    step: '04',
    title: 'Resolves Issues',
    description:
      'Our serviceman will be at your door step as per the schedule. We will ensure that your issue is resolved in the committed time frame.',
  },
];

export const WHY_CHOOSE_US = [
  {
    title: 'Verified Professionals',
    description:
      'We always do third-party check of our staff to ensure the trusted and expert person is working in our company.',
    metric: '100% Vetted Crew',
  },
  {
    title: 'Insured Work',
    description:
      'We are ready to pay if any damage occurs during our service delivery.',
    metric: 'Zero-Risk Guarantee',
  },
  {
    title: 'Satisfaction Guaranteed',
    description:
      'We always assure you that we will deliver you the satisfactory solution at reasonable prices.',
    metric: '4.9 / 5 Client Rating',
  },
  {
    title: 'Easy Payment',
    description:
      'Payment of services is always bent to take care of your convenience.',
    metric: 'Card, Cash & Corporate Billing',
  },
];

export interface ClientBrand {
  name: string;
  subtitle: string;
  sector: string;
  accent: string;
  style: 'serif' | 'bold' | 'italic' | 'mono' | 'crest';
}

export const CLIENTS: ClientBrand[] = [
  { name: 'Essilor', subtitle: 'Optical Leader', sector: 'Healthcare & Manufacturing', accent: '#2563EB', style: 'italic' },
  { name: 'CMS Printing Press', subtitle: 'Dubai Print Group', sector: 'Industrial Printing', accent: '#EAB308', style: 'bold' },
  { name: 'Eagles Nest', subtitle: 'Hospitality & Residences', sector: 'Property Management', accent: '#38BDF8', style: 'crest' },
  { name: 'Ford', subtitle: 'Go Further', sector: 'Automotive', accent: '#1D4ED8', style: 'italic' },
  { name: 'Hydro', subtitle: 'Aluminium Solutions', sector: 'Industrial & Metals', accent: '#0EA5E9', style: 'bold' },
  { name: 'Invotech', subtitle: 'Smart Engineering', sector: 'Technology & Controls', accent: '#FACC15', style: 'mono' },
  { name: 'Jaguar', subtitle: 'Luxury Motors', sector: 'Automotive', accent: '#CBD5E1', style: 'serif' },
  { name: 'Land Rover', subtitle: 'Above & Beyond', sector: 'Automotive', accent: '#22C55E', style: 'crest' },
  { name: 'MAN TopUsed', subtitle: 'Commercial Vehicles', sector: 'Fleet & Logistics', accent: '#EF4444', style: 'bold' },
  { name: 'Al Tayer Motors', subtitle: 'Showroom Operations', sector: 'Automotive Retail', accent: '#2563EB', style: 'bold' },
  { name: 'Ras Al Khor Logistics', subtitle: 'Industrial Hub', sector: 'Warehousing', accent: '#F59E0B', style: 'mono' },
  { name: 'Emirates Industrial Co.', subtitle: 'Facility Partner', sector: 'Manufacturing', accent: '#38BDF8', style: 'bold' },
  { name: 'Dubai Creek Towers', subtitle: 'Commercial AMC', sector: 'Real Estate', accent: '#60A5FA', style: 'serif' },
  { name: 'Desert Star Contracting', subtitle: 'Civil & Steel', sector: 'Construction', accent: '#FACC15', style: 'crest' },
  { name: 'Gulf Cold Storage', subtitle: 'Chiller & HVAC AMC', sector: 'Cold Chain', accent: '#06B6D4', style: 'mono' },
  { name: 'Crescent Interiors', subtitle: 'Fit-out Solutions', sector: 'Commercial Design', accent: '#A855F7', style: 'italic' },
];

export const TESTIMONIALS = [
  {
    name: 'Rajesh Nair',
    role: 'Facilities Lead, CMS Printing Press',
    location: 'Al Quoz, Dubai',
    rating: 5,
    quote:
      'Grace Tech has handled our industrial AC, electrical panels, and duct work under an Annual Maintenance Contract for over six years. Their technicians respond fast and solve root causes on the first visit.',
    service: 'MEP & HVAC AMC',
  },
  {
    name: 'Amina Al Mansoori',
    role: 'Homeowner, Villa Maintenance',
    location: 'Jumeirah, Dubai',
    rating: 5,
    quote:
      'Having one trusted team open 7 days a week for AC repair, garage door servicing, painting, and plumbing makes life so much easier. Polite crew, tidy cleanup, and fair transparent pricing.',
    service: 'General Maintenance & AC',
  },
  {
    name: 'David Henderson',
    role: 'Operations Manager',
    location: 'Ras Al Khor, Dubai',
    rating: 5,
    quote:
      'GTTS fabricated and erected our steel mezzanine floor and upgraded two automatic parking barriers ahead of schedule. Their structural quality and engineering discipline truly stand out.',
    service: 'Mezzanine & Gate Barriers',
  },
];

export interface BlogArticle {
  id: number;
  title: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  excerpt: string;
  content: string[];
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 1,
    title: 'How Quarterly HVAC AMC Cuts Summer DEWA Cooling Costs by Up to 28%',
    category: 'HVAC & Cooling',
    date: 'November 18, 2026',
    readTime: '4 min read',
    image: '/images/blog-ac-amc.jpg',
    excerpt:
      'Dusty condenser coils and unbalanced ducts force Dubai AC compressors to draw far more amperage. Learn the exact preventative checklist GTTS applies before peak heat.',
    content: [
      'In Dubai, air conditioning accounts for the largest share of both residential and commercial electricity consumption. During peak ambient temperatures exceeding 45°C, even a thin layer of desert dust insulating an outdoor condenser coil forces the compressor to work harder and cycle longer.',
      'Under a structured Grace Tech Annual Maintenance Contract (AMC), our HVAC crew executes a four-stage seasonal service: chemical coil washing, drain pan sanitization, refrigerant pressure verification, and electrical capacitor load testing.',
      'Equally important is duct integrity. Leaking GI duct joints inside false ceilings waste conditioned air above rooms that need it most. Sealing joints and balancing linear diffusers delivers cooler, quieter rooms while reducing energy draw by up to 28%.',
      'Whether you manage a corporate warehouse in Ras Al Khor or a family villa, proactive AMC servicing extends compressor lifespan by years and eliminates costly midnight breakdowns.',
    ],
  },
  {
    id: 2,
    title: 'Essential MEP Electrical Safety Checks Every Dubai Facility Should Pass',
    category: 'MEP & Electrical',
    date: 'October 29, 2026',
    readTime: '5 min read',
    image: '/images/blog-mep-safety.jpg',
    excerpt:
      'From thermal scanning distribution boards to testing earth-leakage RCCBs, discover the core checks that keep commercial and residential sites safe.',
    content: [
      'Electricity is an indispensable part of our lives, yet overloaded distribution boards, loose neutral terminations, and aged breakers often give zero visible warning before tripping or arcing.',
      'Grace Tech MEP engineers recommend annual thermal imaging scans across every main and sub-distribution panel. Hotspots immediately highlight corroded lugs or unbalanced three-phase loads long before a blackout occurs.',
      'Testing RCCB/ELCB trip times, verifying water heater isolator ratings, and keeping emergency exit lighting batteries fresh are simple preventative tasks that fulfill insurance requirements and protect occupants around the clock.',
      'Our in-house, third-party verified electricians carry calibrated multimeters, insulation testers, and certified replacement breakers for rapid single-visit remediation.',
    ],
  },
  {
    id: 3,
    title: 'Maximizing Warehouse Capacity with Engineered Steel Mezzanine Floors',
    category: 'Steel Fabrication',
    date: 'September 14, 2026',
    readTime: '4 min read',
    image: '/images/blog-steel-fab.jpg',
    excerpt:
      'Before signing an expensive second warehouse lease in Dubai, learn how custom steel mezzanine decks unlock up to 80% more usable operational floor area.',
    content: [
      'Growing businesses in Ras Al Khor, Al Quoz, and Jebel Ali frequently outgrow their floor space while still having generous vertical clearance under the warehouse roof.',
      'A custom-engineered structural steel mezzanine floor from Grace Tech Technical Services doubles usable square footage for offices, light assembly, or high-density inventory storage — at a fraction of the cost and disruption of relocating.',
      'Every mezzanine starts at our Dubai steel workshop with load-rated I-beam calculations, certified MIG/TIG welds, anti-corrosion primer, and modular bolted connections that install cleanly on site with staircases, handrails, and safety loading gates.',
      'Combine the mezzanine build with our in-house gypsum partitions, LED lighting, and HVAC extension for a single-contractor turnkey handover.',
    ],
  },
];

export const VALUES_LIST = [
  'Customer Focus',
  'Team Work & Relationship',
  'Deliver the Promise',
  'Adding Value to Customers',
  'Continuous Training',
  'Innovation & Perfection',
];
