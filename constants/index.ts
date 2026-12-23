import { RxGithubLogo, RxLinkedinLogo } from "react-icons/rx";
import { SiGmail } from "react-icons/si";

import { PROJECT_IMAGE, SKILL_ICON } from "@/lib/skill-icons";

/**
 * Everything personal about this site lives in this file.
 *
 * The skill rows are grouped the way the work actually divides up - where it
 * runs, what it runs in, what builds and ships it, what watches it, and what
 * stores the data - rather than the frontend/backend split a product engineer
 * would use.
 */

const ICON = { width: 70, height: 70 } as const;

/**
 * Every mark is pre-normalised in public/skills: trimmed to its own ink, then
 * scaled so each carries roughly the same optical weight rather than the same
 * bounding box - a filled disc and an outlined glyph at identical box sizes do
 * not read as the same size. So one width/height here is right for all of them.
 */

/** Where it runs. */
export const CLOUD_SKILL = [
  { skill_name: "Microsoft Azure", image: SKILL_ICON.azure, ...ICON },
  { skill_name: "Oracle Cloud", image: SKILL_ICON.oracle, ...ICON },
  { skill_name: "Amazon Web Services", image: SKILL_ICON.aws, ...ICON },
  { skill_name: "DigitalOcean", image: SKILL_ICON.digitalocean, ...ICON },
] as const;

/** What builds and ships it. */
export const CICD_SKILL = [
  { skill_name: "Jenkins", image: SKILL_ICON.jenkins, ...ICON },
  { skill_name: "GitHub Actions", image: SKILL_ICON.githubactions, ...ICON },
  { skill_name: "Maven", image: SKILL_ICON.maven, ...ICON },
  { skill_name: "Argo CD", image: SKILL_ICON.argocd, ...ICON },
  { skill_name: "Sonatype Nexus", image: SKILL_ICON.nexus, ...ICON },
] as const;

/** What it runs in. */
export const CONTAINER_SKILL = [
  { skill_name: "Kubernetes", image: SKILL_ICON.kubernetes, ...ICON },
  { skill_name: "Docker", image: SKILL_ICON.docker, ...ICON },
  { skill_name: "Podman", image: SKILL_ICON.podman, ...ICON },
  { skill_name: "Helm", image: SKILL_ICON.helm, ...ICON },
] as const;

/** How the infrastructure is declared. */
export const IAC_SKILL = [
  { skill_name: "Terraform", image: SKILL_ICON.terraform, ...ICON },
  { skill_name: "Ansible", image: SKILL_ICON.ansible, ...ICON },
] as const;

/** What catches it before it ships. */
export const SECURITY_SKILL = [
  { skill_name: "Trivy", image: SKILL_ICON.trivy, ...ICON },
  { skill_name: "SonarQube", image: SKILL_ICON.sonarqube, ...ICON },
] as const;

/** What watches it once it is live. */
export const MONITORING_SKILL = [
  { skill_name: "Prometheus", image: SKILL_ICON.prometheus, ...ICON },
  { skill_name: "Grafana", image: SKILL_ICON.grafana, ...ICON },
] as const;

/** What it runs on. */
export const OS_SKILL = [
  { skill_name: "Linux", image: SKILL_ICON.linux, ...ICON },
  { skill_name: "Ubuntu", image: SKILL_ICON.ubuntu, ...ICON },
] as const;

/** What sits in front of it. */
export const EDGE_SKILL = [
  { skill_name: "Cloudflare", image: SKILL_ICON.cloudflare, ...ICON },
  { skill_name: "Nginx", image: SKILL_ICON.nginx, ...ICON },
  { skill_name: "Apache HTTP Server", image: SKILL_ICON.apache, ...ICON },
] as const;

/** Where the data sits. */
export const DATABASE_SKILL = [
  { skill_name: "MongoDB", image: SKILL_ICON.mongodb, ...ICON },
  { skill_name: "MySQL", image: SKILL_ICON.mysql, ...ICON },
  { skill_name: "Redis", image: SKILL_ICON.redis, ...ICON },
] as const;

/** What the automation is written in. */
export const LANGUAGE_SKILL = [
  { skill_name: "Python", image: SKILL_ICON.python, ...ICON },
] as const;

/** Where the source lives. */
export const VCS_SKILL = [
  { skill_name: "Git", image: SKILL_ICON.git, ...ICON },
  { skill_name: "GitHub", image: SKILL_ICON.github, ...ICON },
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
 * Client deployments are private, so these carry no `link` - the card renders
 * as a plain panel rather than a dead href. Add one only for work that is
 * genuinely public.
 *
 * Read these once more before you publish and make sure every clause matches
 * what you actually built. They were written from a short brief, so the shape
 * is right but the detail is mine, not yours - and a claim you cannot defend
 * in an interview is worse than no claim. Where a number would fit (requests
 * handled, nodes, rows, how long it has run without an outage), put the real
 * one in: numbers land harder than adjectives.
 */
export const PROJECTS = [
  {
    title: "Industrial PLC platform on Azure",
    description:
      "A telemetry and anomaly-detection platform for factory PLCs, running on AKS with Azure Database behind it. Tags stream in over MQTT and a REST API; each one carries a 30-second forecast with a confidence figure, a safe-zone band and a machine-health score, so an operator sees a problem forming rather than an alarm after the fact. A Grafana platform dashboard covers the cluster side - nodes ready, restarts, CrashLoopBackOff, requests against quota, HPA headroom - and a nightly job rolls raw readings into daily summaries to keep the tables bounded. Spend is tracked against a per-day budget and broken out by service.",
    image: PROJECT_IMAGE.project1,
  },
  {
    title: "ZariKhata - trading and ledger system for an agri-chemical retailer",
    description:
      "A full day-to-day trading system for an agricultural chemical business on Oracle Cloud: sales, purchases, stock, expenses, employee salaries and reporting, with a day book that opens on cash in hand, stock at cost and net position. Billing handles part payment and credit per invoice, and the rules of the business are enforced in the form itself - a walk-in with no account cannot be given credit, because there would be no ledger to carry the balance. A per-company ledger tracks what was purchased, what was paid, what is outstanding and what credit is held with each supplier.",
    image: PROJECT_IMAGE.project2,
  },
  {
    title: "ImageShrink - Docker image optimiser",
    description:
      "A Dockerfile linter shipped as a published VS Code extension and a web workbench. The extension carries its own rule engine - 24 rules across size, security and performance - so it runs entirely offline with no account, no sign-in and no server, flagging oversized base images, missing multi-stage builds, unpinned tags, root containers and caches left in layers as you type, each with the megabytes it costs and a one-click fix. The web side runs the same analysis through Groq and returns a rewritten multi-stage build; a representative run takes a 900MB image to 70MB.",
    image: PROJECT_IMAGE.project3,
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
      { name: "Remote - worldwide", icon: null, link: "#about-me" },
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
