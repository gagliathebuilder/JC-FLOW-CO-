export type ServiceCity = {
  slug: string;
  name: string;
  state: string;
  description: string;
  highlights: string[];
};

export const serviceCities: ServiceCity[] = [
  {
    slug: "costa-mesa",
    name: "Costa Mesa",
    state: "CA",
    description:
      "Fast-response coastal plumbing that protects homes from salt-air corrosion and heavy usage.",
    highlights: [
      "Westside & Eastside neighborhoods",
      "Newport-Mesa schools & campuses",
      "Coastal rental and vacation homes — seasonal maintenance and emergency service coverage.",
    ],
  },
  {
    slug: "newport-beach",
    name: "Newport Beach",
    state: "CA",
    description:
      "Luxury plumbing for bayside estates, Balboa Peninsula, and high-rise residences with concierge-level care.",
    highlights: [
      "Balboa Peninsula & Island",
      "Corona Del Mar & Newport Coast",
      "Yacht slips, docks, and waterfront systems",
    ],
  },
  {
    slug: "mission-viejo",
    name: "Mission Viejo",
    state: "CA",
    description:
      "Pressure-regulated solutions for hillside homes, HOAs, and family neighborhoods across the Saddleback Valley.",
    highlights: [
      "Hillside pressure balancing",
      "Community pools & clubhouses",
      "Lake Mission Viejo waterfront homes",
    ],
  },
  {
    slug: "irvine",
    name: "Irvine",
    state: "CA",
    description:
      "Smart-home ready plumbing with water monitoring, filtration, and commercial build-out support.",
    highlights: [
      "Great Park neighborhoods",
      "Spectrum & corporate campuses",
      "Premium filtration and monitoring systems",
    ],
  },
  {
    slug: "tustin",
    name: "Tustin",
    state: "CA",
    description:
      "Historic homes to modern developments—we blend preservation-friendly repairs with energy-efficient upgrades.",
    highlights: [
      "Old Town preservation projects",
      "Family neighborhoods & cul-de-sacs",
      "Retail centers and mixed-use buildouts",
    ],
  },
];
