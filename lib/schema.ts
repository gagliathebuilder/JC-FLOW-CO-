type SchemaArgs = {
  city?: string;
  url: string;
  service?: string;
};

export const localBusinessSchema = ({ city = "Orange County", url, service }: SchemaArgs) => ({
  "@context": "https://schema.org",
  "@type": service ? "Plumber" : "LocalBusiness",
  name: "JC Flow Co.",
  image: "https://images.unsplash.com/photo-1523419409543-0c1df022bdd1?auto=format&fit=crop&w=1200&q=80",
  url,
  telephone: "+1-949-437-2015",
  address: {
    "@type": "PostalAddress",
    streetAddress: "1500 Mesa Verde Dr",
    addressLocality: city,
    addressRegion: "CA",
    postalCode: "92626",
    addressCountry: "US",
  },
  areaServed: [
    "Costa Mesa",
    "Newport Beach",
    "Mission Viejo",
    "Irvine",
    "Tustin",
    "Orange County",
  ],
  sameAs: [
    "https://www.facebook.com",
    "https://www.instagram.com",
    "https://www.linkedin.com",
  ],
  serviceType: service ?? "Plumbing Services",
});
