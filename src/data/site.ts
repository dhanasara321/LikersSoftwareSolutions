/**
 * Single source of truth for contact details, navigation, social links,
 * and the few numeric claims the client has confirmed.
 */

export const SITE = {
  name: "Liker's Software Solutions",
  shortName: "Liker's",
  tagline: "Software, web applications, and training from Chennai.",
  description:
    "Liker's Software Solutions is a Chennai-based software studio building websites, web applications, and digital products — plus hands-on software training.",
  location: "Chennai, Tamil Nadu, India",
  address: {
    line1: "28/2, Amman Kovil Street",
    line2: "Dever Nagar, Padi",
    city: "Chennai",
    state: "Tamil Nadu",
    postalCode: "600050",
    country: "India",
    mapUrl: "https://maps.app.goo.gl/dEhggpab9drTEcBcA",
  },
  phones: [
    { display: "+91 89396 50715", href: "tel:+918939650715" },
    { display: "+91 82482 69823", href: "tel:+918248269823" },
  ],
  email: "likerssoftwaresolutions@gmail.com",
  website: "https://www.likerssoftwaresolutions.com",
  whatsapp:
    "https://wa.me/918939650715?text=" +
    encodeURIComponent(
      "Hello Liker's Software Solutions, I would like to know more about your services.",
    ),
  enrollmentUrl: "https://forms.gle/NXECFRWc82yKZUoVA",
  formspreeId: "mykvpadb",
  socials: [
    {
      label: "Instagram",
      href: "https://www.instagram.com/likers_2026/",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/liker-s-software-solutions-3b4496411/",
    },
    {
      label: "Facebook",
      href: "https://www.facebook.com/profile.php?id=61590247296207",
    },
    {
      label: "X",
      href: "https://x.com/likers_2026",
    },
  ],
} as const;

export const NAV_LINKS = [
  { label: "Services", to: "/#services" },
  { label: "Work", to: "/work" },
  { label: "Courses", to: "/courses" },
  { label: "Studio", to: "/#studio" },
  { label: "Contact", to: "/#contact" },
] as const;

/** Confirmed by the client. Keep these together so they are easy to audit. */
export const CONFIRMED_STATS = [
  { value: "8", label: "Services" },
  { value: "8", label: "Courses" },
  { value: "4", label: "Team members" },
  { value: "98%", label: "Client retention" },
] as const;

export const CONFIRMED_CLAIMS = [
  "24/7 support",
  "99.9% uptime",
  "Free business consultation",
  "Placement support",
  "Course completion certificate",
] as const;
