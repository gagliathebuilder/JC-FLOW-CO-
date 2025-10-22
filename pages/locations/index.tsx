import Link from "next/link";
import Layout from "@/components/Layout";
import SeoHead from "@/components/SeoHead";
import { useCity } from "@/hooks/useCity";
import { localBusinessSchema } from "@/lib/schema";
import { serviceCities } from "@/data/cities";

export default function LocationsPage() {
  const city = useCity("Orange County");
  const schema = localBusinessSchema({
    city,
    url: "https://jcflow.co/locations",
  });

  return (
    <Layout currentPath="/locations" city={city}>
      <SeoHead
        city={city}
        title="Service Locations in {{city}} | JC Flow Co."
        description="Discover JC Flow Co.'s coverage across {{city}} and the greater Orange County area with same-day dispatch."
        canonical="https://jcflow.co/locations"
        schema={schema}
      />
      <section className="bg-[#003E4F] py-20 text-white">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <p className="text-sm uppercase tracking-[0.35rem] text-teal-200">Service Areas</p>
          <h1 className="mt-4 text-4xl font-semibold md:text-5xl">From the Harbor to the Hills</h1>
          <p className="mt-6 text-lg text-white/80">
            We cover coastal estates, suburban neighborhoods, and commercial campuses across Orange County with expansion into Riverside.
          </p>
        </div>
      </section>
      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 md:grid-cols-2">
          {serviceCities.map((item) => (
            <Link
              key={item.slug}
              href={`/locations/${item.slug}`}
              className="rounded-3xl border border-[#003E4F]/10 bg-[#F8F5EF] p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <p className="text-sm uppercase tracking-wide text-[#225765]/70">
                {item.name}, {item.state}
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-[#0E1F24]">Plumbing in {item.name}</h2>
              <p className="mt-3 text-base text-[#225765]/80">{item.description}</p>
              <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-[#225765]/70">
                {item.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
              <span className="mt-6 inline-flex items-center text-sm font-semibold text-[#003E4F]">
                Explore city
                <svg className="ml-2 h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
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
      </section>
    </Layout>
  );
}
