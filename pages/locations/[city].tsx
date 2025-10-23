import { GetStaticPaths, GetStaticProps } from "next";
import Link from "next/link";
import Layout from "@/components/Layout";
import SeoHead from "@/components/SeoHead";
import { useCity } from "@/hooks/useCity";
import { localBusinessSchema, organizationSchema, plumbingServiceSchema } from "@/lib/schema";
import { ServiceCity, serviceCities } from "@/data/cities";
import { featuredServices } from "@/data/services";

type LocationProps = {
  city: ServiceCity;
};

export default function LocationDetail({ city }: LocationProps) {
  const detectedCity = useCity(city.name);
  const schema = [
    localBusinessSchema({
      city: city.name,
      url: `https://jcflow.co/locations/${city.slug}`,
    }),
    organizationSchema({
      url: "https://jcflow.co/",
    }),
    plumbingServiceSchema({
      city: city.name,
      serviceName: `Plumbing Services in ${city.name}`,
      url: `https://jcflow.co/locations/${city.slug}`,
      description: city.description,
    }),
  ];

  return (
    <Layout currentPath={`/locations/${city.slug}`} city={detectedCity}>
      <SeoHead
        city={city.name}
        title="Trusted Plumbers in {{city}} | JC Flow Co."
        description="JC Flow Co. delivers coastal-grade plumbing, hydro jetting, and leak detection across {{city}} with same-day service."
        canonical={`https://jcflow.co/locations/${city.slug}`}
        schema={schema}
      />
      <section className="bg-[#003E4F] py-20 text-white">
        <div className="mx-auto max-w-5xl px-6">
          <p className="text-sm uppercase tracking-[0.35rem] text-teal-200">
            Serving {city.name}, {city.state}
          </p>
          <h1 className="mt-4 text-4xl font-semibold md:text-5xl">Premier Plumbing in {city.name}</h1>
          <p className="mt-6 text-lg text-white/80">{city.description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="tel:+19494372015"
              className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#003E4F] shadow-lg transition hover:shadow-xl"
            >
              Call (949) 437-2015
            </a>
            <Link
              href="/contact"
              className="rounded-full border border-white/30 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Book a Site Visit
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-[2fr_1fr]">
          <div>
            <h2 className="text-2xl font-semibold text-[#0E1F24]">Neighborhood Coverage</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-base text-[#225765]/80">
              {city.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <h3 className="mt-8 text-xl font-semibold text-[#0E1F24]">Featured Services</h3>
            <div className="mt-4 space-y-4">
              {featuredServices.map((service) => (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="block rounded-2xl border border-[#003E4F]/10 bg-[#F8F5EF] p-5 text-sm text-[#225765]/90 transition hover:-translate-y-1 hover:shadow-md"
                >
                  <p className="font-semibold text-[#0E1F24]">{service.title}</p>
                  <p className="mt-1">{service.shortDescription}</p>
                </Link>
              ))}
            </div>
          </div>
          <aside className="rounded-3xl border border-[#003E4F]/10 bg-[#F3EBDD] p-6 text-sm text-[#225765]/90 shadow-sm">
            <h3 className="text-lg font-semibold text-[#0E1F24]">24/7 Dispatch</h3>
            <p className="mt-2">
              Response teams stationed across Orange County and the Inland Empire to keep your property protected.
            </p>
            <p className="mt-4 font-semibold text-[#0E1F24]">Need a rapid quote?</p>
            <p className="mt-1">Text photos or videos to (949) 437-2015 for real-time diagnostics.</p>
          </aside>
        </div>
      </section>
    </Layout>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  return {
    paths: serviceCities.map((city) => ({
      params: { city: city.slug },
    })),
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps<LocationProps> = async ({ params }) => {
  const raw = params?.city;
  const slug = Array.isArray(raw) ? raw[0] : raw;
  const city = serviceCities.find((item) => item.slug === slug);

  if (!city) {
    return {
      notFound: true,
    };
  }

  return {
    props: {
      city,
    },
  };
};
