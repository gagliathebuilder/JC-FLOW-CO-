import { useEffect, useState } from "react";
import { testimonials } from "@/data/testimonials";

const INTERVAL_MS = 7000;

export default function TestimonialsCarousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, INTERVAL_MS);
    return () => clearInterval(timer);
  }, []);

  const testimonial = testimonials[index];

  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-5xl px-6 text-center">
        <p className="text-sm uppercase tracking-[0.35rem] text-[#003E4F]">Testimonials</p>
        <h2 className="mt-4 text-3xl font-semibold text-[#0E1F24] md:text-4xl">
          Trusted by Homeowners and Property Managers Across Orange County
        </h2>
        <div className="relative mt-10 rounded-3xl border border-[#003E4F]/10 bg-[#F8F5EF] px-6 py-12 shadow-sm md:px-12">
          <p className="text-lg text-[#0E1F24] md:text-xl">&ldquo;{testimonial.quote}&rdquo;</p>
          <div className="mt-6 text-sm font-semibold uppercase tracking-wide text-[#225765]">
            {testimonial.name}
          </div>
          <div className="mt-1 text-xs uppercase tracking-wide text-[#225765]/80">
            {testimonial.location} • {testimonial.service}
          </div>
          <div className="mt-8 flex justify-center gap-3">
            {testimonials.map((_, bulletIndex) => (
              <button
                key={bulletIndex}
                type="button"
                className={`h-2 w-8 rounded-full transition ${
                  bulletIndex === index ? "bg-[#003E4F]" : "bg-[#003E4F]/20"
                }`}
                onClick={() => setIndex(bulletIndex)}
                aria-label={`View testimonial ${bulletIndex + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
