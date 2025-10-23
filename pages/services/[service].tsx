import { GetStaticPaths, GetStaticProps } from "next";
import Link from "next/link";
import Layout from "@/components/Layout";
import SeoHead from "@/components/SeoHead";
import { useCity } from "@/hooks/useCity";
import { localBusinessSchema, organizationSchema, plumbingServiceSchema } from "@/lib/schema";
import { Service, services } from "@/data/services";

type ServiceProps = {
  service: Service;
};

export default function ServiceDetail({ service }: ServiceProps) {
  const city = useCity("Orange County");
  const schema = [
    localBusinessSchema({
      city,
      url: `https://jcflow.co/services/${service.slug}`,
      service: service.title,
    }),
    organizationSchema({
      url: "https://jcflow.co/",
    }),
    plumbingServiceSchema({
      city,
      serviceName: service.title,
      url: `https://jcflow.co/services/${service.slug}`,
      description: service.shortDescription,
    }),
  ];

  return (
    <Layout currentPath="/services" city={city}>
      <SeoHead
        city={city}
        title={`${service.title} in {{city}} | JC Flow Co.`}
        description={`${service.shortDescription} Trusted by homes and businesses across {{city}}.`}
        canonical={`https://jcflow.co/services/${service.slug}`}
        schema={schema}
      />
      <section className="bg-[#003E4F] py-20 text-white">
        <div className="mx-auto max-w-4xl px-6">
          <p className="text-sm uppercase tracking-[0.35rem] text-teal-200">{service.title}</p>
          <h1 className="mt-4 text-4xl font-semibold md:text-5xl">{service.title}</h1>
          <p className="mt-6 text-lg text-white/80">{service.overview}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="tel:+19494372015"
              className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#003E4F] shadow-lg transition hover:shadow-xl"
            >
              {service.heroCta ?? "Call for Service"}
            </a>
            <Link
              href="/contact"
              className="rounded-full border border-white/30 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Request a Proposal
            </Link>
          </div>
        </div>
      </section>
      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-5xl gap-10 px-6 md:grid-cols-[2fr_1fr]">
          <div>
            <h2 className="text-2xl font-semibold text-[#0E1F24]">What&apos;s Included</h2>
            <ul className="mt-4 list-disc space-y-3 pl-5 text-base text-[#225765]/80">
              {service.benefits.map((benefit) => (
                <li key={benefit}>{benefit}</li>
              ))}
            </ul>
          </div>
          <aside className="rounded-3xl border border-[#003E4F]/10 bg-[#F8F5EF] p-6 text-sm text-[#225765]/90 shadow-sm">
            <h3 className="text-lg font-semibold text-[#0E1F24]">Dispatch Coverage</h3>
            <p className="mt-2">
              Available across the coast and inland communities including Costa Mesa, Newport Beach, Irvine, Mission Viejo, and Tustin.
            </p>
            <p className="mt-4 font-semibold text-[#0E1F24]">Need after-hours support?</p>
            <p className="mt-1">Text or call (949) 437-2015 for 24/7 emergency response.</p>
          </aside>
        </div>
      </section>
    </Layout>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  return {
    paths: services.map((service) => ({
      params: { service: service.slug },
    })),
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps<ServiceProps> = async ({ params }) => {
  const raw = params?.service;
  const slug = Array.isArray(raw) ? raw[0] : raw;
  const service = services.find((item) => item.slug === slug);

  if (!service) {
    return {
      notFound: true,
    };
  }

  return {
    props: {
      service,
    },
  };
};
