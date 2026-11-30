export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://portfolio-iota-eight-97.vercel.app";
export const NAME = "Biki God's Will";
export const TITLE = "Biki God's Will — Web Developer in Cameroon";
export const DESCRIPTION =
  "Biki God's Will (Biki Godswill) is a full-stack web developer in Cameroon building websites and web applications with Next.js, React and Supabase.";

const url = (path = "/") => new URL(path, SITE_URL).toString();
const address = {
  "@type": "PostalAddress",
  addressLocality: "Buea",
  addressCountry: "CM",
};
const sameAs = ["https://www.facebook.com/share/1JF2WD2Tik/"];
// Optional: set this variable if you want an email included in the structured data.
const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL;

export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": url("/#person"),
      name: NAME,
      alternateName: "Biki Godswill",
      jobTitle: "Web Developer",
      url: url(),
      image: url("/image.png"),
      address,
      sameAs,
      knowsAbout: ["Web development", "Next.js", "React", "Supabase"],
    },
    {
      "@type": "WebSite",
      "@id": url("/#website"),
      url: url(),
      name: NAME,
      inLanguage: "en",
    },
    {
      "@type": "ProfessionalService",
      "@id": url("/#service"),
      name: `${NAME} Web Development`,
      url: url(),
      image: url("/image.png"),
      description: DESCRIPTION,
      ...(email && { email }),
      address,
      areaServed: ["Cameroon", "Worldwide"],
      founder: { "@id": url("/#person") },
    },
    {
      "@type": "WebPage",
      "@id": url("/#webpage"),
      url: url(),
      name: TITLE,
      description: DESCRIPTION,
      isPartOf: { "@id": url("/#website") },
      about: { "@id": url("/#person") },
    },
  ],
};
