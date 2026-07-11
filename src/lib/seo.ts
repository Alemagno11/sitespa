import { siteInfo } from "../data/site";

const openHours = siteInfo.hours.filter((h) => h.schemaDay !== null);

export function buildLocalBusinessSchema(siteUrl: string, imageUrl?: string) {
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "DryCleaningOrLaundry"],
    name: siteInfo.name,
    ...(imageUrl ? { image: imageUrl } : {}),
    telephone: `+${siteInfo.whatsappNumber}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteInfo.address.street,
      addressLocality: siteInfo.address.city,
      addressRegion: siteInfo.address.state,
      postalCode: siteInfo.address.postalCode,
      addressCountry: siteInfo.address.country,
    },
    openingHoursSpecification: openHours.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.schemaDay,
      opens: h.value.split("–")[0],
      closes: h.value.split("–")[1],
    })),
    priceRange: "R$40,00–R$200,00",
    sameAs: [siteInfo.instagram.url, siteInfo.facebook.url],
    url: siteUrl,
  };
}
