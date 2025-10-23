type SchemaArgs = {
  city?: string;
  url: string;
  service?: string;
};

export const localBusinessSchema = ({ city = "Orange County", url, service }: SchemaArgs) => ({
  "@context": "https://schema.org",
  "@type": service ? ["Plumber", "LocalBusiness"] : ["Organization", "LocalBusiness"],
  name: "JC Flow Co.",
  image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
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

type OrganizationArgs = {
  url: string;
  logoUrl?: string;
};

export const organizationSchema = ({ url, logoUrl }: OrganizationArgs) => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "JC Flow Co.",
  url,
  logo:
    logoUrl ??
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=600&q=80",
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+1-949-437-2015",
      contactType: "customer service",
      areaServed: "US-CA",
      availableLanguage: ["English"],
    },
  ],
  sameAs: [
    "https://www.facebook.com",
    "https://www.instagram.com",
    "https://www.linkedin.com",
  ],
});

type ServiceSchemaArgs = {
  serviceName: string;
  url: string;
  description: string;
  city?: string;
};

export const plumbingServiceSchema = ({
  serviceName,
  url,
  description,
  city = "Orange County",
}: ServiceSchemaArgs) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: serviceName,
  provider: {
    "@type": ["Organization", "LocalBusiness"],
    name: "JC Flow Co.",
    areaServed: city,
    url,
    telephone: "+1-949-437-2015",
  },
  description,
  areaServed: city,
});
