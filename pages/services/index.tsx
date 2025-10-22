import Link from "next/link";
import Layout from "@/components/Layout";
import SeoHead from "@/components/SeoHead";
import { useCity } from "@/hooks/useCity";
import { localBusinessSchema } from "@/lib/schema";
import { services } from "@/data/services";

export default function ServicesPage() {
  const city = useCity("Orange County");
  const schema = localBusinessSchema({
    city,
    url: "https://jcflow.co/services",
    service: "Plumbing Services",
  });

  return (
    <Layout currentPath="/services" city={city}>
      <SeoHead
        city={city}
        title="Plumbing Services in {{city}} | JC Flow Co."
        description="Explore JC Flow Co.'s full plumbing services across {{city}}—from hydro jetting and leak detection to same-day water heater installs."
        canonical="https://jcflow.co/services"
        schema={schema}
      />
      <section className="bg-[#003E4F] py-20 text-white">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <p className="text-sm uppercase tracking-[0.35rem] text-teal-200">Our Expertise</p>
          <h1 className="mt-4 text-4xl font-semibold md:text-5xl">
            Full-Service Plumbing for {city}
          </h1>
          <p className="mt-6 text-lg text-white/80">
            Concierge-level plumbing programs designed for coastal estates, growing families, and commercial portfolios across Southern California.
          </p>
        </div>
      </section>
      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-8 md:grid-cols-2">
            {services.map((service) => (
              <article
                key={service.slug}
                className="flex h-full flex-col rounded-3xl border border-[#003E4F]/10 bg-[#F8F5EF] p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <h2 className="text-2xl font-semibold text-[#0E1F24]">{service.title}</h2>
                <p className="mt-3 text-base text-[#225765]/80">{service.overview}</p>
                <ul className="mt-4 flex-1 list-disc space-y-2 pl-5 text-sm text-[#225765]/80">
                  {service.benefits.map((benefit) => (
                    <li key={benefit}>{benefit}</li>
                  ))}
                </ul>
                <Link
                  href={`/services/${service.slug}`}
                  className="mt-6 inline-flex items-center text-sm font-semibold text-[#003E4F]"
                >
                  Learn more
                  <svg className="ml-2 h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path
                      fillRule="evenodd"
                      d="M12.293 3.293a1 1 0 011.414 0l4.999 5a1 1 0 010 1.414l-5 5.000a1 1 0 01-1.414-1.414L15.586 11H3a1 1 0 110-2h12.586l-3.293-3.293a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
