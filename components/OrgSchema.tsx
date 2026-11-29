import { site } from "@/data/site";
import type { Member, Settings } from "@/lib/types";

/** Organisation details in schema.org format, read by Google for the name/logo/contact panel */
export default function OrgSchema({ st, leaders }: { st: Settings; leaders: Member[] }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "NGO",
    "@id": `${site.url}/#organization`,
    name: st.org_name,
    alternateName: ["Pavitraan", "Pavitraan Foundation Gorakhpur", "पवित्रान फाउंडेशन"],
    url: site.url,
    logo: `${site.url}/logo.png`,
    image: `${site.url}/logo.png`,
    description: site.seo.description,
    slogan: st.tagline,
    foundingDate: st.established_year || undefined,
    email: st.email,
    telephone: st.phone.replace(/\s/g, ""),
    taxID: st.pan || undefined,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Ward No. 9, Jungle Rasoolpur No. 2, Nauwabari",
      addressLocality: "Chauri Chaura",
      addressRegion: "Uttar Pradesh",
      postalCode: "273203",
      addressCountry: "IN",
    },
    areaServed: { "@type": "Place", name: "Gorakhpur, Uttar Pradesh, India" },
    founder: leaders.map((m) => ({ "@type": "Person", name: m.name, jobTitle: m.designation })),
    sameAs: [st.facebook, st.instagram, st.youtube, st.x].filter(Boolean),
    contactPoint: {
      "@type": "ContactPoint",
      telephone: st.phone.replace(/\s/g, ""),
      email: st.email,
      contactType: "customer support",
      areaServed: "IN",
      availableLanguage: ["Hindi", "English"],
    },
  };
  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    name: st.org_name,
    alternateName: "Pavitraan",
    url: site.url,
    publisher: { "@id": `${site.url}/#organization` },
    inLanguage: "en-IN",
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(website).replace(/</g, "\\u003c") }} />
    </>
  );
}
