import { profile } from "@/lib/profile";
import { siteUrl } from "@/lib/site";

/** Tells search engines who this site is about. */
export default function PersonJsonLd() {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    url: siteUrl,
    email: `mailto:${profile.email}`,
    homeLocation: { "@type": "Place", name: profile.city },
    sameAs: profile.socials.map(({ url }) => url),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        // Escaping "<" keeps any text from closing the script tag
        __html: JSON.stringify(person).replace(/</g, "\\u003c"),
      }}
    />
  );
}
