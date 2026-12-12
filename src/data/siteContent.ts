export type ServiceCategoryId =
  | "industrial-commercial"
  | "residential"
  | "specialist-feature"
  | "bathroom-renovations";

export interface ServiceItem {
  id: ServiceCategoryId;
  title: string;
  summary: string;
  scope: string[];
  positioning: string;
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
}

export interface FeatureTechnique {
  id: string;
  label: string;
  title: string;
  description: string;
  jointTolerance: string;
  substrateNote: string;
  application: string;
  patternType: "herringbone" | "mitered" | "mosaic" | "bookmatched";
}

export interface ProjectEntry {
  id: string;
  title: string;
  category: ServiceCategoryId;
  categoryLabel: string;
  location: string;
  format: string;
  summary: string;
  image: string;
  imageAlt: string;
  isSample: boolean;
}

export interface ClientReferenceEntry {
  id: string;
  name: string;
  sector: string;
  logoId: "skande" | "fjord" | "atelier" | "eiendom";
  isSample: boolean;
}

export interface TestimonialEntry {
  id: string;
  quote: string;
  attribution: string;
  projectType: string;
  isSample: boolean;
}

export const siteMeta = {
  brandName: "DAKIFLIS",
  logoImage: "/images/dakiflis-logo.png",
  markImage: "/images/dakiflis-mark.png",
  country: "Norway",
  heroHeadlineLine1: "Beyond Ordinary",
  heroHeadlineLine2: "Tiling.",
  heroSupporting:
    "Expert tiling solutions. Exceptional craftsmanship. From large-scale projects to intricate details.",
  heroCta: "Discuss a project",
  heroImage: "/images/hero-tiling.jpg",
  heroImageAlt:
    "Minimalist Nordic architectural hall with large-format dark slate floor tiles and limestone wall cladding in raking daylight",
  navigation: [
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Clients", href: "#clients" },
    { label: "Contact", href: "#contact" },
  ],
};

export const aboutContent = {
  headingLine1: "One specialist,",
  headingLine2: "built for scale.",
  leadStatement:
    "Led by an experienced Norwegian tiling specialist, each commission is delivered hands-on — partnering with trusted trade colleagues whenever project scale demands.",
  paragraphs: [
    "Good tiling is defined long before the first tile leaves its crate. Subfloor flatness, moisture barriers, expansion tolerances, and joint alignment across rooms determine whether a surface lasts decades without movement or lippage.",
    "We operate without corporate layers. You work directly with the specialist planning the layout, cutting the miters, and signing off every joint — supported by a curated network of vetted Norwegian tilers and plumbers for larger commercial or full-renovation scopes.",
  ],
  principles: [
    {
      title: "Direct accountability",
      detail:
        "One lead craftsman oversees layout geometry, material inspection, and final handover from start to finish.",
    },
    {
      title: "Flexible project capacity",
      detail:
        "Single-specialist precision for bespoke residential rooms, scaled with trusted colleagues for commercial halls.",
    },
    {
      title: "Technical preparation",
      detail:
        "Laser-leveled substrates, calibrated adhesives, and documented wet-room waterproofing before visible work begins.",
    },
    {
      title: "Architectural dialogue",
      detail:
        "Working alongside builders, architects, and private homeowners to align grout lines with doors, drains, and light.",
    },
  ],
  image: "/images/about-craft.jpg",
  imageAlt:
    "Close-up of a master tiler aligning dark slate tiles with a steel notched trowel and leveling clip",
};

export const servicesContent: {
  headingLine1: string;
  headingLine2: string;
  intro: string;
  items: ServiceItem[];
  featureTechniques: FeatureTechnique[];
} = {
  headingLine1: "Four disciplines,",
  headingLine2: "one standard.",
  intro:
    "From high-traffic commercial floors to intricate mitered details and complete bathroom renovations, every discipline receives the same structural rigor.",
  items: [
    {
      id: "industrial-commercial",
      title: "Industrial & Commercial Tiling",
      summary:
        "Reliable specialist execution for high-traffic public interiors, retail spaces, hospitality lobbies, and demanding technical environments.",
      scope: [
        "Commercial flooring & circulation zones",
        "Large-format rectified porcelain slabs",
        "Industrial & heavy-load installations",
        "Public buildings & architectural lobbies",
      ],
      positioning:
        "Planned for tight schedules, strict flatness tolerances, and uninterrupted durability under daily commercial load.",
      image: "/images/service-commercial.jpg",
      imageAlt:
        "Expansive minimalist Norwegian commercial lobby laid with large-format dark stone floor tiles",
      imageWidth: 1200,
      imageHeight: 900,
    },
    {
      id: "residential",
      title: "Residential Tiling",
      summary:
        "Clean, enduring floor and wall tiling across private homes, kitchens, hallways, and living spaces in both new builds and renovations.",
      scope: [
        "Continuous living & kitchen floors",
        "Wall tiling & architectural plinths",
        "New-build residential developments",
        "Private home upgrades & extensions",
      ],
      positioning:
        "Executed with quiet precision so tile planes, skirtings, and thresholds sit flush with the architecture of the home.",
      image: "/images/service-residential.jpg",
      imageAlt:
        "Modern Norwegian residential living and kitchen space with matte large-format stone floor tiling",
      imageWidth: 1200,
      imageHeight: 900,
    },
    {
      id: "specialist-feature",
      title: "Bespoke & Feature Tiling",
      summary:
        "Detail-intensive architectural installations requiring custom layout math, complex cuts, and bespoke surface transitions beyond standard tiling.",
      scope: [
        "Herringbone, chevron & geometric layouts",
        "45-degree mitered corners & reveals",
        "Intricate mosaic & curved planes",
        "Bespoke feature walls & hearths",
      ],
      positioning:
        "Built for projects where the tilework itself is the focal architectural surface and every millimeter shows.",
      image: "/images/service-specialist.jpg",
      imageAlt:
        "Recessed architectural feature wall combining herringbone mosaic tilework and mitered basalt corners",
      imageWidth: 960,
      imageHeight: 1280,
    },
    {
      id: "bathroom-renovations",
      title: "Bathroom Renovations",
      summary:
        "Complete end-to-end bathroom transformations uniting wet-room waterproofing, tiling, plumbing, and sanitary installation under coordinated execution.",
      scope: [
        "Full bathroom & wet-room renovations",
        "Certified membrane & slope construction",
        "Plumbing & sanitary fixture installation",
        "Recessed niches, linear drains & finishing",
      ],
      positioning:
        "One cohesive sequence from demolition and plumbing rough-in through membrane testing, stone setting, and final fixture commissioning.",
      image: "/images/service-bathroom.jpg",
      imageAlt:
        "Minimalist Nordic wet-room bathroom with floor-to-ceiling matte stone tiles, recessed niche, and linear floor drain",
      imageWidth: 1200,
      imageHeight: 900,
    },
  ],
  featureTechniques: [
    {
      id: "herringbone",
      label: "Herringbone & Chevron",
      title: "Axial symmetry across walls and floors",
      description:
        "Center-line calibration ensures full, balanced cuts at perimeter walls, niches, and thresholds with uniform joint width throughout.",
      jointTolerance: "1.5 mm calibrated joint",
      substrateNote: "Laser-mapped reference axis prior to adhesive bed",
      application: "Feature walls, entry galleries, wet-room focal zones",
      patternType: "herringbone",
    },
    {
      id: "mitered",
      label: "45° Mitered Edges",
      title: "Seamless stone-like corners without metal trim",
      description:
        "Wet-cut and diamond-honed 45-degree miters bonded with color-matched resin create monolithic corners around niches, benches, and window reveals.",
      jointTolerance: "0.8 mm resin-filled arris",
      substrateNote: "Rigid corner reinforcement and back-buttered edges",
      application: "Shower niches, window jambs, architectural plinths",
      patternType: "mitered",
    },
    {
      id: "mosaic",
      label: "Mosaic & Curves",
      title: "Sheet-matched transitions and contoured radii",
      description:
        "Micro-format tiles and curved wet-room walls are dry-laid and staggered so sheet seams disappear completely under raking light.",
      jointTolerance: "1.0 – 2.0 mm uniform grid",
      substrateNote: "Skim-coated substrate contoured to constant radius",
      application: "Curved shower enclosures, spa benches, custom backsplashes",
      patternType: "mosaic",
    },
    {
      id: "bookmatched",
      label: "Large-Format Walls",
      title: "Continuous planes with minimal interruption",
      description:
        "Oversized porcelain and stone slabs up to 1200 × 2400 mm are mechanically leveled and back-buttered for full-contact adhesion across tall walls.",
      jointTolerance: "1.5 mm rectified seam",
      substrateNote: "100% solid-bed notched coverage and vacuum handling",
      application: "Double-height lobbies, fireplace walls, monolithic bathrooms",
      patternType: "bookmatched",
    },
  ],
};

export const clientsContent = {
  headingLine1: "Selected work",
  headingLine2: "and clients.",
  intro:
    "Selected tiling and renovation work across commercial, residential, and feature projects—alongside the clients and builders we partner with.",
  projects: [
    {
      id: "proj-commercial-atrium",
      title: "Public Atrium & Gallery Floor",
      category: "industrial-commercial",
      categoryLabel: "Industrial & Commercial",
      location: "Oslo",
      format: "1200 × 1200 mm Honed Porcelain",
      summary:
        "Continuous large-format floor installation engineered for high footfall and uninterrupted sightlines along tall perimeter glazing.",
      image: "/images/service-commercial.jpg",
      imageAlt:
        "Large-format monochrome commercial lobby floor with long perspective grout alignment",
      isSample: true,
    },
    {
      id: "proj-specialist-alcove",
      title: "Mitered Basalt & Herringbone Alcove",
      category: "specialist-feature",
      categoryLabel: "Bespoke & Feature Tiling",
      location: "Frogner, Oslo",
      format: "Honed Basalt & Fine Ceramic",
      summary:
        "Recessed architectural wall framing precision herringbone ceramic inserts inside mitered dark stone surrounds.",
      image: "/images/service-specialist.jpg",
      imageAlt:
        "Mitered dark basalt surround framing precision herringbone feature tilework",
      isSample: true,
    },
    {
      id: "proj-residential-living",
      title: "Monolithic Kitchen & Living Plinth",
      category: "residential",
      categoryLabel: "Residential Tiling",
      location: "Bærum, Akershus",
      format: "900 × 900 mm Matte Limestone-Look",
      summary:
        "Seamless residential floor plane extending across kitchen, hallway, and flush-set stone skirting.",
      image: "/images/service-residential.jpg",
      imageAlt:
        "Residential Nordic kitchen and living space with continuous matte stone-look floor tiles",
      isSample: true,
    },
    {
      id: "proj-bathroom-wetroom",
      title: "Slate Wet-Room & Sanitary Suite",
      category: "bathroom-renovations",
      categoryLabel: "Bathroom Renovations",
      location: "Asker, Akershus",
      format: "600 × 1200 mm Slate & Linear Drain",
      summary:
        "Complete bathroom renovation integrating waterproofing, envelope-cut floor falls, plumbing rough-in, and wall-hung sanitary fixtures.",
      image: "/images/service-bathroom.jpg",
      imageAlt:
        "Monochrome slate wet-room bathroom with recessed niche and flush floor drain",
      isSample: true,
    },
  ] as ProjectEntry[],
  clientReferences: [
    {
      id: "client-skande",
      name: "Skande Bygg AS",
      sector: "Commercial Contractor",
      logoId: "skande",
      isSample: true,
    },
    {
      id: "client-fjord",
      name: "Fjord Entreprenør",
      sector: "General Contractor",
      logoId: "fjord",
      isSample: true,
    },
    {
      id: "client-atelier",
      name: "Atelier Vest",
      sector: "Architectural Studio",
      logoId: "atelier",
      isSample: true,
    },
    {
      id: "client-eiendom",
      name: "Nordic Eiendom Drift",
      sector: "Property Maintenance",
      logoId: "eiendom",
      isSample: true,
    },
  ] as ClientReferenceEntry[],
  testimonials: [
    {
      id: "test-1",
      quote:
        "We renovated our whole bathroom and were dreading the disruption, but the process felt surprisingly calm. Everything was explained clearly, the house was left tidy each evening, and the finished shower and floor look fantastic.",
      attribution: "Henrik Solberg",
      projectType: "Homeowner, Nordstrand — Bathroom Renovation",
      isSample: true,
    },
    {
      id: "test-2",
      quote:
        "Having one specialist take full ownership of our main lobby floor made the build schedule far easier to manage. They hit every milestone, worked smoothly alongside the other trades, and handed over with zero snags.",
      attribution: "Maren Lindqvist",
      projectType: "Project Manager — Commercial Tiling",
      isSample: true,
    },
    {
      id: "test-3",
      quote:
        "The recessed herringbone wall and 45-degree mitered basalt reveals lined up cleanly with the surrounding joinery. Working with a tiler who genuinely reads architectural drawings and cares about joint geometry makes all the difference.",
      attribution: "Jonas Vestergaard",
      projectType: "Senior Interior Architect — Bespoke & Feature Tiling",
      isSample: true,
    },
    {
      id: "test-4",
      quote:
        "We wanted the same stone tiles running straight from the hallway into the kitchen without metal strips at the doorways. The lines flow right through the ground floor, and everything sits completely flat underfoot.",
      attribution: "Ingrid Haugen",
      projectType: "Homeowner, Bærum — Residential Tiling",
      isSample: true,
    },
  ] as TestimonialEntry[],
};

export const contactContent = {
  headingLine1: "Discuss your",
  headingLine2: "next project.",
  intro:
    "Share brief details about your space, timeline, and location. We respond directly to arrange a site review or technical estimate.",
  serviceAreaLabel: "Service area",
  serviceAreaValue: "Norway - Oslo & Akershus region",
  emailLabel: "Direct email",
  emailValue: "post@dakiflis.no",
  phoneLabel: "Telephone",
  phoneValue: "+47 966 55 658",
  footerStatement:
    "DAKIFLIS delivers specialist tiling and bathroom renovations across Norway — from large-scale commercial floors to intricate architectural details. Every project is overseen hands-on from initial layout geometry to final joint inspection.",
};
