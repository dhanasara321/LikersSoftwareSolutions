import {
  AppWindow,
  Code2,
  GraduationCap,
  Layout,
  Megaphone,
  Search,
  ShoppingCart,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export type ServiceGroup = {
  label: string;
  services: Service[];
};

/**
 * The eight services from the existing site, grouped so the home page
 * reads as an index rather than a grid of identical cards.
 */
export const SERVICE_GROUPS: ServiceGroup[] = [
  {
    label: "Build",
    services: [
      {
        title: "Static Website Development",
        description:
          "Fast, responsive websites for businesses, portfolios and landing pages.",
        icon: Layout,
      },
      {
        title: "Dynamic Website Development",
        description:
          "Scalable websites with databases, dashboards and powerful business features.",
        icon: Code2,
      },
      {
        title: "Web Application Development",
        description:
          "Custom web applications designed around your business requirements.",
        icon: AppWindow,
      },
      {
        title: "E-Commerce Website",
        description:
          "Modern online stores with products, payments, orders and management.",
        icon: ShoppingCart,
      },
    ],
  },
  {
    label: "Grow",
    services: [
      {
        title: "SEO Services",
        description:
          "Improve your Google visibility, rankings and organic traffic.",
        icon: Search,
      },
      {
        title: "Digital Marketing",
        description:
          "Social media and digital campaigns focused on reach and conversions.",
        icon: Megaphone,
      },
    ],
  },
  {
    label: "Support",
    services: [
      {
        title: "Website Maintenance",
        description:
          "Updates, security, improvements and reliable technical support.",
        icon: Wrench,
      },
    ],
  },
  {
    label: "Learn",
    services: [
      {
        title: "Software Training",
        description:
          "Practical technology training to improve digital skills and productivity.",
        icon: GraduationCap,
      },
    ],
  },
];

export const ALL_SERVICES = SERVICE_GROUPS.flatMap((group) => group.services);

/** Options for the contact form's service picker. */
export const SERVICE_OPTIONS = [
  ...ALL_SERVICES.map((service) => service.title),
  "Other",
];
