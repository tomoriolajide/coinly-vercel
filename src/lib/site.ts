export const DESIGN_SYSTEM_URL = "https://www.figma.com/design/ef3jLJJPg2jSgQGOadhdb1/Coinly-design-system";

/** Deep link to a page inside the Coinly Design System Figma file. */
export const designSystemPage = (nodeId: string) => `${DESIGN_SYSTEM_URL}?node-id=${nodeId}`;

export const designSystemLinks = [
  { label: "Getting started", href: designSystemPage("6-2") },
  { label: "Foundations", href: designSystemPage("6-4") },
  { label: "Components", href: designSystemPage("6-10") },
  { label: "Patterns", href: designSystemPage("6-34") },
];

export const nav = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "FAQs", href: "/faqs" },
];

export const footerColumns = [
  {
    title: "Product",
    links: [
      { label: "Company card", href: "/#services" },
      { label: "Download", href: "/#app" },
      { label: "Security", href: "/#security" },
      { label: "Support", href: "/contact" },
      { label: "Feature request", href: "/contact" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Explore", href: "/#services" },
      { label: "Learn", href: "/faqs" },
      { label: "Blog", href: "/about#articles" },
      { label: "Taxes", href: "/faqs" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Careers", href: "/contact" },
      { label: "Terms", href: "/terms" },
      { label: "Privacy", href: "/privacy" },
    ],
  },
];

export const socials = [
  { label: "Coinly on Instagram", href: "https://instagram.com", icon: "instagram" },
  { label: "Coinly on X", href: "https://x.com", icon: "x" },
  { label: "Coinly on LinkedIn", href: "https://linkedin.com", icon: "linkedin" },
] as const;
