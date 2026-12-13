import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    {
      url: "https://dakiflis.no",
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
      alternates: {
        languages: {
          nb: "https://dakiflis.no",
          en: "https://dakiflis.no/en",
        },
      },
    },
    {
      url: "https://dakiflis.no/en",
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
      alternates: {
        languages: {
          nb: "https://dakiflis.no",
          en: "https://dakiflis.no/en",
        },
      },
    },
  ];
}
