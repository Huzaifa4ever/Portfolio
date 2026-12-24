/**
 * Generated - do not edit by hand. Run scripts/hash-icons.py after
 * changing any file in public/skills.
 *
 * The filenames carry a hash of their own contents, so a changed icon is
 * a new URL and can never be served from a stale cache entry.
 */
export const SKILL_ICON = {
  azure: "azure.9a11ae42.png",
  oracle: "oracle.28b4f28f.png",
  aws: "aws.e928e400.png",
  digitalocean: "digitalocean.79d67bbd.png",
  jenkins: "jenkins.e694ec02.png",
  githubactions: "githubactions.7ba8c8db.png",
  kubernetes: "kubernetes.e4195ed9.png",
  docker: "docker.3a199f71.png",
  terraform: "terraform.23932f0c.png",
  ansible: "ansible.7a37ac91.png",
  prometheus: "prometheus.bb9aa8ac.png",
  grafana: "grafana.e0616127.png",
  linux: "linux.006c5665.png",
  ubuntu: "ubuntu.7baa80bf.png",
  cloudflare: "cloudflare.3771283e.png",
  trivy: "trivy.f16d7f29.png",
  sonarqube: "sonarqube.b712e252.png",
  helm: "helm.5ffdd41d.png",
  maven: "maven.8bea7c30.png",
  git: "git.de6bb726.png",
  github: "github.7168b665.png",
  nginx: "nginx.ec4f6ac6.png",
  podman: "podman.1a8a1354.png",
  argocd: "argocd.f7fd0e90.png",
  apache: "apache.047b5144.png",
  mongodb: "mongodb.4eab4531.png",
  mysql: "mysql.2f1013d6.png",
  redis: "redis.e707b7c9.png",
  python: "python.05ec38cb.png",
  nexus: "nexus.0f878bec.png",
  bash: "bash.c0509077.png",
  yaml: "yaml.1132c83b.png",
  react: "react.b9b8cbf3.png",
} as const;

export const PROJECT_IMAGE = {
  plc1: "/projects/plc-1.d0593af2.png",
  plc2: "/projects/plc-2.c3318154.png",
  plc3: "/projects/plc-3.2d12caf5.png",
  plc4: "/projects/plc-4.a4ad2237.png",
  plc5: "/projects/plc-5.34ec132b.png",
  project1: "/projects/project-1.86962ab6.png",
  project2: "/projects/project-2.411fc25b.png",
  project3: "/projects/project-3.a8cfc57d.png",
  shrink1: "/projects/shrink-1.b8a5a7a8.png",
  shrink2: "/projects/shrink-2.31c7b323.png",
  shrink3: "/projects/shrink-3.2868d980.png",
  zari1: "/projects/zari-1.e3e4ec87.png",
  zari2: "/projects/zari-2.8fb341ae.png",
  zari3: "/projects/zari-3.38c0e495.png",
} as const;

export const ISSUER_ICON = {
  anthropic: "/issuers/anthropic.1ca42eb8.png",
  azure: "/issuers/azure.9038e83c.png",
  coursera: "/issuers/coursera.5818fe2c.png",
  google: "/issuers/google.689e926e.png",
  linkedin: "/issuers/linkedin.2b1355b9.png",
  udemy: "/issuers/udemy.a2ccda91.png",
} as const;

export type SkillIcon = keyof typeof SKILL_ICON;
