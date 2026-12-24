#!/usr/bin/env python3
"""Content-hash the skill icons and regenerate lib/skill-icons.ts.

Run after changing anything in assets/skills or assets/projects.

Why this exists: Next's image optimiser keys its cache on the request path,
and responses carry a week of max-age. An icon edited in place therefore keeps
serving the old picture from the server cache and from every browser that has
already fetched it - separately per width, so clearing one variant still
leaves the others stale. Hashing the filename makes a changed icon a new URL,
which no cache can answer from an old entry.
"""
import hashlib
import pathlib

# Sources live outside public/ so they are not deployed: only the hashed
# copies this writes need to ship. They are tracked, though, because without
# them this script cannot run on a fresh clone.
SRC_ISS = pathlib.Path("assets/issuers")
SRC_SK = pathlib.Path("assets/skills")
SRC_PROJ = pathlib.Path("assets/projects")
ISS = pathlib.Path("public/issuers")
SK = pathlib.Path("public/skills")
PROJ = pathlib.Path("public/projects")
SK.mkdir(parents=True, exist_ok=True)
PROJ.mkdir(parents=True, exist_ok=True)
ISS.mkdir(parents=True, exist_ok=True)
WANTED = [
    "azure", "oracle", "aws", "digitalocean", "jenkins", "githubactions",
    "kubernetes", "docker", "terraform", "ansible", "prometheus", "grafana",
    "linux", "ubuntu", "cloudflare", "trivy", "sonarqube", "helm", "maven",
    "git", "github", "nginx", "podman", "argocd", "apache",
    "mongodb", "mysql", "redis", "python", "nexus", "bash", "yaml",
    "react",
]

# public/ holds only generated output, so it is safe to clear entirely.
for stale in SK.glob("*.png"):
    stale.unlink()
for stale in PROJ.glob("*.png"):
    stale.unlink()
for stale in ISS.glob("*.png"):
    stale.unlink()

manifest = {}
for name in WANTED:
    src = SRC_SK / f"{name}.png"
    if not src.exists():
        raise SystemExit(f"missing source icon: {src}")
    digest = hashlib.md5(src.read_bytes()).hexdigest()[:8]
    out = SK / f"{name}.{digest}.png"
    out.write_bytes(src.read_bytes())
    manifest[name] = out.name

# Project art hits exactly the same trap as the icons: same filename, a week
# of max-age, so a replaced screenshot keeps serving the old picture from
# every browser that has already seen it. Globbed rather than listed, so
# adding a slide needs no edit here.
projects = {}
for src in sorted(SRC_PROJ.glob("*.png")):
    digest = hashlib.md5(src.read_bytes()).hexdigest()[:8]
    out = PROJ / f"{src.stem}.{digest}.png"
    out.write_bytes(src.read_bytes())
    key = src.stem.replace("-", "")
    projects[key] = out.name

issuers = {}
for src in sorted(SRC_ISS.glob("*.png")):
    digest = hashlib.md5(src.read_bytes()).hexdigest()[:8]
    out = ISS / f"{src.stem}.{digest}.png"
    out.write_bytes(src.read_bytes())
    issuers[src.stem] = out.name

lines = [
    "/**",
    " * Generated - do not edit by hand. Run scripts/hash-icons.py after",
    " * changing any file in public/skills.",
    " *",
    " * The filenames carry a hash of their own contents, so a changed icon is",
    " * a new URL and can never be served from a stale cache entry.",
    " */",
    "export const SKILL_ICON = {",
]
lines += [f'  {k}: "{v}",' for k, v in manifest.items()]
lines += ["} as const;", ""]
lines += ["export const PROJECT_IMAGE = {"]
lines += [f'  {k}: "/projects/{v}",' for k, v in projects.items()]
lines += ["} as const;", "", "export const ISSUER_ICON = {"]
lines += [f'  {k}: "/issuers/{v}",' for k, v in issuers.items()]
lines += ["} as const;", "", "export type SkillIcon = keyof typeof SKILL_ICON;", ""]
pathlib.Path("lib/skill-icons.ts").write_text("\n".join(lines))

print(f"hashed {len(manifest)} icons, {len(issuers)} issuer marks and {len(projects)} project images -> lib/skill-icons.ts")
