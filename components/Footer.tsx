import Link from "next/link";
import { serviceCities } from "@/data/cities";

type FooterProps = {
  city?: string;
};

export default function Footer({ city }: FooterProps) {
  return (
    <footer className="bg-[#003E4F] text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-12 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="text-lg font-semibold tracking-tight">JC Flow Co.</p>
          <p className="mt-2 max-w-xs text-sm text-white/80">
            Premier plumbing and water management for Orange County and the Inland Empire.
          </p>
          <p className="mt-4 text-sm">
            Currently viewing: <span className="font-semibold">{city ?? "Orange County, CA"}</span>
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase text-white/70">Call or Email</p>
          <a className="mt-2 block text-lg font-semibold" href="tel:+19494372015">
            (949) 437-2015
          </a>
          <a className="mt-1 block text-sm text-white/80 hover:text-white" href="mailto:dispatch@jcflow.co">
            dispatch@jcflow.co
          </a>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase text-white/70">Service Areas</p>
          <ul className="mt-3 grid grid-cols-1 gap-2 text-sm text-white/80 sm:grid-cols-2">
            {serviceCities.map(({ slug, name, state }) => (
              <li key={slug}>
                <Link href={`/locations/${slug}`} className="hover:text-white">
                  {name}, {state}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase text-white/70">Stay Connected</p>
          <div className="mt-3 flex gap-3 text-white/80">
            <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-white">
              Instagram
            </a>
            <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-white">
              Facebook
            </a>
            <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-white">
              LinkedIn
            </a>
          </div>
        </div>
      </div>
      <div className="bg-[#002936] py-4 text-center text-sm text-white/70">
        Serving Costa Mesa • Newport Beach • Irvine • Mission Viejo • Tustin • and All of Orange County.
      </div>
    </footer>
  );
}
