import { RxGithubLogo, RxLinkedinLogo } from "react-icons/rx";
import { SiGmail } from "react-icons/si";

/**
 * Everything personal about this site lives in this file.
 *
 * The skill rows are grouped the way the work actually divides up — where it
 * runs, what it runs in, what builds and ships it, what watches it, and what
 * stores the data — rather than the frontend/backend split a product engineer
 * would use.
 */

const ICON = { width: 70, height: 70 } as const;

/** Where it runs. */
export const CLOUD_SKILL = [
  { skill_name: "Amazon Web Services", image: "aws.png", ...ICON },
  { skill_name: "Microsoft Azure", image: "azure.png", ...ICON },
  { skill_name: "Oracle Cloud", image: "oracle.png", ...ICON },
  { skill_name: "DigitalOcean", image: "digitalocean.png", ...ICON },
  { skill_name: "Cloudflare", image: "cloudflare.png", ...ICON },
] as const;

/** What it runs in. */
export const PLATFORM_SKILL = [
  { skill_name: "Docker", image: "docker.png", ...ICON },
  { skill_name: "Kubernetes", image: "kubernetes.png", ...ICON },
  { skill_name: "Linux", image: "linux.png", ...ICON },
  { skill_name: "Ubuntu", image: "ubuntu.png", ...ICON },
  { skill_name: "Nginx", image: "nginx.png", ...ICON },
] as const;

/** What builds and ships it. */
export const AUTOMATION_SKILL = [
  { skill_name: "Terraform", image: "terraform.png", ...ICON },
  { skill_name: "Ansible", image: "ansible.png", ...ICON },
  { skill_name: "GitHub Actions", image: "githubactions.png", ...ICON },
  { skill_name: "Jenkins", image: "jenkins.png", ...ICON },
  { skill_name: "GitLab CI", image: "gitlab.png", ...ICON },
  { skill_name: "Python", image: "python.png", ...ICON },
  { skill_name: "Git", image: "git.png", ...ICON },
] as const;

/** What watches it. */
export const OBSERVABILITY_SKILL = [
  { skill_name: "Prometheus", image: "prometheus.png", ...ICON },
  { skill_name: "Grafana", image: "grafana.png", ...ICON },
] as const;

/** What stores the data. */
export const DATA_SKILL = [
  { skill_name: "PostgreSQL", image: "postgresql.png", ...ICON },
  { skill_name: "MySQL", image: "mysql.png", ...ICON },
  { skill_name: "MongoDB", image: "mongodb.png", ...ICON },
  { skill_name: "Redis", image: "redis.png", ...ICON },
] as const;

export const SOCIALS = [
  {
    name: "GitHub",
    icon: RxGithubLogo,
    link: "https://github.com/Huzaifa4ever",
  },
  {
    name: "LinkedIn",
    icon: RxLinkedinLogo,
    link: "https://www.linkedin.com/in/huzaifa-abid-devops-engineer/",
  },
  {
    name: "Email",
    icon: SiGmail,
    link: "mailto:huzaifa@21staic.ai",
  },
] as const;

/**
 * Client deployments are private, so these carry no `link` — the card renders
 * as a plain panel rather than a dead href. Add one only for work that is
 * genuinely public.
 *
 * Read these once more before you publish and make sure every clause matches
 * what you actually built. They were written from a short brief, so the shape
 * is right but the detail is mine, not yours — and a claim you cannot defend
 * in an interview is worse than no claim. Where a number would fit (requests
 * handled, nodes, rows, how long it has run without an outage), put the real
 * one in: numbers land harder than adjectives.
 */
export const PROJECTS = [
  {
    title: "Industrial PLC system on Azure",
    description:
      "A control-system platform for industrial PLCs, running on Azure Kubernetes Service with Azure SQL behind it. AKS scales the workload out as shop-floor load rises rather than being sized for the worst case and paid for around the clock, and the database sits on private networking rather than a public endpoint — so the data tier is not reachable from the internet at all. TLS throughout, secrets held outside the images, and rollout and rollback handled by the cluster.",
    image: "/projects/project-1.png",
  },
  {
    title: "Zari Khata — POS for an agri-chemical retailer",
    description:
      "A point-of-sale system for an agricultural chemical business, deployed and run on Oracle Cloud Infrastructure. Covers day-to-day trading for the shop: stock, billing and sales records, on infrastructure sized to keep the running cost low enough for a single retailer to carry.",
    image: "/projects/project-2.png",
  },
  {
    title: "Image Shrink AI",
    description:
      "An AI image compression service that cuts file size while holding visual quality, built and deployed end to end — the model serving, the pipeline around it, and the infrastructure it runs on.",
    image: "/projects/project-3.png",
  },
] as const;

export const FOOTER_DATA = [
  {
    title: "Find me",
    data: [
      {
        name: "GitHub",
        icon: RxGithubLogo,
        link: "https://github.com/Huzaifa4ever",
      },
      {
        name: "LinkedIn",
        icon: RxLinkedinLogo,
        link: "https://www.linkedin.com/in/huzaifa-abid-devops-engineer/",
      },
    ],
  },
  {
    title: "What I do",
    data: [
      { name: "Cloud deployment", icon: null, link: "#skills" },
      { name: "Cost reduction", icon: null, link: "#skills" },
      { name: "Monitoring & uptime", icon: null, link: "#skills" },
    ],
  },
  {
    title: "Get in touch",
    data: [
      {
        name: "huzaifa@21staic.ai",
        icon: null,
        link: "mailto:huzaifa@21staic.ai",
      },
      { name: "Remote — worldwide", icon: null, link: "#about-me" },
    ],
  },
] as const;

export const NAV_LINKS = [
  { title: "About me", link: "#about-me" },
  { title: "Stack", link: "#skills" },
  { title: "Work", link: "#projects" },
] as const;

export const LINKS = {
  sourceCode: "https://github.com/Huzaifa4ever",
} as const;
