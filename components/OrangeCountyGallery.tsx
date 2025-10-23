import Image from "next/image";
import Link from "next/link";

const galleryItems = [
  {
    title: "Coastal Luxury Residences",
    image: "/images/oc-coastal.png",
    alt: "Sunset over Orange County coastline homes with palm trees.",
  },
  {
    title: "Modern Irvine & Tustin Upgrades",
    image: "/images/oc-modern.png",
    alt: "Open-concept kitchen with modern fixtures in an Orange County home.",
  },
  {
    title: "Multi-Unit & HOA Communities",
    image: "/images/oc-hoa.png",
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
              className="group relative h-[220px] overflow-hidden rounded-3xl border border-[#003E4F]/10 bg-black shadow-sm sm:h-[260px]"
            >
              <div className="absolute inset-0 transition duration-700 group-hover:scale-105">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover object-center"
                />
              </div>
              <div className="absolute inset-0 rounded-3xl bg-linear-to-t from-black/80 via-black/50 to-black/10" />
              <div className="relative flex h-full flex-col justify-end p-6 text-white">
                <h3 className="text-xl font-semibold drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]">{item.title}</h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
