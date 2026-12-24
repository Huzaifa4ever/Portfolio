import { RxGithubLogo, RxLinkedinLogo } from "react-icons/rx";
import { SiGmail, SiWhatsapp } from "react-icons/si";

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
 * `short` is what the tile prints. The full `skill_name` stays on the image's
 * alt text and in the tooltip, so nothing is lost: it only stops "Amazon Web
 * Services" being clipped to "Amazon We..." in a 62px caption.
 */

/**
 * Every mark is pre-normalised in public/skills: trimmed to its own ink, then
 * scaled so each carries roughly the same optical weight rather than the same
 * bounding box - a filled disc and an outlined glyph at identical box sizes do
 * not read as the same size. So one width/height here is right for all of them.
 */

/** Where it runs. */
export const CLOUD_SKILL = [
  { skill_name: "Microsoft Azure", short: "Azure", image: SKILL_ICON.azure, ...ICON },
  { skill_name: "Oracle Cloud", short: "Oracle", image: SKILL_ICON.oracle, ...ICON },
  { skill_name: "Amazon Web Services", short: "AWS", image: SKILL_ICON.aws, ...ICON },
  { skill_name: "DigitalOcean", short: "Digital\u200BOcean", image: SKILL_ICON.digitalocean, ...ICON },
] as const;

/** What builds and ships it. */
export const CICD_SKILL = [
  { skill_name: "Jenkins", image: SKILL_ICON.jenkins, ...ICON },
  { skill_name: "GitHub Actions", image: SKILL_ICON.githubactions, ...ICON },
  { skill_name: "Maven", image: SKILL_ICON.maven, ...ICON },
  { skill_name: "Argo CD", image: SKILL_ICON.argocd, ...ICON },
  { skill_name: "Sonatype Nexus", short: "Nexus", image: SKILL_ICON.nexus, ...ICON },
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
  { skill_name: "Apache HTTP Server", short: "Apache", image: SKILL_ICON.apache, ...ICON },
] as const;

/** Where the data sits. */
export const DATABASE_SKILL = [
  { skill_name: "MongoDB", image: SKILL_ICON.mongodb, ...ICON },
  { skill_name: "MySQL", image: SKILL_ICON.mysql, ...ICON },
  { skill_name: "Redis", image: SKILL_ICON.redis, ...ICON },
] as const;

/** What the automation and the apps are written in. */
export const LANGUAGE_SKILL = [
  { skill_name: "Python", image: SKILL_ICON.python, ...ICON },
  { skill_name: "Bash", image: SKILL_ICON.bash, ...ICON },
  { skill_name: "YAML", image: SKILL_ICON.yaml, ...ICON },
  { skill_name: "React", image: SKILL_ICON.react, ...ICON },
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
    link: "mailto:huzaifaabid0156@gmail.com",
  },
  {
    // wa.me wants the number in full international form with no +, spaces or
    // dashes, or it opens WhatsApp on a blank chat instead of this one.
    name: "WhatsApp",
    icon: SiWhatsapp,
    link: "https://wa.me/923071616156",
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
    title: "Industrial PLC Platform",
    // The platform is a badge on the card now, so the title no longer has to
    // carry "on Azure" and repeat it.
    platform: { name: "Microsoft Azure", icon: SKILL_ICON.azure },
    description:
      "Telemetry and anomaly detection for factory PLCs, on AKS with Azure Database behind it. Every tag carries a 30-second forecast and a health score, so an operator sees trouble forming instead of an alarm after the fact.",
    // Every tag is a phrase from the description above. Nothing here is a
    // capability I have not already claimed in a sentence I can defend.
    tags: ["AKS", "Azure Database", "Anomaly detection"],
    client: true,
    // The summary card leads; the screens behind it are the evidence.
    images: [
      PROJECT_IMAGE.project1,
      PROJECT_IMAGE.plc1,
      PROJECT_IMAGE.plc2,
      PROJECT_IMAGE.plc3,
      PROJECT_IMAGE.plc4,
      PROJECT_IMAGE.plc5,
    ],
  },
  {
    title: "ZariKhata",
    platform: { name: "Oracle Cloud", icon: SKILL_ICON.oracle },
    description:
      "A trading and ledger system for an agri-chemical retailer, running on Oracle Cloud. Sales, stock, expenses and a per-company ledger, with the shop's credit rules enforced in the form itself.",
    tags: ["Company ledger", "Stock & sales", "Credit rules"],
    client: true,
    images: [
      PROJECT_IMAGE.project2,
      PROJECT_IMAGE.zari1,
      PROJECT_IMAGE.zari2,
      PROJECT_IMAGE.zari3,
    ],
  },
  {
    title: "ImageShrink",
    platform: { name: "Microsoft Azure", icon: SKILL_ICON.azure },
    description:
      "A Dockerfile linter, shipped as a published VS Code extension and a web workbench deployed on Azure. 24 rules run offline with one-click fixes; a representative image goes from 900MB to 70MB.",
    tags: ["VS Code extension", "24 lint rules", "900MB to 70MB"],
    client: false,
    images: [
      PROJECT_IMAGE.project3,
      PROJECT_IMAGE.shrink1,
      PROJECT_IMAGE.shrink2,
      PROJECT_IMAGE.shrink3,
    ],
  },
] as const;

export const FOOTER_DATA = [
  {
    title: "Navigate",
    data: [
      { name: "About me", icon: null, link: "#about-me" },
      { name: "Stack", icon: null, link: "#skills" },
      { name: "Work", icon: null, link: "#projects" },
    ],
  },
  {
    title: "What I do",
    data: [
      { name: "Cloud deployment", icon: null, link: "#skills" },
      { name: "Cost reduction", icon: null, link: "#skills" },
      { name: "Monitoring & uptime", icon: null, link: "#skills" },
      { name: "CI/CD pipelines", icon: null, link: "#skills" },
    ],
  },
  {
    title: "Elsewhere",
    data: [
      { name: "GitHub", icon: null, link: "https://github.com/Huzaifa4ever" },
      {
        name: "LinkedIn",
        icon: null,
        link: "https://www.linkedin.com/in/huzaifa-abid-devops-engineer/",
      },
      { name: "WhatsApp", icon: null, link: "https://wa.me/923071616156" },
      { name: "Email", icon: null, link: "mailto:huzaifaabid0156@gmail.com" },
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
