/**
 * Generated — do not edit by hand. Run scripts/hash-icons.py after changing
 * any file in public/skills.
 *
 * The filenames carry a hash of their own contents. Next's image optimiser
 * keys its cache on the request path, and the responses go out with a week of
 * max-age, so an icon edited in place keeps serving the old picture from both
 * the server cache and every browser that has already seen it — per width,
 * which is worse: clearing one variant leaves the others stale. A new hash is
 * a new URL, so a changed icon can never be served from an old entry.
 */
export const SKILL_ICON = {
  azure: "azure.9a11ae42.png",
  oracle: "oracle.233e1cd8.png",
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
