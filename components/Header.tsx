import Link from "next/link";

type HeaderProps = {
  currentPath?: string;
};

const navItems = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/locations", label: "Locations" },
  { href: "/contact", label: "Contact" },
];

export default function Header({ currentPath = "" }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-[#003E4F]/95 text-white backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
        <Link href="/" className="text-2xl font-semibold tracking-tight">
          JC Flow Co.
        </Link>
        <nav className="flex flex-wrap items-center gap-2 text-sm font-medium">
          {navItems.map(({ href, label }) => {
            const isActive = currentPath === href;

            return (
              <Link
                key={href}
                href={href}
                className={`rounded-full px-4 py-2 transition ${
                  isActive
                    ? "bg-white text-[#003E4F] shadow"
                    : "bg-white/10 hover:bg-white/20"
                }`}
              >
                {label}
              </Link>
            );
          })}
          <a
            href="tel:+19494372015"
            className="rounded-full bg-teal-500 px-4 py-2 font-semibold shadow transition hover:bg-teal-400 focus:outline-none focus:ring-2 focus:ring-white/70 focus:ring-offset-2 focus:ring-offset-[#003E4F]"
          >
            (949) 437-2015
          </a>
        </nav>
      </div>
    </header>
  );
}
