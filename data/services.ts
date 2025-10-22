export type Service = {
  slug: string;
  title: string;
  shortDescription: string;
  overview: string;
  benefits: string[];
  heroCta?: string;
};

export const services: Service[] = [
  {
    slug: "emergency-plumbing",
    title: "Emergency Plumbing Services (24/7 Rapid-Response)",
    shortDescription:
      "On-call technicians ready day or night for burst pipes, major leaks, and sudden outages.",
    overview:
      "When the unexpected happens, our Orange County emergency team mobilizes within minutes with fully stocked trucks, water mitigation equipment, and digital updates from the field.",
    benefits: [
      "Live dispatchers route the nearest licensed tech in real time",
      "Water extraction, temporary repairs, and coordination with restoration partners",
      "Insurance-ready documentation with photos, videos, and repair scopes",
    ],
    heroCta: "Call for Emergency Dispatch",
  },
  {
    slug: "drain-and-sewer",
    title: "Drain & Sewer Cleaning",
    shortDescription:
      "Restore flow with camera inspections, hydro jetting, and eco-safe drain treatments.",
    overview:
      "Whether it’s a single fixture or a mainline, we diagnose the cause before clearing, preventing repeat clogs in coastal, hillside, and multi-unit properties.",
    benefits: [
      "Video inspection pinpoints roots, offsets, and scale build-up",
      "Hydro jetting and augering tailored to aged cast iron or newer ABS lines",
      "Enzyme and bio treatments keep drains clear between visits",
    ],
    heroCta: "Schedule Drain Clearing",
  },
  {
    slug: "hydro-jetting",
    title: "Hydro-Jetting & Pipe Clearing",
    shortDescription:
      "Industrial jetting technology scours away grease, scale, and sand without chemicals.",
    overview:
      "Ideal for restaurants, coastal homes, and HOA laterals, our calibrated jetting removes stubborn buildup while protecting delicate plumbing materials.",
    benefits: [
      "Adjustable PSI protects older pipes while eliminating tough blockages",
      "Rotating nozzles blast 360° for thorough cleaning from curb to cleanout",
      "Optional maintenance scheduling keeps high-traffic lines clear year-round",
    ],
    heroCta: "Request Hydro Jetting",
  },
  {
    slug: "water-heaters",
    title: "Water Heater Repair & Replacement (Tank & Tankless)",
    shortDescription:
      "Certified specialists for diagnostics, repairs, and upgrades to tankless or hybrid systems.",
    overview:
      "From quick igniter replacements to full system swaps, we right-size water heaters for coastal humidity, multi-story homes, and commercial demand.",
    benefits: [
      "Flush, descale, and recirculation tune-ups extend system life",
      "Tankless conversions include permitting, venting, and rebate guidance",
      "Smart leak monitoring and alert systems available for luxury installs",
    ],
    heroCta: "Book a Water Heater Tune-Up",
  },
  {
    slug: "leak-detection",
    title: "Leak Detection & Repair (Slab, Wall, Fixture)",
    shortDescription:
      "Acoustic, thermal, and tracer diagnostics to locate hidden leaks before they escalate.",
    overview:
      "Protect finishes, foundations, and HOA assets with non-invasive leak detection followed by targeted repairs that minimize demolition and downtime.",
    benefits: [
      "Techs employ FLIR thermal imaging, acoustics, and tracer dyes for accuracy",
      "Slab leak reroutes and epoxy lining options reduce tear-out",
      "Moisture mapping and reporting simplify insurance claims and board approvals",
    ],
    heroCta: "Start a Leak Investigation",
  },
  {
    slug: "fixture-upgrades",
    title: "Fixture Replacement & Upgrades (Toilets, Faucets, Etc.)",
    shortDescription:
      "Update fixtures with water-wise, designer selections installed with meticulous care.",
    overview:
      "Elevate kitchens, baths, and common areas with premium fixtures that meet CALGreen standards, improve efficiency, and protect against corrosion from coastal air.",
    benefits: [
      "Access to trade-only lines from Kohler, Brizo, Moen, and Toto",
      "Pressure-balancing and anti-scald compliance for multi-unit properties",
      "Disposal of old fixtures and sealing to prevent future leaks",
    ],
    heroCta: "Plan Your Fixture Upgrade",
  },
  {
    slug: "re-piping",
    title: "Re-Piping & Pipe Relining",
    shortDescription:
      "Whole-home re-pipes, targeted replacements, and trenchless relining for longevity.",
    overview:
      "We rebuild water distribution systems with corrosion-resistant materials and minimal disruption—ideal for aging coastal homes and HOA infrastructure.",
    benefits: [
      "PEX, copper, and CPVC solutions tailored to property needs and codes",
      "Trenchless epoxy relining reduces slab demo and accelerates timelines",
      "Water pressure balancing and shutoff upgrades installed simultaneously",
    ],
    heroCta: "Request a Re-Pipe Assessment",
  },
  {
    slug: "coastal-plumbing",
    title: "Coastal Property Plumbing Solutions",
    shortDescription:
      "Salt-air resistant upgrades and maintenance programs for seaside residences and rentals.",
    overview:
      "From Balboa Peninsula to Dana Point, we protect coastal plumbing with corrosion-resistant materials, smart filtration, and flood-prevention systems.",
    benefits: [
      "Marine-grade fixtures and coated supply lines resist salt intrusion",
      "Sump, lift, and backflow assemblies monitored with smart alerts",
      "Seasonal maintenance plans aligned to rental turnovers and HOA schedules",
    ],
    heroCta: "Protect My Coastal Property",
  },
  {
    slug: "preventive-maintenance",
    title: "Preventive Maintenance & Service Plans",
    shortDescription:
      "Proactive inspections, tune-ups, and reporting that prevent surprise breakdowns.",
    overview:
      "Customized maintenance keeps your plumbing assets healthy with scheduled visits, detailed documentation, and per-location dashboards for larger portfolios.",
    benefits: [
      "Quarterly inspections catch leaks, corrosion, or pressure issues early",
      "Water quality testing and filtration service protect appliances",
      "Digital reports with photos, recommendations, and budget forecasting",
    ],
    heroCta: "Enroll in a Service Plan",
  },
  {
    slug: "commercial-plumbing",
    title: "Commercial Plumbing Services (Multi-Unit, HOA, Property Managers)",
    shortDescription:
      "Dedicated commercial team for capital projects, compliance, and rapid-response support.",
    overview:
      "We partner with Orange County property managers, developers, and hospitality teams to keep buildings operational with scalable staffing and transparent reporting.",
    benefits: [
      "Backflow testing, grease trap service, and regulatory compliance handled in-house",
      "Project managers coordinate tenant improvements and build-outs",
      "24/7 emergency coverage with SLA-based response times",
    ],
    heroCta: "Set Up a Property Walkthrough",
  },
];

export const featuredServices = services.slice(0, 4);
