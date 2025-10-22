import { useMemo, useState } from "react";
import { serviceCities } from "@/data/cities";

const cityPositions: Record<string, { top: string; left: string }> = {
  "costa-mesa": { top: "58%", left: "32%" },
  "newport-beach": { top: "64%", left: "38%" },
  "mission-viejo": { top: "72%", left: "55%" },
  irvine: { top: "60%", left: "48%" },
  tustin: { top: "55%", left: "44%" },
};

export default function CoverageMap() {
  const [activeCity, setActiveCity] = useState(serviceCities[0]);

  const description = useMemo(() => {
    return `${activeCity.name}, ${activeCity.state}`;
  }, [activeCity]);

  return (
    <section className="bg-[#0E5360] py-20 text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 lg:flex-row">
        <div className="lg:w-1/2">
          <p className="text-sm uppercase tracking-[0.35rem] text-teal-200">Coverage Map</p>
          <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">From the Coast to the Inland Corridors</h2>
          <p className="mt-4 text-base text-white/80">
            Dynamic dispatch covers Orange County&apos;s coast, central hubs, and hillside neighborhoods—with scheduled expansion into Los Angeles and Riverside counties.
          </p>
          <ul className="mt-8 grid gap-3 text-sm text-white/80">
            {serviceCities.map((city) => {
              const isActive = city.slug === activeCity.slug;
              return (
                <li key={city.slug}>
                  <button
                    type="button"
                    onClick={() => setActiveCity(city)}
                    className={`w-full rounded-2xl border border-white/20 px-4 py-3 text-left transition ${
                      isActive ? "bg-white text-[#0E5360]" : "hover:bg-white/10"
                    }`}
                  >
                    <p className="text-base font-semibold">
                      {city.name}, {city.state}
                    </p>
                    <p className="mt-1 text-sm opacity-80">{city.description}</p>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="relative h-[420px] overflow-hidden rounded-3xl bg-gradient-to-br from-[#022e37] via-[#034e5c] to-[#4fa8a1] lg:w-1/2">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#8ED1C6,transparent_60%)] opacity-70" />
          <svg className="absolute inset-0 h-full w-full opacity-50" viewBox="0 0 400 400" preserveAspectRatio="none">
            <path
              d="M70,90 C120,40 240,20 300,70 C360,120 350,210 320,260 C290,310 210,360 140,340 C80,320 40,240 50,180 C60,140 40,120 70,90 Z"
              fill="url(#gradient-fill)"
            />
            <defs>
              <radialGradient id="gradient-fill" cx="50%" cy="40%" r="70%">
                <stop offset="0%" stopColor="#8ED1C6" stopOpacity="0.4" />
                <stop offset="60%" stopColor="#003E4F" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#022e37" stopOpacity="1" />
              </radialGradient>
            </defs>
          </svg>
          {serviceCities.map((city) => {
            const position = cityPositions[city.slug];
            if (!position) return null;
            const isActive = city.slug === activeCity.slug;
            return (
              <div
                key={city.slug}
                style={{
                  top: position.top,
                  left: position.left,
                  transform: "translate(-50%, -50%)",
                }}
                className="absolute"
              >
                <button
                  type="button"
                  onClick={() => setActiveCity(city)}
                  className={`flex h-12 w-12 items-center justify-center rounded-full border-2 transition ${
                    isActive ? "border-white bg-white text-[#0E5360]" : "border-white/60 bg-white/10 text-white"
                  }`}
                >
                  ●
                </button>
                {isActive && (
                  <div className="mt-2 rounded-2xl bg-white/95 p-4 text-sm text-[#0E5360] shadow-lg max-w-[200px]">
                    <p className="font-semibold">{description}</p>
                    <ul className="mt-2 list-disc pl-4 text-xs opacity-80">
                      {city.highlights.map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
