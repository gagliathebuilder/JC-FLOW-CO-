const valueProps = [
  {
    title: "Transparent Pricing",
    description: "Upfront estimates, itemized proposals, and digital invoicing on every job.",
    icon: "💡",
  },
  {
    title: "Same-Day Service",
    description: "Emergency-ready dispatch covering the coast through the Inland Empire.",
    icon: "⚡",
  },
  {
    title: "Locally Trusted",
    description: "Top-rated techs servicing HOAs, campuses, luxury estates, and retail spaces.",
    icon: "🏡",
  },
  {
    title: "Expanding Across SoCal",
    description: "Serving Orange County with scheduled growth into Riverside and Los Angeles counties.",
    icon: "📍",
  },
];

export default function WhyChoose() {
  return (
    <section className="bg-[#F3EBDD] py-20">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-3xl font-semibold text-[#0E1F24] md:text-4xl">Why Orange County Chooses JC Flow Co.</h2>
        <p className="mt-4 max-w-3xl text-lg text-[#225765]/80">
          We blend coastal expertise with inland scalability—delivering concierge-level plumbing that protects property
          value and keeps businesses running.
        </p>
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {valueProps.map((item) => (
            <div
              key={item.title}
              className="rounded-3xl border border-[#003E4F]/10 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <span className="text-3xl">{item.icon}</span>
              <h3 className="mt-4 text-xl font-semibold text-[#0E1F24]">{item.title}</h3>
              <p className="mt-2 text-base text-[#225765]/80">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
