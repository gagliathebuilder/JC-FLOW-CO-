export type Testimonial = {
  name: string;
  location: string;
  quote: string;
  service: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Melissa H.",
    location: "Costa Mesa, CA",
    quote:
      "JC Flow Co. had a tech at our condo within the hour and cleared the kitchen drain without leaving a mess. Communication was five-star.",
    service: "Drain & Sewer",
  },
  {
    name: "Daniel R.",
    location: "Newport Beach, CA",
    quote:
      "They replaced our aging water heater with a tankless system and handled every permit. My family noticed the difference immediately.",
    service: "Water Heater Installation",
  },
  {
    name: "Alyssa K.",
    location: "Irvine, CA",
    quote:
      "The team found a slab leak other contractors missed and repaired it the same day. They saved our floors and a huge insurance headache.",
    service: "Leak Detection",
  },
  {
    name: "Mission Viejo Commons HOA",
    location: "Mission Viejo, CA",
    quote:
      "Their proactive maintenance plan keeps our buildings running smoothly. Detailed reports arrive after every visit—game changer for our board.",
    service: "Commercial Plumbing",
  },
];
