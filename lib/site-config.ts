export const site = {
  name: "DiasporaLaunch",
  tagline: "Build your business between two worlds.",
  description:
    "DiasporaLaunch helps African diaspora founders launch websites, use AI, and grow online with hands-on support.",
  ogImage: "/og-image.png",
  url: "https://www.diasporalaunch.com",
  email: "hello@diasporalaunch.com",
  founder: "Yoseph",
  calendly: "https://calendly.com/hello-diasporalaunch",
  social: {
    youtube: "https://youtube.com/@diasporalaunch",
    linkedin: "https://www.linkedin.com/company/diasporalaunch",
    twitter: "https://twitter.com/diasporalaunch",
    instagram: "https://instagram.com/diasporalaunch",
    tiktok: "https://tiktok.com/@diasporalaunch",
  },
} as const;

export const navLinks = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/programs", label: "Programs" },
  { href: "/blog", label: "Blog" },
  { href: "/community", label: "Community" },
  { href: "/pricing", label: "Pricing" },
] as const;

export const footerLinks = {
  Company: [
    { href: "/about", label: "About" },
    { href: "/community", label: "Community" },
    { href: "/contact", label: "Contact" },
  ],
  Offerings: [
    { href: "/services", label: "Services" },
    { href: "/programs", label: "Programs" },
    { href: "/pricing", label: "Pricing" },
  ],
  Resources: [
    { href: "/blog", label: "Blog" },
    { href: "/#starter-kit", label: "Newsletter" },
    { href: "/contact", label: "Book a call" },
  ],
  Legal: [
    { href: "/legal/privacy", label: "Privacy" },
    { href: "/legal/terms", label: "Terms" },
  ],
} as const;
