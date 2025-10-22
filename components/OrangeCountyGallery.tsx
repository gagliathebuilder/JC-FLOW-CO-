import Link from "next/link";

const galleryItems = [
  {
    title: "Coastal Luxury Residences",
    description: "Salt-air ready plumbing for Newport Beach, Corona Del Mar, and Balboa Peninsula estates.",
    image:
      "https://images.unsplash.com/photo-1505855755539-400b1d1ac94a?auto=format&fit=crop&w=1600&q=80",
    alt: "Sunset over Orange County coastline homes with palm trees.",
  },
  {
    title: "Modern Irvine & Tustin Upgrades",
    description: "Smart fixtures, water monitoring, and tankless conversions for contemporary inland homes.",
    image:
      "https://images.unsplash.com/photo-1616594039964-169eab821582?auto=format&fit=crop&w=1600&q=80",
    alt: "Open-concept kitchen with modern fixtures in an Orange County home.",
  },
  {
    title: "Multi-Unit & HOA Communities",
    description:
      "Comprehensive plumbing for apartment complexes, HOAs, and shared systems — preventive maintenance, rapid repairs, and capital improvement planning.",
    image:
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1600&q=80",
    alt: "Townhome community with lush landscaping in Orange County.",
  },
];

export default function OrangeCountyGallery() {
  return (
    <section className="bg-[#F3EBDD] py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35rem] text-[#003E4F]">Orange County Spotlight</p>
            <h2 className="mt-2 text-3xl font-semibold text-[#0E1F24] md:text-4xl">
              Real Homes. Real Flow. Real Results.
            </h2>
            <p className="mt-4 max-w-2xl text-lg text-[#225765]/80">
              From surfside retreats to hillside neighborhoods, we deliver tailored plumbing programs that protect
              property value and keep your water moving.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center rounded-full border border-[#003E4F] px-5 py-2 text-sm font-semibold text-[#003E4F] transition hover:bg-[#003E4F] hover:text-white"
          >
            Book a Property Assessment
          </Link>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {galleryItems.map((item) => (
            <article
              key={item.title}
              className="group relative overflow-hidden rounded-3xl border border-[#003E4F]/10 shadow-sm"
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition duration-700 group-hover:scale-105"
                style={{ backgroundImage: `url(${item.image})` }}
                role="img"
                aria-label={item.alt}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="relative flex h-full flex-col justify-end p-6 text-white">
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm text-white/80">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
