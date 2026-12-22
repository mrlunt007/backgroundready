import { getAllServices } from "@/lib/content/services";
import type { Service } from "@/types/service";

export type ServiceCategory = {
  id: string;
  title: string;
  description: string;
  href: string;
};

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: "Employment data privacy",
    title: "Employment data privacy",
    description:
      "Freeze guidance, report reviews, and clearer control over The Work Number and related employment databases.",
    href: "/services/employment-data-freeze",
  },
  {
    id: "Background check preparation",
    title: "Background check preparation",
    description:
      "Review your real work history, spot date or title mismatches, and prepare a consistent record before screening starts.",
    href: "/services/record-review",
  },
  {
    id: "Interview preparation",
    title: "Interview preparation",
    description:
      "Practice answering questions about gaps, titles, and references with language that matches your written application.",
    href: "/services/mock-interview",
  },
];

export function getServicesByCategory(): Array<
  ServiceCategory & { services: Service[] }
> {
  const services = getAllServices();

  return SERVICE_CATEGORIES.map((category) => ({
    ...category,
    services: services.filter((service) => service.category === category.id),
  })).filter((category) => category.services.length > 0);
}

export function getUncategorizedServices(): Service[] {
  const known = new Set(SERVICE_CATEGORIES.map((category) => category.id));
  return getAllServices().filter((service) => !known.has(service.category));
}
