import CoverageMap from "@/components/CoverageMap";
import FeaturedServices from "@/components/FeaturedServices";
import Hero from "@/components/Hero";
import Layout from "@/components/Layout";
import OrangeCountyGallery from "@/components/OrangeCountyGallery";
import SeoHead from "@/components/SeoHead";
import TestimonialsCarousel from "@/components/TestimonialsCarousel";
import WhyChoose from "@/components/WhyChoose";
import { useCity } from "@/hooks/useCity";
import { localBusinessSchema } from "@/lib/schema";

export default function Home() {
  const city = useCity("Orange County");
  const schema = localBusinessSchema({
    city,
    url: "https://jcflow.co/",
  });

  return (
    <Layout currentPath="/" city={city}>
      <SeoHead
        city={city}
        title="Plumbers in {{city}} | JC Flow Co."
        description="JC Flow Co. delivers premium plumbing, leak detection, and hydro jetting services across {{city}} with 24/7 emergency response."
        canonical="https://jcflow.co/"
        schema={schema}
      />
      <Hero city={city} />
      <WhyChoose />
      <FeaturedServices />
      <OrangeCountyGallery />
      <CoverageMap />
      <TestimonialsCarousel />
    </Layout>
  );
}
