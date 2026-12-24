/**
 * Certifications, read off the certificates themselves rather than typed from
 * memory, so every title, issuer and date here matches the document it links
 * to. Change the document, change this.
 *
 * Each entry carries a `proof`: either a public verify URL the issuer hosts,
 * or the certificate itself under /certificates. A credential nobody can
 * check is a claim, and a page full of unverifiable claims is worth less than
 * a short list of checkable ones.
 */

export type CertGroup = "Cloud" | "CI/CD" | "Kubernetes" | "AI" | "Client";

export type Certification = {
  title: string;
  issuer: string;
  /** Shown as given. Month and year is enough. */
  date: string;
  group: CertGroup;
  /** Hours of instruction, course count, credential number - whatever the
   *  certificate actually states. Left out when it states none. */
  meta?: string;
  /** Where it can be checked. */
  proof: { label: string; href: string };
  /** Pinned to the top row, shown as a full card. */
  featured?: boolean;
  /** Which collapsed track it belongs to. Featured entries have none. */
  track?: TrackId;
};

export type TrackId = "jenkins" | "anthropic" | "prompting";

export type Track = {
  id: TrackId;
  title: string;
  issuer: string;
  /** One line on why a client should care, not a description of the course. */
  note: string;
};

/**
 * The long tail, collapsed.
 *
 * Nineteen cards side by side asks a visitor to read nineteen things to learn
 * one, and a client reading a DevOps portfolio does not want a list of course
 * completions. Three summary rows say the same thing in a glance, and open
 * for anyone who wants the detail.
 */
export const TRACKS: readonly Track[] = [
  {
    id: "jenkins",
    title: "Jenkins & CI/CD",
    issuer: "LinkedIn Learning",
    note: "Pipelines, build automation and running Jenkins on cloud infrastructure.",
  },
  {
    id: "anthropic",
    title: "Claude, agents & AI fluency",
    issuer: "Anthropic",
    note: "Agent skills, subagents and Claude Code, applied to automating delivery work.",
  },
  {
    id: "prompting",
    title: "Applied AI & prompting",
    issuer: "Google, AI SkillBridge",
    note: "Two Google specializations and an eight week national AI programme.",
  },
] as const;

export const CERT_GROUPS: readonly CertGroup[] = [
  "Cloud",
  "CI/CD",
  "Kubernetes",
  "AI",
  "Client",
] as const;

export const CERTIFICATIONS: readonly Certification[] = [
  {
    // Awarded by the client for the PLC platform in the projects section, so
    // it is evidence of delivered work rather than of coursework. It leads.
    title: "Unified AI Industrial Platform",
    issuer: "21st Century AIC",
    date: "November 2026",
    group: "Client",
    meta: "DevOps Engineer · Cert. P2-2026-008",
    proof: {
      label: "View certificate",
      href: "/certificates/client-unified-ai-industrial-platform.pdf",
    },
    featured: true,
  },
  {
    // A Microsoft Learn achievement for the AZ-305 learning path, not the
    // AZ-305 exam credential. Titled exactly as the certificate reads.
    title: "Design Microsoft Azure Infrastructure Solutions",
    issuer: "Microsoft Learn",
    date: "October 2026",
    group: "Cloud",
    meta: "Azure architecture learning path",
    proof: {
      label: "Microsoft Learn profile",
      href: "https://learn.microsoft.com/en-us/users/huzaifaabid-7964/",
    },
    featured: true,
  },
  {
    title: "HELM MasterClass: Kubernetes Packaging Manager",
    issuer: "Udemy",
    date: "November 2025",
    group: "Kubernetes",
    meta: "4.5 hours",
    proof: {
      label: "Verify on Udemy",
      href: "https://ude.my/UC-ef961dec-3bf5-4fab-b1c3-6b92208b9c8e",
    },
    featured: true,
  },

  {
    title: "Continuous Integration / Continuous Delivery (CI/CD) with Jenkins",
    issuer: "LinkedIn Learning",
    date: "January 2026",
    group: "CI/CD",
    meta: "Learning path · 5 h 54 m",
    proof: { label: "View certificate", href: "/certificates/jenkins-cicd-path.pdf" },
    track: "jenkins",
  },
  {
    title: "Jenkins Essential Training",
    issuer: "LinkedIn Learning",
    date: "January 2026",
    group: "CI/CD",
    meta: "2 h 35 m",
    proof: {
      label: "View certificate",
      href: "/certificates/jenkins-essential-training.pdf",
    },
    track: "jenkins",
  },
  {
    title: "Running Jenkins on AWS",
    issuer: "LinkedIn Learning",
    date: "January 2026",
    group: "CI/CD",
    meta: "Deploying and managing Jenkins on cloud infrastructure · 1 h 38 m",
    proof: { label: "View certificate", href: "/certificates/jenkins-on-aws.pdf" },
    track: "jenkins",
  },
  {
    title: "Learning Jenkins: Automating Software Development and System Administration",
    issuer: "LinkedIn Learning",
    date: "January 2026",
    group: "CI/CD",
    meta: "1 h 40 m",
    proof: { label: "View certificate", href: "/certificates/jenkins-automating.pdf" },
    track: "jenkins",
  },

  {
    title: "Google AI Essentials",
    issuer: "Google · Coursera",
    date: "June 2026",
    group: "AI",
    meta: "Specialization · 5 courses",
    proof: {
      label: "Verify on Coursera",
      href: "https://coursera.org/verify/specialization/D3SNAYUAZX6O",
    },
    track: "prompting",
  },
  {
    title: "Google Prompting Essentials",
    issuer: "Google · Coursera",
    date: "June 2026",
    group: "AI",
    meta: "Specialization · 4 courses",
    proof: {
      label: "Verify on Coursera",
      href: "https://coursera.org/verify/specialization/C9KLU7ZDY6IM",
    },
    track: "prompting",
  },
  {
    title: "ACT AI National AI Training Programme",
    issuer: "AI SkillBridge · HEC · NAVTTC",
    date: "Cycle 1",
    group: "AI",
    meta: "Eight weeks · Prime Minister's Youth Programme",
    proof: {
      label: "View certificate",
      href: "/certificates/act-ai-national-programme.pdf",
    },
    track: "prompting",
  },
  {
    title: "Prompt Engineering with ChatGPT",
    issuer: "Certificate 9548087",
    date: "December 2025",
    group: "AI",
    proof: {
      label: "View certificate",
      href: "/certificates/prompt-engineering-chatgpt.pdf",
    },
    track: "prompting",
  },
  {
    title: "AI Fluency: Framework & Foundations",
    issuer: "Anthropic",
    date: "May 2026",
    group: "AI",
    proof: {
      label: "View certificate",
      href: "/certificates/anthropic-ai-fluency-framework.pdf",
    },
    track: "anthropic",
  },
  {
    title: "AI Fluency: AI Capabilities & Limitations",
    issuer: "Anthropic",
    date: "May 2026",
    group: "AI",
    proof: {
      label: "View certificate",
      href: "/certificates/anthropic-ai-fluency-capabilities.pdf",
    },
    track: "anthropic",
  },
  {
    title: "Claude Code 101",
    issuer: "Anthropic",
    date: "May 2026",
    group: "AI",
    proof: {
      label: "View certificate",
      href: "/certificates/anthropic-claude-code-101.pdf",
    },
    track: "anthropic",
  },
  {
    title: "Introduction to agent skills",
    issuer: "Anthropic",
    date: "May 2026",
    group: "AI",
    proof: { label: "View certificate", href: "/certificates/anthropic-agent-skills.pdf" },
    track: "anthropic",
  },
  {
    title: "Introduction to subagents",
    issuer: "Anthropic",
    date: "May 2026",
    group: "AI",
    proof: { label: "View certificate", href: "/certificates/anthropic-subagents.pdf" },
    track: "anthropic",
  },
  {
    title: "Introduction to Claude Cowork",
    issuer: "Anthropic",
    date: "May 2026",
    group: "AI",
    proof: {
      label: "View certificate",
      href: "/certificates/anthropic-claude-cowork.pdf",
    },
    track: "anthropic",
  },
  {
    title: "AI Fluency for Small Businesses",
    issuer: "Anthropic · PayPal",
    date: "May 2026",
    group: "AI",
    proof: {
      label: "View certificate",
      href: "/certificates/anthropic-ai-fluency-small-business.pdf",
    },
    track: "anthropic",
  },
  {
    title: "AI Fluency for educators",
    issuer: "Anthropic",
    date: "May 2026",
    group: "AI",
    proof: {
      label: "View certificate",
      href: "/certificates/anthropic-ai-fluency-educators.pdf",
    },
    track: "anthropic",
  },
  {
    title: "AI Fluency for students",
    issuer: "Anthropic",
    date: "May 2026",
    group: "AI",
    proof: {
      label: "View certificate",
      href: "/certificates/anthropic-ai-fluency-students.pdf",
    },
    track: "anthropic",
  },
] as const;
