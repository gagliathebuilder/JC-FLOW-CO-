import Head from "next/head";

type SchemaShape = Record<string, unknown>;

type SeoHeadProps = {
  title: string;
  description: string;
  canonical?: string;
  city?: string;
  schema?: SchemaShape | SchemaShape[];
  noIndex?: boolean;
};

export default function SeoHead({ title, description, canonical, city, schema, noIndex }: SeoHeadProps) {
  const pageTitle = city ? title.replace("{{city}}", city) : title.replace("{{city}}", "Orange County");
  const pageDescription = city
    ? description.replace("{{city}}", city)
    : description.replace("{{city}}", "Orange County");
  const canonicalUrl = canonical ?? "https://jcflow.co";

  return (
    <Head>
      <title>{pageTitle}</title>
      <meta name="description" content={pageDescription} />
      <link rel="canonical" href={canonicalUrl} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDescription} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={pageDescription} />
      <meta name="twitter:image" content="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80" />
      {noIndex ? <meta name="robots" content="noindex, nofollow" /> : null}
      {schema
        ? (Array.isArray(schema) ? schema : [schema]).map((entry, index) => {
            const typed = entry as Record<string, unknown>;
            const typeValue = typed["@type"];
            const key =
              typeof typeValue === "string"
                ? typeValue
                : Array.isArray(typeValue)
                  ? typeValue.join("-")
                  : `schema-${index}`;

            return (
              <script
                key={key}
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(entry) }}
              />
            );
          })
        : null}
      {process.env.NEXT_PUBLIC_GA_ID ? (
        <>
          <script async src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`} />
          <script
            dangerouslySetInnerHTML={{
              __html: `
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}');
              `,
            }}
          />
        </>
      ) : null}
      {process.env.NEXT_PUBLIC_CALL_TRACKING_SRC ? (
        <script async src={process.env.NEXT_PUBLIC_CALL_TRACKING_SRC} />
      ) : null}
    </Head>
  );
}
