import type { Metadata } from "next";

/**
 * If this site ever gets a public domain, add `metadataBase` here - without
 * it, Open Graph image paths resolve against localhost and link previews come
 * out blank when the URL is shared.
 */
export const siteConfig: Metadata = {
  title: "Huzaifa Abid | DevOps & Cloud Engineer",
  description:
    "DevOps and cloud engineer. I get your app live on the cloud, cut your monthly bill, and keep it running 24/7. Freelance and contract work, remote worldwide.",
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
  twitter: {
    card: "summary_large_image",
    title: "Huzaifa Abid | DevOps & Cloud Engineer",
    description:
      "I deploy your application properly, cut what you pay to run it, and keep it up.",
  },
} as const;
