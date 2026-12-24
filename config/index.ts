import type { Metadata } from "next";

/**
 * The CV, served straight out of `public`. Kept here rather than beside the
 * contact form so the hero can link to it without importing that component's
 * whole client bundle, and so the path is stated once: the filename is what
 * a browser saves the file as, which is why it is a person's name and role
 * and not "cv.pdf".
 */
export const CV_HREF = "/cv/Huzaifa_Abid_DevOps_Engineer.pdf";

/**
 * The deployed origin. Open Graph and sitemap URLs have to be absolute, and
 * without a base they resolve against localhost, so a shared link previews
 * blank. Set NEXT_PUBLIC_SITE_URL in the host's environment to the real
 * domain; the fallback only keeps local development working.
 */
export const SITE_URL = (() => {
  const strip = (u: string) => u.replace(/\/$/, "");

  // Set this on the host to pin the canonical origin, including when a custom
  // domain is added later.
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return strip(process.env.NEXT_PUBLIC_SITE_URL);
  }

  // Vercel sets this to the project's production hostname, without a scheme.
  // It is the safety net: forget the variable above and Open Graph images and
  // the sitemap still resolve against the real domain rather than localhost,
  // which is the failure that makes a shared link preview blank. Only read on
  // the server - sitemap, robots and the metadata in layout are the only
  // consumers, and all three are server side.
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }

  return "http://localhost:3000";
})();
export const siteConfig: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Huzaifa Abid | DevOps & Cloud Engineer",
  description:
    "DevOps and cloud engineer. I get your app live on the cloud, cut your monthly bill, and keep it running 24/7. Freelance and contract work, onsite or remote.",
  keywords: [
    "devops engineer",
    "cloud engineer",
    "site reliability",
    "aws",
    "azure",
    "oracle cloud",
    "digitalocean",
    "cloudflare",
    "docker",
    "kubernetes",
    "terraform",
    "ansible",
    "ci/cd",
    "github actions",
    "jenkins",
    "prometheus",
    "grafana",
    "linux",
    "nginx",
    "cloud cost optimization",
    "infrastructure as code",
    "monitoring",
    "uptime",
  ] as Array<string>,
  authors: {
    name: "Huzaifa Abid",
    url: "https://github.com/Huzaifa4ever",
  },
  creator: "Huzaifa Abid",
  openGraph: {
    type: "website",
    title: "Huzaifa Abid | DevOps & Cloud Engineer",
    description:
      "I deploy your application properly, cut what you pay to run it, and keep it up. DevOps and cloud engineering, freelance and contract.",
    siteName: "Huzaifa Abid",
  },
  robots: {
    index: true,
    follow: true,
  },
  twitter: {
    card: "summary_large_image",
    title: "Huzaifa Abid | DevOps & Cloud Engineer",
    description:
      "I deploy your application properly, cut what you pay to run it, and keep it up.",
  },
} as const;
