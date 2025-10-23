import { FormEvent, useState } from "react";
import Layout from "@/components/Layout";
import SeoHead from "@/components/SeoHead";
import { useCity } from "@/hooks/useCity";
import { localBusinessSchema, organizationSchema } from "@/lib/schema";

export default function ContactPage() {
  const city = useCity("Orange County");
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");
  const [error, setError] = useState<string | null>(null);
  const schema = [
    localBusinessSchema({
      city,
      url: "https://jcflow.co/contact",
    }),
    organizationSchema({
      url: "https://jcflow.co/",
    }),
  ];

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("submitting");
    setError(null);

    try {
      const form = event.currentTarget;
      const formData = new FormData(form);
      const payload = Object.fromEntries(formData.entries());

      // TODO: Replace with call to your CRM, Supabase Edge Function, or Resend automation.
      await new Promise((resolve) => setTimeout(resolve, 600));
      console.log("Lead captured (pending integration):", payload);

      form.reset();
      setStatus("success");
    } catch (submissionError) {
      setError("Something went wrong. Please try again or call (949) 437-2015.");
      setStatus("idle");
      console.error(submissionError);
    }
  };

  return (
    <Layout currentPath="/contact" city={city}>
      <SeoHead
        city={city}
        title="Contact JC Flow Co. | Plumbing Experts in {{city}}"
        description="Connect with JC Flow Co. for emergency plumbing, hydro jetting, or maintenance programs across {{city}}."
        canonical="https://jcflow.co/contact"
        schema={schema}
      />
      <section className="bg-[#003E4F] py-20 text-white">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <p className="text-sm uppercase tracking-[0.35rem] text-teal-200">Get in Touch</p>
          <h1 className="mt-4 text-4xl font-semibold md:text-5xl">Let&apos;s Restore the Flow</h1>
          <p className="mt-6 text-lg text-white/80">
            Reach out for 24/7 emergency response, maintenance plans, or project consultations across {city}.
          </p>
        </div>
      </section>
      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-5xl gap-10 px-6 md:grid-cols-[1.3fr_1fr]">
          <form
            id="care-plan"
            className="space-y-5 rounded-3xl border border-[#003E4F]/10 bg-[#F8F5EF] p-8 shadow-sm"
            onSubmit={handleSubmit}
          >
            <div aria-live="polite" className="text-sm">
              {status === "success" ? (
                <p className="rounded-2xl bg-white px-4 py-3 text-[#0E1F24] shadow">
                  Thank you — our dispatch team just received your request. Expect a confirmation email and call within
                  15 minutes during service hours.
                </p>
              ) : null}
              {error ? (
                <p className="rounded-2xl bg-[#fdecec] px-4 py-3 text-[#9b1c1f] shadow">
                  {error}
                </p>
              ) : null}
            </div>
            <label className="block text-sm font-semibold text-[#0E1F24]">
              Name
              <input
                type="text"
                name="name"
                placeholder="Full name"
                className="mt-2 w-full rounded-2xl border border-[#003E4F]/10 bg-white px-4 py-3 text-sm text-[#0E1F24] focus:border-[#003E4F] focus:outline-none focus:ring-2 focus:ring-[#8ED1C6]"
              />
            </label>
            <label className="block text-sm font-semibold text-[#0E1F24]">
              Email
              <input
                type="email"
                name="email"
                placeholder="you@email.com"
                className="mt-2 w-full rounded-2xl border border-[#003E4F]/10 bg-white px-4 py-3 text-sm text-[#0E1F24] focus:border-[#003E4F] focus:outline-none focus:ring-2 focus:ring-[#8ED1C6]"
              />
            </label>
            <label className="block text-sm font-semibold text-[#0E1F24]">
              Phone
              <input
                type="tel"
                name="phone"
                placeholder="(949) 437-2015"
                className="mt-2 w-full rounded-2xl border border-[#003E4F]/10 bg-white px-4 py-3 text-sm text-[#0E1F24] focus:border-[#003E4F] focus:outline-none focus:ring-2 focus:ring-[#8ED1C6]"
              />
            </label>
            <label className="block text-sm font-semibold text-[#0E1F24]">
              Service Needed
              <select
                name="service"
                className="mt-2 w-full rounded-2xl border border-[#003E4F]/10 bg-white px-4 py-3 text-sm text-[#0E1F24] focus:border-[#003E4F] focus:outline-none focus:ring-2 focus:ring-[#8ED1C6]"
              >
                <option value="">Select a service</option>
                <option value="drain-and-sewer">Drain &amp; Sewer Cleaning</option>
                <option value="water-heaters">Water Heater</option>
                <option value="hydro-jetting">Hydro Jetting</option>
                <option value="leak-detection">Leak Detection</option>
                <option value="commercial-plumbing">Commercial Plumbing</option>
                <option value="other">Other / Not Sure</option>
              </select>
            </label>
            <label className="block text-sm font-semibold text-[#0E1F24]">
              Tell us about your project
              <textarea
                name="message"
                rows={4}
                placeholder="Share details, timelines, and any photos or videos you have."
                className="mt-2 w-full rounded-2xl border border-[#003E4F]/10 bg-white px-4 py-3 text-sm text-[#0E1F24] focus:border-[#003E4F] focus:outline-none focus:ring-2 focus:ring-[#8ED1C6]"
              />
            </label>
            <button
              type="submit"
              className="w-full rounded-full bg-[#003E4F] px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-[#104f5f] disabled:cursor-not-allowed disabled:bg-[#0c3b4a]"
              disabled={status === "submitting"}
            >
              {status === "submitting" ? "Submitting..." : "Submit Request"}
            </button>
            <p className="text-xs text-[#225765]/80">
              By submitting, you agree to receive scheduling updates via phone, text, or email. We never share your info.
            </p>
          </form>
          <aside className="space-y-6 rounded-3xl border border-[#003E4F]/10 bg-[#F3EBDD] p-8 text-sm text-[#225765]/90 shadow-sm">
            <div>
              <h2 className="text-lg font-semibold text-[#0E1F24]">Direct Lines</h2>
              <p className="mt-2">
                <strong>Call:</strong>{" "}
                <a href="tel:+19494372015" className="text-[#0E1F24]">
                  (949) 437-2015
                </a>
              </p>
              <p className="mt-1">
                <strong>Email:</strong>{" "}
                <a href="mailto:dispatch@jcflow.co" className="text-[#0E1F24]">
                  dispatch@jcflow.co
                </a>
              </p>
            </div>
            <div>
              <h2 className="text-lg font-semibold text-[#0E1F24]">Office</h2>
              <p className="mt-2">
                1500 Mesa Verde Dr <br />
                Costa Mesa, CA 92626
              </p>
            </div>
            <div>
              <h2 className="text-lg font-semibold text-[#0E1F24]">Emergency Dispatch</h2>
              <p className="mt-2">
                Text photos or videos to{" "}
                <a href="sms:+19494372015" className="text-[#0E1F24]">
                  (949) 437-2015
                </a>{" "}
                for rapid triage.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </Layout>
  );
}
