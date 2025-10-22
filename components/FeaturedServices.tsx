import Link from "next/link";
import { featuredServices } from "@/data/services";

export default function FeaturedServices() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-3xl font-semibold text-[#0E1F24] md:text-4xl">Featured Services</h2>
            <p className="mt-3 max-w-xl text-lg text-[#225765]/80">
              Premium plumbing care tailored for coastal salt air, high-demand commercial facilities, and growing family neighborhoods.
            </p>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center rounded-full border border-[#003E4F] px-5 py-2 text-sm font-semibold text-[#003E4F] transition hover:bg-[#003E4F] hover:text-white"
          >
            View All Services
          </Link>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {featuredServices.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="group relative overflow-hidden rounded-3xl border border-[#003E4F]/10 bg-[#F8F5EF] p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <h3 className="text-2xl font-semibold text-[#0E1F24]">{service.title}</h3>
              <p className="mt-3 text-base text-[#225765]/80">{service.shortDescription}</p>
              <span className="mt-6 inline-flex items-center text-sm font-semibold text-[#003E4F]">
                Explore Service
                <svg
                  className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M12.293 3.293a1 1 0 011.414 0l4.999 5a1 1 0 010 1.414l-5 5.000a1 1 0 01-1.414-1.414L15.586 11H3a1 1 0 110-2h12.586l-3.293-3.293a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
