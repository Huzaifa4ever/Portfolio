/**
 * Generated — do not edit by hand. Run scripts/hash-icons.py after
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
} as const;

export type SkillIcon = keyof typeof SKILL_ICON;
