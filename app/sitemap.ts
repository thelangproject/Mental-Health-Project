import type { MetadataRoute } from "next";
import { resourceTopics } from "@/content/resources";
import { interviews } from "@/content/interviews";

const baseUrl = "https://www.swwellnessinitiative.org";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/resources",
    "/interviews",
    "/stories",
    "/check-in",
    "/get-help",
    "/impact",
    "/research",
    "/join",
    "/contact",
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const resourceRoutes = resourceTopics.map((topic) => ({
    url: `${baseUrl}/resources/${topic.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const interviewRoutes = interviews.map((interview) => ({
    url: `${baseUrl}/interviews/${interview.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...resourceRoutes, ...interviewRoutes];
}
