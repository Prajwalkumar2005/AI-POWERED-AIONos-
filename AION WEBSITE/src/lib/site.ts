/**
 * Site-wide settings. Replace the placeholders marked TODO before launch.
 */
export const site = {
  name: "AionOS",
  tagline: "Intelligence that's always on.",
  privacyLine: "Always on. Never sharing.",
  description:
    "AionOS is an AI layer for your laptop. It frees memory and storage, archives forgotten files to your own Google Drive, and brings them back when you ask in plain words. Runs on your device.",
  // TODO: set NEXT_PUBLIC_SITE_URL in .env once the domain is bought.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  version: "v0.0.1",
  status: "Early development",
  company: "[Your company]", // TODO: company name, when it exists
  founder: "Prajwal",
  founderFullName: "Prajwalkumar Methe",
  // Put your photo at public/images/founder.jpg (square, at least 400 x 400). Initials show until then.
  founderPhoto: "/images/founder.jpg",
  links: {
    github: "https://github.com/Prajwalkumar2005/ai-powered-os",
    linkedin: "https://www.linkedin.com/in/prajwalkumarmethe/",
    contactEmail: "", // TODO: optional public contact email
  },
} as const;

export const nav = [
  { href: "#features", label: "Features" },
  { href: "#how", label: "How it works" },
  { href: "#privacy", label: "Privacy" },
  { href: "#roadmap", label: "Roadmap" },
  { href: "#faq", label: "FAQ" },
] as const;
