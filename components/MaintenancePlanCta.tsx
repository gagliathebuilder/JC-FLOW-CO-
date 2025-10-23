import Link from "next/link";

export default function MaintenancePlanCta() {
  return (
    <section className="bg-[#F8F5EF] py-20">
      <div className="mx-auto max-w-5xl rounded-3xl border border-[#003E4F]/10 bg-white px-8 py-12 shadow-sm">
        <p className="text-sm uppercase tracking-[0.35rem] text-[#003E4F]">JC Flow Care Plan</p>
        <h2 className="mt-4 text-3xl font-semibold text-[#0E1F24] md:text-4xl">Join the JC Flow Care Plan</h2>
        <p className="mt-4 text-lg text-[#225765]/80">
          Priority scheduling, discounted rates, annual inspections, and proactive reporting that keeps your property
          protected year-round.
        </p>
        <ul className="mt-6 grid gap-3 text-sm text-[#225765]/80 sm:grid-cols-2">
          <li>• Annual whole-home plumbing audit and water heater flush</li>
          <li>• Priority emergency dispatch with waived after-hours fees</li>
          <li>• Member-only pricing on repairs, upgrades, and smart monitoring</li>
          <li>• Digital service history and budgeting insights for every visit</li>
        </ul>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/contact#care-plan"
            className="rounded-full bg-[#003E4F] px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-[#104f5f]"
          >
            Enroll in the Care Plan
          </Link>
          <a
            href="tel:+19494372015"
            className="rounded-full border border-[#003E4F] px-6 py-3 text-sm font-semibold text-[#003E4F] transition hover:bg-[#003E4F] hover:text-white"
          >
            Talk with a Planner
          </a>
        </div>
      </div>
    </section>
  );
}
