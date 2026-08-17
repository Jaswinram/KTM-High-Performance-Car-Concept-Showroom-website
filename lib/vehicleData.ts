export interface Hotspot {
  id: string;
  number: string;
  title: string;
  description: string;
  position: { x: number; y: number }; // percentage coords on desktop image
  detailImage?: string;
}

export interface Specification {
  label: string;
  value: string;
  unit: string;
  isPlaceholder: boolean;
  description: string;
}

export interface EngineeringPoint {
  id: string;
  name: string;
  category: string;
  description: string;
  specs: string;
  frameIndex: number;
}

export interface ConfigOption {
  id: string;
  name: string;
  colorHex?: string;
  description: string;
  imageOverlay?: string;
  finish?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "all" | "exterior" | "interior" | "engineering" | "track";
  image: string;
  aspect: "landscape" | "portrait" | "wide";
  subtitle: string;
}

export const VEHICLE_DATA = {
  modelName: "KTM CONCEPT HYPER-GT",
  tagline: "MEET THE MACHINE.",
  conceptDisclaimer:
    "CONCEPT VEHICLE SHOWROOM — NOT AFFILIATED WITH OR OPERATED BY KTM AG. ALL SPECIFICATIONS AND CONFIGURATIONS ARE CONCEPTUAL DEMONSTRATION PLACEHOLDERS.",

  hero: {
    label: "KTM PERFORMANCE SHOWROOM",
    headline: ["MEET", "THE MACHINE."],
    subheadline: "Explore performance, design and technology in an interactive digital showroom.",
    primaryCta: "EXPLORE THE CAR",
    secondaryCta: "BOOK A TEST DRIVE",
    scrollIndicator: "SCROLL TO EXPLORE",
  },

  specs: [
    {
      label: "POWER",
      value: "580+",
      unit: "HP",
      isPlaceholder: true,
      description: "Concept Twin-Turbocharged Powertrain with electric torque-fill",
    },
    {
      label: "0–100 KM/H",
      value: "2.8",
      unit: "SEC",
      isPlaceholder: true,
      description: "Optimized launch control and all-wheel mechanical traction",
    },
    {
      label: "TOP SPEED",
      value: "320+",
      unit: "KM/H",
      isPlaceholder: true,
      description: "Aerodynamically tuned maximum straight-line velocity",
    },
    {
      label: "TORQUE",
      value: "680",
      unit: "NM",
      isPlaceholder: true,
      description: "Instant torque delivery from dual-stage boost charging",
    },
    {
      label: "DRY WEIGHT",
      value: "1,048",
      unit: "KG",
      isPlaceholder: true,
      description: "Full carbon-fiber monocoque with motorsport-grade honeycomb core",
    },
    {
      label: "DOWNFORCE",
      value: "620",
      unit: "KG",
      isPlaceholder: true,
      description: "Active rear aero wing and Venturi underbody tunnels at 240 km/h",
    },
  ] as Specification[],

  hotspots: [
    {
      id: "headlights",
      number: "01",
      title: "LED HEADLIGHTS",
      description: "Sharp illumination designed for maximum presence with dynamic matrix beam technology.",
      position: { x: 30, y: 52 },
      detailImage: "/images/exterior/front-angle.jpg",
    },
    {
      id: "aero-body",
      number: "02",
      title: "AERODYNAMIC BODY",
      description: "Every carbon-fiber surface is sculpted by wind tunnel dynamics for laminar airflow.",
      position: { x: 50, y: 44 },
      detailImage: "/images/exterior/side-aero.jpg",
    },
    {
      id: "wheels",
      number: "03",
      title: "PERFORMANCE WHEELS",
      description: "Engineered for uncompromising lateral control, ultra-light rotational mass, and massive grip.",
      position: { x: 57, y: 62 },
      detailImage: "/images/exterior/side-aero.jpg",
    },
    {
      id: "rear-design",
      number: "04",
      title: "REAR DESIGN",
      description: "A powerful aggressive signature with active aero wing and wide Venturi diffuser blades.",
      position: { x: 82, y: 48 },
      detailImage: "/images/exterior/rear-diffuser.jpg",
    },
  ] as Hotspot[],

  exteriorDesign: {
    headline: ["DESIGNED TO", "BE SEEN."],
    intro:
      "A silhouette forged directly from motorsport heritage. Aggressive angles meet aerodynamic perfection in every panel.",
    features: [
      {
        id: "front",
        title: "AGGRESSIVE FRONT",
        description: "Designed to command immediate track and road attention with signature KTM sharp aero intakes.",
        stat: "Active Splitter",
      },
      {
        id: "profile",
        title: "AERODYNAMIC PROFILE",
        description: "Form shaped entirely by high-downforce performance requirements and drag minimization.",
        stat: "0.31 Cd",
      },
      {
        id: "lighting",
        title: "SIGNATURE LIGHTING",
        description: "Laser-focused LED geometry that carves through low-visibility conditions with attitude.",
        stat: "Matrix LED",
      },
      {
        id: "wheels",
        title: "PERFORMANCE WHEELS",
        description: "Center-lock forged magnesium alloys wrapped in bespoke semi-slick compound tires.",
        stat: "19\" Front / 20\" Rear",
      },
    ],
  },

  interior: {
    headline: "STEP INSIDE.",
    subtitle: "A stripped-down, focused cockpit engineered to amplify the raw connection between human and machine.",
    cta: "EXPLORE THE COCKPIT",
    features: [
      {
        title: "Formula-Style Steering Wheel",
        desc: "Integrated telemetry display, drive mode selectors, and quick-shift carbon paddles.",
      },
      {
        title: "Digital Driver Matrix",
        desc: "High-contrast OLED cluster providing instant g-force, tire temps, and lap delta data.",
      },
      {
        title: "Carbon Monocoque Bucket Seats",
        desc: "Anatomically molded shells with 4-point race harnesses and alcantara bolsters.",
      },
      {
        title: "Minimalist Center Console",
        desc: "Machined billet aluminum dials, push-to-pass boost switch, and fire suppression toggle.",
      },
    ],
  },

  engineering: {
    headline: "ENGINEERED WITH PURPOSE.",
    subheadline: "Performance is built into every single component from chassis to exhaust.",
    systems: [
      {
        id: "engine",
        name: "MID-MOUNT TWIN-TURBO ENGINE",
        category: "POWERTRAIN",
        description: "Compact high-revving configuration positioned low in the chassis for optimal center of gravity.",
        specs: "Dry-sump lubrication, bespoke titanium exhaust manifolds",
        frameIndex: 60,
      },
      {
        id: "transmission",
        name: "7-SPEED SEQUENTIAL GEARBOX",
        category: "DRIVETRAIN",
        description: "Lightning-fast 40ms gear transitions with straight-cut dog rings and electronic rev-matching.",
        specs: "Electro-hydraulic actuation, mechanical LSD",
        frameIndex: 65,
      },
      {
        id: "suspension",
        name: "PUSHROD DOUBLE-WISHBONE",
        category: "CHASSIS",
        description: "Inboard multi-way adjustable dampers directly derived from KTM GT racing prototypes.",
        specs: "Titanium linkages, 3-stage adaptive ride height",
        frameIndex: 70,
      },
      {
        id: "brakes",
        name: "CARBON-CERAMIC BRAKE SYSTEM",
        category: "DECELERATION",
        description: "Massive 390mm ventilated discs clamped by 6-piston monoblock calipers for fade-free stopping.",
        specs: "390mm Front / 360mm Rear with brake duct cooling",
        frameIndex: 75,
      },
      {
        id: "cooling",
        name: "DUAL-VENTURI COOLING ARCHITECTURE",
        category: "THERMAL DYNAMICS",
        description: "NACA side ducts and roof scoop channels ram air directly across intercoolers and oil radiators.",
        specs: "High-volume charge-air heat exchangers",
        frameIndex: 80,
      },
    ] as EngineeringPoint[],
  },

  technology: [
    {
      id: "cockpit",
      title: "DIGITAL COCKPIT",
      highlight: "Information exactly where you need it.",
      description: "Dual panoramic displays tailored for zero distraction, instant telemetry, and rapid drive adjustments.",
      badge: "TELEMETRY OS",
    },
    {
      id: "controls",
      title: "DRIVER CONTROLS",
      highlight: "Designed around the driver.",
      description: "Tactile haptic feedback buttons and rotary knobs machined from solid aircraft-grade alloy.",
      badge: "HAPTIC INTERFACE",
    },
    {
      id: "safety",
      title: "ADVANCED SAFETY",
      highlight: "Confidence on every journey.",
      description: "Multi-stage motorsport traction management, integrated roll-cage cell, and emergency cut-off systems.",
      badge: "FIA-GRADE CELL",
    },
    {
      id: "systems",
      title: "PERFORMANCE SYSTEMS",
      highlight: "Technology working behind the scenes.",
      description: "Real-time yaw analysis, predictive torque vectoring, and active aerodynamic angle-of-attack management.",
      badge: "VECTORING AI",
    },
  ],

  configurator: {
    headline: "MAKE IT YOURS.",
    subheadline: "Tailor the concept KTM supercar to your individual aesthetic and track preferences.",
    colors: [
      {
        id: "ktm-orange",
        name: "Ready to Race Orange",
        colorHex: "#FF6600",
        finish: "Gloss Metallic",
        description: "The unmistakable iconic KTM performance hue with metallic gold fleck.",
      },
      {
        id: "stealth-black",
        name: "Stealth Matte Carbon",
        colorHex: "#141414",
        finish: "Satin Carbon",
        description: "Exposed matte twill carbon-fiber with deep dark charcoal satin clearcoat.",
      },
      {
        id: "cyber-white",
        name: "Cyber Arctic Pearl",
        colorHex: "#EAECEF",
        finish: "Pearlescent Tri-Coat",
        description: "Pristine white with ice-blue pearlescent undertones and contrast black aero.",
      },
      {
        id: "titanium-silver",
        name: "Liquid Titanium Silver",
        colorHex: "#686D76",
        finish: "Liquid Metal",
        description: "High-reflectivity silver evoking prototype endurance racing machinery.",
      },
    ] as ConfigOption[],

    wheels: [
      {
        id: "track-forged",
        name: "Forged Track-Spec (Satin Black)",
        description: "Ultra-light 10-spoke forged aluminum with high brake ventilation clearance.",
      },
      {
        id: "aero-carbon",
        name: "Aero Carbon Blade",
        description: "Carbon composite aerodynamic wheel covers designed to reduce wheel-well turbulence.",
      },
      {
        id: "monoblock-bronze",
        name: "Monoblock Lightweight (Liquid Bronze)",
        description: "Motorsport bronze finish engineered with deep concave geometry.",
      },
    ] as ConfigOption[],

    interiors: [
      {
        id: "alcantara-orange",
        name: "Alcantara & KTM Orange Accent",
        description: "Deep black microsuede with KTM orange contrast stitching and orange seatbelt harnesses.",
      },
      {
        id: "pure-carbon-stealth",
        name: "Full Carbon & Matte Nappa",
        description: "Raw matte carbon fiber panels matched with dark charcoal perforated leather.",
      },
      {
        id: "heritage-two-tone",
        name: "Heritage Racing Two-Tone",
        description: "Dual-tone black and titanium gray cockpit with anodized orange billet accents.",
      },
    ] as ConfigOption[],

    accents: [
      {
        id: "accent-orange",
        name: "Signature KTM Orange",
        colorHex: "#FF6600",
        description: "Aero blades, brake calipers, and mirror caps in vibrant KTM orange.",
      },
      {
        id: "accent-stealth",
        name: "Stealth Charcoal",
        colorHex: "#333333",
        description: "Monochrome understated black and graphite highlight package.",
      },
      {
        id: "accent-cyan",
        name: "Electric Cyan",
        colorHex: "#00E5FF",
        description: "Futuristic high-contrast neon cyan aerodynamic accents.",
      },
    ] as ConfigOption[],
  },

  gallery: [
    {
      id: "gal-1",
      title: "Showroom Presence",
      subtitle: "Front 3/4 beauty stance under atmospheric lighting",
      category: "exterior",
      image: "/images/gallery/gallery-1.jpg",
      aspect: "wide",
    },
    {
      id: "gal-2",
      title: "Active Aero Profile",
      subtitle: "Low-slung silhouette tuned for laminar flow",
      category: "exterior",
      image: "/images/gallery/gallery-2.jpg",
      aspect: "landscape",
    },
    {
      id: "gal-3",
      title: "Engineering X-Ray",
      subtitle: "Twin-turbo powertrain and suspension cutaway",
      category: "engineering",
      image: "/images/gallery/gallery-3.jpg",
      aspect: "portrait",
    },
    {
      id: "gal-4",
      title: "Cockpit Ingress",
      subtitle: "Driver-focused cabin with racing bucket seats",
      category: "interior",
      image: "/images/gallery/gallery-4.jpg",
      aspect: "landscape",
    },
    {
      id: "gal-5",
      title: "Digital Command Center",
      subtitle: "High-resolution telemetry screen and telemetry wheel",
      category: "interior",
      image: "/images/gallery/gallery-5.jpg",
      aspect: "portrait",
    },
    {
      id: "gal-6",
      title: "Rear Aero Diffuser",
      subtitle: "Venturi tunnels and dual exhaust signature",
      category: "exterior",
      image: "/images/gallery/gallery-6.jpg",
      aspect: "wide",
    },
    {
      id: "gal-7",
      title: "Signature Taillight Glow",
      subtitle: "Aggressive orange LED rear light bar",
      category: "exterior",
      image: "/images/gallery/gallery-7.jpg",
      aspect: "landscape",
    },
    {
      id: "gal-8",
      title: "Track Configuration",
      subtitle: "High downforce setup on wet reflection circuit",
      category: "track",
      image: "/images/gallery/gallery-8.jpg",
      aspect: "landscape",
    },
  ] as GalleryItem[],

  showroom: {
    headline: ["SEE IT.", "FEEL IT.", "DRIVE IT."],
    subheadline:
      "Experience the KTM high-performance concept vehicle in person at our flagship digital concept pavilion.",
    locationName: "KTM Performance Pavilion (Concept)",
    addressPlaceholder: "Circuit de la Performance, Pavillon No. 7, 5020 Salzburg Area (Concept Location)",
    hours: [
      { days: "Monday – Friday", time: "09:00 – 19:00 CET" },
      { days: "Saturday", time: "10:00 – 18:00 CET" },
      { days: "Sunday / VIP Appointments", time: "Private Track Booking Only" },
    ],
    contactPhone: "+43 (0) 662 000-KTM-00 (Concept Phone)",
    contactEmail: "showroom-concept@performance-ktm.demo",
    vipLoungeNote: "Private VIP lounge and custom configurator simulator available upon reservation.",
  },

  testDrive: {
    headline: ["READY TO", "DRIVE?"],
    subheadline: "Book a personalized one-on-one test-drive experience with our master track instructors.",
    variants: [
      "KTM Concept Hyper-GT (Standard Aero)",
      "KTM Concept Hyper-GT Track Edition (High Downforce)",
      "KTM Concept Hyper-GT Carbon Edition",
    ],
    experienceTypes: [
      "Closed Circuit High-Speed Experience",
      "Scenic Alpine Road Demonstration",
      "VIP Full Day Engineering Immersion",
    ],
  },

  closing: {
    headline: ["THE ROAD", "IS WAITING."],
    subheadline: "Experience KTM performance innovation in person.",
    primaryCta: "BOOK A TEST DRIVE",
    secondaryCta: "VISIT SHOWROOM",
  },
};
