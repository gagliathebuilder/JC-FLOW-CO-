import Image from "next/image";
import Link from "next/link";
import { useMemo } from "react";

type HeroProps = {
  city: string;
};

const CTA_PHONE = "tel:+19494372015";
const CTA_QUOTE = "/contact";

export default function Hero({ city }: HeroProps) {
  const heroCopy = useMemo(() => {
    const fallback = "Orange County";
    const targetCity = city || fallback;
    return {
      headline: "Where Flow Meets the Coast.",
      subHeadline: `Trusted Plumbing in ${targetCity}.`,
      description:
        "Preventative maintenance and rapid-response plumbing for coastal estates, urban campuses, and growing inland communities.",
    };
  }, [city]);

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#003E4F] via-[#0E5360] to-[#8ED1C6] text-white">
      <div className="absolute inset-0 opacity-60 mix-blend-soft-light">
        <Image
          src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=2400&q=80"
          alt="Coastal Orange County highway leading to the beach"
          fill
          priority
          sizes="100vw"
          className="h-full w-full object-cover object-center"
        />
      </div>
      <div className="absolute inset-0 bg-[#003E4F]/60" />
      <div className="relative mx-auto flex max-w-6xl flex-col gap-10 px-6 py-24 md:flex-row md:items-center md:justify-between md:py-32">
        <div className="max-w-xl">
          <p className="text-sm uppercase tracking-[0.35rem] text-teal-200">From the Harbor to the Hills</p>
          <h1 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl md:text-6xl">
            {heroCopy.headline}
          </h1>
          <p className="mt-6 text-xl text-white/80 md:text-2xl">{heroCopy.subHeadline}</p>
          <p className="mt-4 text-base text-white/70 md:text-lg">{heroCopy.description}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={CTA_PHONE}
              className="inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#003E4F] shadow-lg transition hover:shadow-xl"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#003E4F]/10 text-base" aria-hidden>
                📞
              </span>
              <span>Call (949) 437-2015</span>
            </a>
            <Link
              href={CTA_QUOTE}
              className="inline-flex items-center gap-3 rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/40 text-base" aria-hidden>
                🧾
              </span>
              <span>Get a Free Quote</span>
            </Link>
          </div>
        </div>
        <div className="relative w-full max-w-sm rounded-3xl bg-white/10 p-6 text-white backdrop-blur">
          <p className="text-sm uppercase text-teal-100">Same-Day Dispatch</p>
          <p className="mt-2 text-2xl font-semibold">{city || "Orange County, CA"}</p>
          <p className="mt-4 text-sm text-white/80">
            Licensed, bonded, and insured technicians ready for emergency calls, hydro jetting, and long-term service
            agreements.
          </p>
          <div className="mt-6 grid gap-3 text-sm text-white/70">
            <span>✔ 24/7 Emergency Response</span>
            <span>✔ Water Heater Specialists</span>
            <span>✔ Smart Leak Monitoring</span>
          </div>
        </div>
      </div>
    </section>
  );
}
