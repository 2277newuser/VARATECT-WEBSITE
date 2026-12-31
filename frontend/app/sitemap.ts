import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const siteUrl = "https://varatect.com";
const publicRoutes = [
  "/",
  "/architect-in-pathanamthitta/",
  "/capsules/",
  "/studio/",
  "/portfolio/",
  "/contact/",
  "/vara-pro/",
  "/vara-home/",
  "/vara-revive/",
  "/vara-biz/",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return publicRoutes.map((route) => ({
    url: `${siteUrl}${route}`,
  }));
}
