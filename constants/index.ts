import { RxGithubLogo, RxLinkedinLogo, RxTwitterLogo } from "react-icons/rx";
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
    // TODO: replace with your real profile
    link: "https://github.com/huzaifa",
  },
  {
    name: "LinkedIn",
    icon: RxLinkedinLogo,
    // TODO: replace with your real profile
    link: "https://www.linkedin.com/in/huzaifa",
  },
  {
    name: "Email",
    icon: SiGmail,
    link: "mailto:huzaifa@21staic.ai",
  },
] as const;

/**
 * TODO — these three are placeholders.
 *
 * Replace them with work you have actually done, and put a real screenshot at
 * each `image` path. A portfolio's only job is to be evidence, so invented
 * entries are worth less than three honest ones. Numbers land harder than
 * adjectives: what it cost before, what it costs now, how long it has been up.
 */
export const PROJECTS = [
  {
    title: "Production deployment on a $0 bill",
    description:
      "A live production system on an always-free cloud tier — TLS, firewall, automated backups and a rollback path, costing nothing per month. Replace this with the real stack, what it serves, and how long it has been running.",
    image: "/projects/project-1.png",
    link: "https://example.com",
  },
  {
    title: "Cloud cost reduction",
    description:
      "Right-sized compute, removed orphaned volumes and stale snapshots, and moved steady workloads onto committed pricing. Replace this with the actual before and after figures and the period they cover.",
    image: "/projects/project-2.png",
    link: "https://example.com",
  },
  {
    title: "CI/CD and monitoring pipeline",
    description:
      "Build, test and deploy on every push, with uptime checks, metrics and alerting so problems are found before customers report them. Replace this with the real pipeline, the tooling, and what it deploys.",
    image: "/projects/project-3.png",
    link: "https://example.com",
  },
] as const;

export const FOOTER_DATA = [
  {
    title: "Find me",
    data: [
      {
        name: "GitHub",
        icon: RxGithubLogo,
        link: "https://github.com/huzaifa",
      },
      {
        name: "LinkedIn",
        icon: RxLinkedinLogo,
        link: "https://www.linkedin.com/in/huzaifa",
      },
      {
        name: "X",
        icon: RxTwitterLogo,
        link: "https://x.com/",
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
  // TODO: point this at your own repository once you have pushed it
  sourceCode: "https://github.com/huzaifa",
} as const;
