import Link from "next/link";
import Layout from "@/components/Layout";
import SeoHead from "@/components/SeoHead";
import { useCity } from "@/hooks/useCity";

export default function NotFoundPage() {
  const city = useCity("Orange County");

  return (
    <Layout city={city}>
      <SeoHead
        title="Page Not Found | JC Flow Co."
        description="The page you’re looking for isn’t available. Explore JC Flow Co.'s plumbing services across Orange County."
        canonical="https://jcflow.co/404"
        noIndex
      />
      <section className="bg-[#003E4F] py-24 text-white">
        <div className="mx-auto flex max-w-3xl flex-col items-center px-6 text-center">
          <span className="rounded-full border border-white/20 px-4 py-1 text-xs uppercase tracking-[0.35rem] text-teal-200">
            404
          </span>
          <h1 className="mt-6 text-4xl font-semibold md:text-5xl">Looks like this line is clogged.</h1>
          <p className="mt-4 text-lg text-white/80">
            The page you requested isn’t flowing anymore. Head back to the homepage or browse our services to keep your
            project on track.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4 text-sm font-semibold">
            <Link href="/" className="rounded-full bg-white px-6 py-3 text-[#003E4F] shadow-lg transition hover:shadow-xl">
              Return Home
            </Link>
            <Link
              href="/services"
              className="rounded-full border border-white/40 px-6 py-3 text-white transition hover:bg-white/10"
            >
              View Services
            </Link>
          </div>
        </div>
      </section>
      <section className="bg-white py-16">
        <div className="mx-auto max-w-4xl px-6 text-center text-[#225765]">
          <p className="text-sm uppercase tracking-[0.35rem] text-[#003E4F]">Need immediate help?</p>
          <h2 className="mt-4 text-2xl font-semibold text-[#0E1F24]">We’re on call across {city}.</h2>
          <p className="mt-4 text-base">
            Call{" "}
            <a href="tel:+19494372015" className="font-semibold text-[#0E1F24]">
              (949) 437-2015
            </a>{" "}
            or{" "}
            <Link href="/contact" className="font-semibold text-[#0E1F24] underline decoration-[#8ED1C6] underline-offset-4">
              book a service visit
            </Link>{" "}
            so we can get you pointed in the right direction.
          </p>
        </div>
      </section>
    </Layout>
  );
}
