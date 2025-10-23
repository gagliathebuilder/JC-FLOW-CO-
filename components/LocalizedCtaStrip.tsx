import Link from "next/link";

export default function LocalizedCtaStrip() {
  return (
    <section className="bg-[#003E4F] text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-6 text-center sm:flex-row sm:text-left">
        <p className="text-base font-medium">
          <span className="font-semibold">Need emergency service?</span> Call now or book a same-day visit.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="tel:+19494372015"
            className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-sm font-semibold text-[#003E4F] shadow transition hover:shadow-md"
          >
            <span aria-hidden>📞</span>
            Call (949) 437-2015
          </a>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full border border-white/60 px-5 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            <span aria-hidden>🗓️</span>
            Book a Same-Day Visit
          </Link>
        </div>
      </div>
    </section>
  );
}
